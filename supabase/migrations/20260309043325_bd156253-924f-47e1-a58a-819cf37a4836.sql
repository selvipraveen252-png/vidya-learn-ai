
-- Teacher Batches table
CREATE TABLE public.teacher_batches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id uuid NOT NULL,
  name text NOT NULL,
  description text DEFAULT '',
  max_students integer DEFAULT 30,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.teacher_batches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Teachers can manage own batches" ON public.teacher_batches FOR ALL USING (auth.uid() = teacher_id);
CREATE POLICY "Students can view batches" ON public.teacher_batches FOR SELECT USING (true);

-- Batch requests table
CREATE TABLE public.batch_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id uuid NOT NULL REFERENCES public.teacher_batches(id) ON DELETE CASCADE,
  student_id uuid NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(batch_id, student_id)
);

ALTER TABLE public.batch_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can request to join" ON public.batch_requests FOR INSERT WITH CHECK (auth.uid() = student_id);
CREATE POLICY "Students can view own requests" ON public.batch_requests FOR SELECT USING (auth.uid() = student_id);
CREATE POLICY "Teachers can manage batch requests" ON public.batch_requests FOR ALL USING (
  EXISTS (SELECT 1 FROM public.teacher_batches WHERE teacher_batches.id = batch_requests.batch_id AND teacher_batches.teacher_id = auth.uid())
);

-- Video bookmarks table
CREATE TABLE public.video_bookmarks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  video_id text NOT NULL,
  title text NOT NULL,
  thumbnail text DEFAULT '',
  channel text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, video_id)
);

ALTER TABLE public.video_bookmarks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own bookmarks" ON public.video_bookmarks FOR ALL USING (auth.uid() = user_id);

-- Student performance categories
CREATE TABLE public.student_performance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL UNIQUE,
  category text NOT NULL DEFAULT 'Average Learners',
  quiz_avg numeric DEFAULT 0,
  assignments_completed integer DEFAULT 0,
  coding_challenges integer DEFAULT 0,
  video_watch_hours numeric DEFAULT 0,
  total_attempts integer DEFAULT 0,
  thinking_profile text DEFAULT 'Analytical Thinker',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.student_performance ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view own performance" ON public.student_performance FOR SELECT USING (auth.uid() = student_id);
CREATE POLICY "Teachers can view all performance" ON public.student_performance FOR SELECT USING (
  has_role(auth.uid(), 'teacher') OR has_role(auth.uid(), 'admin')
);
CREATE POLICY "System can update performance" ON public.student_performance FOR ALL USING (
  auth.uid() = student_id OR has_role(auth.uid(), 'teacher') OR has_role(auth.uid(), 'admin')
);

-- Coding submissions table
CREATE TABLE public.coding_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  language text NOT NULL,
  code text NOT NULL,
  output text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.coding_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own submissions" ON public.coding_submissions FOR ALL USING (auth.uid() = user_id);

-- Portfolio items table
CREATE TABLE public.portfolio_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  type text NOT NULL DEFAULT 'course',
  title text NOT NULL,
  description text DEFAULT '',
  badge_url text DEFAULT '',
  completed_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own portfolio" ON public.portfolio_items FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Public portfolio view" ON public.portfolio_items FOR SELECT USING (true);
