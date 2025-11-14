-- 修复 user_id 字段名问题
-- 如果表已经存在并且有 user_id 字段，执行此脚本将其重命名为 owner_id
-- 在 Supabase Dashboard 的 SQL Editor 中执行此脚本

-- ============================================
-- 1. 检查并重命名 tasks 表的 user_id 字段为 owner_id
-- ============================================
DO $$
BEGIN
  -- 检查 tasks 表是否存在 user_id 字段
  IF EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'tasks' 
    AND column_name = 'user_id'
  ) THEN
    -- 重命名字段
    ALTER TABLE public.tasks RENAME COLUMN user_id TO owner_id;
    RAISE NOTICE '已重命名 tasks.user_id 为 tasks.owner_id';
  ELSE
    RAISE NOTICE 'tasks 表没有 user_id 字段，跳过重命名';
  END IF;
END $$;

-- ============================================
-- 2. 删除旧的 RLS 策略（如果存在）
-- ============================================
DROP POLICY IF EXISTS "允许用户更新自己的任务" ON public.tasks;

-- ============================================
-- 3. 重新创建 RLS 策略（使用 owner_id）
-- ============================================
CREATE POLICY "允许用户更新自己的任务" ON public.tasks 
  FOR UPDATE USING (auth.uid() = owner_id);

-- ============================================
-- 4. 验证修改
-- ============================================
SELECT 
  column_name, 
  data_type, 
  is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' 
  AND table_name = 'tasks' 
  AND column_name IN ('user_id', 'owner_id')
ORDER BY column_name;

