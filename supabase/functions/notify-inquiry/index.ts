import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const inquiryId = typeof body?.inquiry_id === "string" ? body.inquiry_id.trim() : "";

    if (!inquiryId || !/^[0-9a-f-]{36}$/i.test(inquiryId)) {
      return new Response(JSON.stringify({ ok: false, error: "Invalid inquiry_id" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    if (!supabaseUrl || !serviceKey) {
      return new Response(JSON.stringify({ ok: false, error: "Missing Supabase env" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const adminClient = createClient(supabaseUrl, serviceKey);
    const { data: inq, error: fetchErr } = await adminClient
      .from("inquiry_requests")
      .select("*")
      .eq("id", inquiryId)
      .maybeSingle();

    if (fetchErr || !inq) {
      return new Response(JSON.stringify({ ok: false, error: "Inquiry not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // منع إعادة استخدام معرّف طلب قديم لإرسال إشعارات مزعجة
    const ageMs = Date.now() - new Date(inq.created_at).getTime();
    if (Number.isNaN(ageMs) || ageMs > 10 * 60 * 1000) {
      return new Response(JSON.stringify({ ok: false, error: "Inquiry expired" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const isCallback = inq.request_type === "callback";
    const lines = isCallback
      ? [
          "📞 طلب اتصال جديد — فنون لتنسيق الحدائق",
          `👤 الاسم: ${inq.customer_name || "-"}`,
          `📱 الجوال: ${inq.phone || "-"}`,
        ]
      : [
          "🌿 طلب معاينة وحاسبة جديد — فنون لتنسيق الحدائق",
          `📍 الحي: ${inq.district || "-"}`,
          `🏡 نوع المكان: ${inq.space_type || "-"}`,
          `📐 المساحة: ${inq.area_size || "-"}`,
          `🛠 الخدمات: ${(inq.services || []).join("، ") || "-"}`,
          `📅 اليوم المفضل: ${inq.preferred_day || "-"}`,
          `🕒 الفترة المفضلة: ${inq.preferred_time || "-"}`,
        ];

    const messageText = lines.join("\n");
    const sentChannels: string[] = [];

    // 1. إشعار تليجرام (اختياري عبر Secrets: TELEGRAM_BOT_TOKEN & TELEGRAM_CHAT_ID)
    const tgToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const tgChatId = Deno.env.get("TELEGRAM_CHAT_ID");
    if (tgToken && tgChatId) {
      const tgRes = await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: tgChatId,
          text: messageText,
        }),
      });
      if (tgRes.ok) sentChannels.push("telegram");
    }

    // 2. إشعار بريد إلكتروني عبر Resend (اختياري عبر Secrets: RESEND_API_KEY & NOTIFY_EMAIL)
    const resendKey = Deno.env.get("RESEND_API_KEY");
    const notifyEmail = Deno.env.get("NOTIFY_EMAIL");
    if (resendKey && notifyEmail) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "فنون لتنسيق الحدائق <onboarding@resend.dev>",
          to: [notifyEmail],
          subject: isCallback ? "طلب اتصال جديد — فنون المدينة المنورة" : "طلب معاينة جديد — فنون المدينة المنورة",
          text: messageText,
        }),
      });
      if (emailRes.ok) sentChannels.push("email");
    }

    return new Response(
      JSON.stringify({
        ok: true,
        notified: sentChannels.length > 0,
        channels: sentChannels,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: err instanceof Error ? err.message : "Server error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});

