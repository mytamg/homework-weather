-- Supabase 数据库表结构 V2（新版本）
-- 在 Supabase Dashboard 的 SQL Editor 中执行此脚本
-- 注意：此版本包含组织、多租户支持和更完善的表结构

-- ============================================
-- 1. 组织表
-- ============================================
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  region TEXT,
  contact_email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 2. 用户档案表（关联 auth.users）
-- ============================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE SET NULL,
  name TEXT,
  phone TEXT,
  role TEXT DEFAULT 'user',
  preferences JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 3. 告警表（更新版）
-- ============================================
CREATE TABLE IF NOT EXISTS public.alerts (
  id BIGSERIAL PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  hazard_type TEXT NOT NULL,  -- 原 type
  level TEXT NOT NULL,
  area TEXT NOT NULL,
  action_plan TEXT NOT NULL,  -- 原 action
  status TEXT DEFAULT 'open',  -- open, acknowledged, dispatched, resolved
  issued_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 4. 任务表（更新版）
-- ============================================
CREATE TABLE IF NOT EXISTS public.tasks (
  id BIGSERIAL PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  owner_name TEXT NOT NULL,  -- 原 owner
  due_at TIMESTAMPTZ,  -- 原 deadline (TEXT)
  status TEXT DEFAULT 'pending',  -- pending, in_progress, done
  priority TEXT DEFAULT 'medium',  -- low, medium, high, critical
  owner_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 5. 指标表（日级，新表）
-- ============================================
CREATE TABLE IF NOT EXISTS public.metrics_daily (
  id BIGSERIAL PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  metric_key TEXT NOT NULL,
  metric_label TEXT NOT NULL,
  metric_value NUMERIC NOT NULL,
  unit TEXT,
  trend NUMERIC,
  trend_label TEXT,
  status TEXT,  -- success, warning, error, neutral
  as_of_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(organization_id, metric_key, as_of_date)
);

-- ============================================
-- 6. 报告流表（新表，替代 reports）
-- ============================================
CREATE TABLE IF NOT EXISTS public.report_streams (
  id BIGSERIAL PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  stream_key TEXT NOT NULL,
  title TEXT NOT NULL,
  kpi TEXT NOT NULL,
  current_value NUMERIC NOT NULL,
  value_text TEXT NOT NULL,
  delta NUMERIC,
  delta_text TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 7. 事件时间轴表（新表，替代 timelines）
-- ============================================
CREATE TABLE IF NOT EXISTS public.event_timelines (
  id BIGSERIAL PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  reported_at TIMESTAMPTZ NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  severity TEXT,  -- info, notice, warning, error
  source TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 8. 启用 Row Level Security (RLS)
-- ============================================
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.metrics_daily ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.report_streams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_timelines ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 9. 创建 RLS 策略
-- ============================================
-- 先删除可能已存在的策略（避免重复创建错误）
DROP POLICY IF EXISTS "允许认证用户读取组织" ON public.organizations;
DROP POLICY IF EXISTS "允许用户读取自己的档案" ON public.profiles;
DROP POLICY IF EXISTS "允许用户更新自己的档案" ON public.profiles;
DROP POLICY IF EXISTS "允许认证用户读取告警" ON public.alerts;
DROP POLICY IF EXISTS "允许认证用户创建告警" ON public.alerts;
DROP POLICY IF EXISTS "允许认证用户读取任务" ON public.tasks;
DROP POLICY IF EXISTS "允许认证用户创建任务" ON public.tasks;
DROP POLICY IF EXISTS "允许用户更新自己的任务" ON public.tasks;
DROP POLICY IF EXISTS "允许认证用户读取指标" ON public.metrics_daily;
DROP POLICY IF EXISTS "允许认证用户读取报告流" ON public.report_streams;
DROP POLICY IF EXISTS "允许认证用户读取事件时间轴" ON public.event_timelines;

-- 组织：所有认证用户都可以读取
CREATE POLICY "允许认证用户读取组织" ON public.organizations 
  FOR SELECT USING (auth.role() = 'authenticated');

-- 用户档案：用户可以读取和更新自己的档案
CREATE POLICY "允许用户读取自己的档案" ON public.profiles 
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "允许用户更新自己的档案" ON public.profiles 
  FOR UPDATE USING (auth.uid() = id);

-- 告警：所有认证用户都可以读取和创建
CREATE POLICY "允许认证用户读取告警" ON public.alerts 
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "允许认证用户创建告警" ON public.alerts 
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- 任务：所有认证用户都可以读取和创建，可以更新自己的任务
CREATE POLICY "允许认证用户读取任务" ON public.tasks 
  FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "允许认证用户创建任务" ON public.tasks 
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "允许用户更新自己的任务" ON public.tasks 
  FOR UPDATE USING (auth.uid() = owner_id);

-- 指标：所有认证用户都可以读取
CREATE POLICY "允许认证用户读取指标" ON public.metrics_daily 
  FOR SELECT USING (auth.role() = 'authenticated');

-- 报告流：所有认证用户都可以读取
CREATE POLICY "允许认证用户读取报告流" ON public.report_streams 
  FOR SELECT USING (auth.role() = 'authenticated');

-- 事件时间轴：所有认证用户都可以读取
CREATE POLICY "允许认证用户读取事件时间轴" ON public.event_timelines 
  FOR SELECT USING (auth.role() = 'authenticated');

