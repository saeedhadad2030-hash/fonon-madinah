-- ============================================================================
-- فنون لتنسيق الحدائق — المدينة المنورة
-- Supabase Database Schema, RLS Policies, Storage Bucket & Seed Data
-- ============================================================================
-- شغّل هذا الملف بالكامل في Supabase Dashboard → SQL Editor → Run
-- ملاحظة أمنية مهمة:
-- 1) عطّل التسجيل العام من Authentication → Providers → Email (Disable Sign Ups)
-- 2) أضف حساب الأدمن من Authentication → Users → Add User (بريد + كلمة مرور)
-- 3) نفّذ السطر التالي بعد استبدال USER_UUID بمعرّف الأدمن:
--    INSERT INTO public.admin_users (user_id) VALUES ('USER_UUID');
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. جدول صلاحيات الأدمن (لا نعتمد أبداً على user_metadata أو TO authenticated فقط)
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_users_select_self" ON public.admin_users;
CREATE POLICY "admin_users_select_self"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

-- 2. إعدادات الموقع العامة (صف واحد فقط id = 1)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  hero_title text NOT NULL DEFAULT 'فنون لتنسيق الحدائق',
  hero_subtitle text NOT NULL DEFAULT '',
  hero_image text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '0541501032',
  whatsapp text NOT NULL DEFAULT '966541501032',
  location text NOT NULL DEFAULT 'المدينة المنورة فقط — جميع الأحياء',
  contact_text text NOT NULL DEFAULT '',
  work_hours text NOT NULL DEFAULT 'السبت - الخميس: 9 ص - 10 م | الجمعة: إجازة',
  payment_methods text NOT NULL DEFAULT 'مدى • تحويل بنكي • دفعات عند الإنجاز',
  cr_number text NOT NULL DEFAULT '',
  instagram text NOT NULL DEFAULT 'khldwlydbdlmnm',
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "site_settings_public_read" ON public.site_settings;
CREATE POLICY "site_settings_public_read"
  ON public.site_settings
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "site_settings_admin_insert" ON public.site_settings;
CREATE POLICY "site_settings_admin_insert"
  ON public.site_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "site_settings_admin_update" ON public.site_settings;
CREATE POLICY "site_settings_admin_update"
  ON public.site_settings
  FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

-- 3. الأقسام والخدمات
CREATE TABLE IF NOT EXISTS public.categories (
  id text PRIMARY KEY,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  image text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_categories_sort ON public.categories (sort_order);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "categories_public_read" ON public.categories;
CREATE POLICY "categories_public_read"
  ON public.categories FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "categories_admin_insert" ON public.categories;
CREATE POLICY "categories_admin_insert"
  ON public.categories FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "categories_admin_update" ON public.categories;
CREATE POLICY "categories_admin_update"
  ON public.categories FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "categories_admin_delete" ON public.categories;
CREATE POLICY "categories_admin_delete"
  ON public.categories FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

-- 4. معرض الأعمال
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id text REFERENCES public.categories(id) ON DELETE SET NULL,
  title text NOT NULL,
  image text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_gallery_category ON public.gallery_items (category_id);
CREATE INDEX IF NOT EXISTS idx_gallery_sort ON public.gallery_items (sort_order);

ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "gallery_public_read" ON public.gallery_items;
CREATE POLICY "gallery_public_read"
  ON public.gallery_items FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "gallery_admin_insert" ON public.gallery_items;
CREATE POLICY "gallery_admin_insert"
  ON public.gallery_items FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "gallery_admin_update" ON public.gallery_items;
CREATE POLICY "gallery_admin_update"
  ON public.gallery_items FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "gallery_admin_delete" ON public.gallery_items;
CREATE POLICY "gallery_admin_delete"
  ON public.gallery_items FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

-- 5. مشاريع قبل وبعد
CREATE TABLE IF NOT EXISTS public.before_after_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  before_image text NOT NULL,
  after_image text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ba_sort ON public.before_after_projects (sort_order);

ALTER TABLE public.before_after_projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "ba_public_read" ON public.before_after_projects;
CREATE POLICY "ba_public_read"
  ON public.before_after_projects FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "ba_admin_insert" ON public.before_after_projects;
CREATE POLICY "ba_admin_insert"
  ON public.before_after_projects FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "ba_admin_update" ON public.before_after_projects;
CREATE POLICY "ba_admin_update"
  ON public.before_after_projects FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "ba_admin_delete" ON public.before_after_projects;
CREATE POLICY "ba_admin_delete"
  ON public.before_after_projects FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

-- 6. الفيديوهات والريلز
CREATE TABLE IF NOT EXISTS public.videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  thumbnail_url text NOT NULL DEFAULT '',
  video_url text NOT NULL DEFAULT '',
  video_file_url text NOT NULL DEFAULT '',
  orientation text NOT NULL DEFAULT 'horizontal' CHECK (orientation IN ('horizontal', 'vertical')),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_videos_sort ON public.videos (sort_order);

ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "videos_public_read" ON public.videos;
CREATE POLICY "videos_public_read"
  ON public.videos FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "videos_admin_insert" ON public.videos;
CREATE POLICY "videos_admin_insert"
  ON public.videos FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "videos_admin_update" ON public.videos;
CREATE POLICY "videos_admin_update"
  ON public.videos FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "videos_admin_delete" ON public.videos;
CREATE POLICY "videos_admin_delete"
  ON public.videos FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

-- 7. المميزات
CREATE TABLE IF NOT EXISTS public.features (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  icon text NOT NULL DEFAULT '✓',
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_features_sort ON public.features (sort_order);

ALTER TABLE public.features ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "features_public_read" ON public.features;
CREATE POLICY "features_public_read"
  ON public.features FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "features_admin_insert" ON public.features;
CREATE POLICY "features_admin_insert"
  ON public.features FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "features_admin_update" ON public.features;
CREATE POLICY "features_admin_update"
  ON public.features FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "features_admin_delete" ON public.features;
CREATE POLICY "features_admin_delete"
  ON public.features FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

-- 8. آراء العملاء
CREATE TABLE IF NOT EXISTS public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name text NOT NULL,
  review_text text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reviews_sort ON public.reviews (sort_order);

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "reviews_public_read" ON public.reviews;
CREATE POLICY "reviews_public_read"
  ON public.reviews FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "reviews_admin_insert" ON public.reviews;
CREATE POLICY "reviews_admin_insert"
  ON public.reviews FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "reviews_admin_update" ON public.reviews;
CREATE POLICY "reviews_admin_update"
  ON public.reviews FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "reviews_admin_delete" ON public.reviews;
CREATE POLICY "reviews_admin_delete"
  ON public.reviews FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

-- 9. طلبات المعاينة والاستفسارات (الزوار يرسلون فقط، والأدمن فقط يقرأ ويعدّل)
CREATE TABLE IF NOT EXISTS public.inquiry_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_type text NOT NULL CHECK (request_type IN ('estimator', 'callback')),
  customer_name text,
  phone text,
  district text,
  space_type text,
  area_size text,
  services text[] NOT NULL DEFAULT '{}',
  preferred_day text,
  preferred_time text,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'completed')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status_created
  ON public.inquiry_requests (status, created_at DESC);

ALTER TABLE public.inquiry_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "inquiries_public_insert" ON public.inquiry_requests;
CREATE POLICY "inquiries_public_insert"
  ON public.inquiry_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'new');

DROP POLICY IF EXISTS "inquiries_admin_select" ON public.inquiry_requests;
CREATE POLICY "inquiries_admin_select"
  ON public.inquiry_requests
  FOR SELECT
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "inquiries_admin_update" ON public.inquiry_requests;
CREATE POLICY "inquiries_admin_update"
  ON public.inquiry_requests
  FOR UPDATE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "inquiries_admin_delete" ON public.inquiry_requests;
CREATE POLICY "inquiries_admin_delete"
  ON public.inquiry_requests
  FOR DELETE
  TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

-- 10. منح صلاحيات Data API الصريحة
GRANT SELECT ON public.site_settings, public.categories, public.gallery_items,
  public.before_after_projects, public.videos, public.features, public.reviews
  TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON public.site_settings, public.categories, public.gallery_items,
  public.before_after_projects, public.videos, public.features, public.reviews
  TO authenticated;

GRANT SELECT ON public.admin_users TO authenticated;

GRANT INSERT ON public.inquiry_requests TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.inquiry_requests TO authenticated;

-- 11. مساحة التخزين (Storage Bucket) للصور والفيديوهات
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'fonon-media',
  'fonon-media',
  true,
  26214400, -- 25 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm', 'video/quicktime']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "fonon_media_public_read" ON storage.objects;
CREATE POLICY "fonon_media_public_read"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'fonon-media');

DROP POLICY IF EXISTS "fonon_media_admin_insert" ON storage.objects;
CREATE POLICY "fonon_media_admin_insert"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'fonon-media'
    AND EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid()))
  );

DROP POLICY IF EXISTS "fonon_media_admin_update" ON storage.objects;
CREATE POLICY "fonon_media_admin_update"
  ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id = 'fonon-media'
    AND EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid()))
  )
  WITH CHECK (
    bucket_id = 'fonon-media'
    AND EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid()))
  );

DROP POLICY IF EXISTS "fonon_media_admin_delete" ON storage.objects;
CREATE POLICY "fonon_media_admin_delete"
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'fonon-media'
    AND EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid()))
  );

-- 12. بيانات أولية مخصصة للمدينة المنورة (Seed Data — آمنة لإعادة التشغيل)
INSERT INTO public.site_settings (
  id, hero_title, hero_subtitle, hero_image, phone, whatsapp, location, contact_text,
  work_hours, payment_methods, cr_number, instagram
)
VALUES (
  1,
  'فنون لتنسيق الحدائق',
  'نصمم وننفذ حدائق الفلل، الأحواش، الأسطح، الاستراحات، العشب الصناعي والطبيعي، الشلالات، المظلات والسواتر، وأعمال البلاط والبورسلين في المدينة المنورة وينبع البحر والعيص والعلا ومهد الذهب وبدر والحناكية بأسلوب عصري متقن.',
  '',
  '0541501032',
  '966541501032',
  'المدينة المنورة، ينبع البحر، العيص، العلا، مهد الذهب، بدر، الحناكية',
  'أرسل لنا المدينة والحي ومساحة المكان أو صورة منه، وسنقترح عليك تصوراً مبدئياً مناسباً للميزانية وأجواء المنطقة.',
  'السبت - الخميس: 9 ص - 10 م | الجمعة: إجازة',
  'مدى • تحويل بنكي • دفعات عند الإنجاز',
  '',
  'khldwlydbdlmnm'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.categories (id, title, description, image, sort_order) VALUES
  ('roofs', 'تنسيق الأحواش والأسطح والاستراحات', 'تحويل الأحواش وأسطح الفلل والاستراحات في المدينة المنورة إلى حدائق وجلسات خضراء مجهزة بالكامل.', '', 1),
  ('grass', 'قسم العشب الصناعي والطبيعي', 'توريد وتركيب عشب صناعي مقاوم لحرارة الشمس والأشعة فوق البنفسجية، وعشب طبيعي مع شبكات ري موفرة للمياه.', '', 2),
  ('pergolas', 'قسم البرجولات والمظلات والجلسات', 'تصميم جلسات خارجية ومظلات وسواتر خصوصية بإضاءة وتوزيع عملي يناسب أجواء المدينة المنورة.', '', 3),
  ('waterfalls', 'قسم الشلالات والنوافير', 'شلالات جدارية ونوافير ديكورية تضيف برودة وصوت ماء هادئ ولمسة فخمة للأحواش والاستراحات.', '', 4),
  ('tiles', 'قسم البلاط', 'تركيب البلاط والبورسلين والسيراميك للأرضيات والجدران والحمامات والأحواش باستخدام الكلبسات وميزان الليزر وصفايات الشاور المخفية بأعلى دقة وتشطيب متقن في المدينة المنورة.', 'https://fonon-madinah.vercel.app/assets/categories/tiles.jpg?v=1', 5)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.features (icon, title, description, sort_order)
SELECT * FROM (VALUES
  ('✓', 'تنفيذ منظم', 'جدول واضح ومتابعة للتفاصيل داخل جميع أحياء المدينة المنورة من أول زيارة حتى التسليم.', 1),
  ('★', 'خامات لأجواء المدينة', 'نرشح خامات مقاومة للحرارة العالية والغبار وتناسب الاستخدام والميزانية.', 2),
  ('◈', 'تصور قبل التنفيذ', 'نقدم فكرة مرئية تساعدك تتخيل النتيجة قبل بداية العمل.', 3),
  ('↺', 'تعديلات مرنة', 'نطور التصميم معك حتى يصل للشكل المناسب لذوقك ومكانك.', 4)
) AS v(icon, title, description, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.features);

INSERT INTO public.reviews (author_name, review_text, sort_order)
SELECT * FROM (VALUES
  ('م. عبدالله الحربي — حي العوالي', 'تم تحويل حوش المنزل إلى حديقة خضراء مميزة ومريحة جداً. التزام تام بمواعيد التسليم ودقة متناهية في اختيار الخامات والإضاءة.', 1),
  ('أ. فهد العتيبي — حي شوران', 'شغل احترافي جداً في تركيب العشب الصناعي والشلال الجداري. النتيجة أفضل مما تخيلت وتوزيع المساحة استغليناه بالكامل.', 2),
  ('أم محمد الجهني — حي العزيزية', 'تعامل راقٍ ومرونة عالية في التعديل، المظلة والجلسة الخارجية أصبحت المكان المفضل للعائلة يومياً بعد المغرب.', 3)
) AS v(author_name, review_text, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.reviews);


-- 13. المقالات والنصائح (تُدار مباشرة من لوحة التحكم)
CREATE TABLE IF NOT EXISTS public.articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  summary text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  cover_image text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_articles_sort ON public.articles (sort_order);

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "articles_public_read" ON public.articles;
CREATE POLICY "articles_public_read"
  ON public.articles FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "articles_admin_insert" ON public.articles;
CREATE POLICY "articles_admin_insert"
  ON public.articles FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "articles_admin_update" ON public.articles;
CREATE POLICY "articles_admin_update"
  ON public.articles FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

DROP POLICY IF EXISTS "articles_admin_delete" ON public.articles;
CREATE POLICY "articles_admin_delete"
  ON public.articles FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users a WHERE a.user_id = (SELECT auth.uid())));

GRANT SELECT ON public.articles TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.articles TO authenticated;
