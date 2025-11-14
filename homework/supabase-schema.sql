-- Supabase 数据库表结构
-- 在 Supabase Dashboard 的 SQL Editor 中执行此脚本

-- 告警表
CREATE TABLE IF NOT EXISTS alerts (
  id BIGSERIAL PRIMARY KEY,
  type TEXT NOT NULL,
  level TEXT NOT NULL,
  area TEXT NOT NULL,
  action TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 任务表
CREATE TABLE IF NOT EXISTS tasks (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  owner TEXT NOT NULL,
  deadline TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 指标表
CREATE TABLE IF NOT EXISTS metrics (
  id BIGSERIAL PRIMARY KEY,
  label TEXT NOT NULL,
  value TEXT NOT NULL,
  trend TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 报告表
CREATE TABLE IF NOT EXISTS reports (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  kpi TEXT NOT NULL,
  value TEXT NOT NULL,
  delta TEXT NOT NULL,
  "desc" TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 时间轴表
CREATE TABLE IF NOT EXISTS timelines (
  id BIGSERIAL PRIMARY KEY,
  time TEXT NOT NULL,
  event TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 启用 Row Level Security (RLS)
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE timelines ENABLE ROW LEVEL SECURITY;

-- 创建策略：所有认证用户都可以读取
CREATE POLICY "允许认证用户读取告警" ON alerts FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "允许认证用户读取任务" ON tasks FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "允许认证用户读取指标" ON metrics FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "允许认证用户读取报告" ON reports FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "允许认证用户读取时间轴" ON timelines FOR SELECT USING (auth.role() = 'authenticated');

-- 创建策略：所有认证用户都可以创建
CREATE POLICY "允许认证用户创建告警" ON alerts FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "允许认证用户创建任务" ON tasks FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "允许认证用户创建指标" ON metrics FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "允许认证用户创建报告" ON reports FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "允许认证用户创建时间轴" ON timelines FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- 创建策略：用户可以更新自己的任务
CREATE POLICY "允许用户更新自己的任务" ON tasks FOR UPDATE USING (auth.uid() = owner_id);

-- 插入示例数据
INSERT INTO alerts (type, level, area, action) VALUES
  ('热浪', '红色', '滨江示范区', '立即调度雾化冷却车与遮阳系统'),
  ('降雨', '黄色', '城东老旧片区', '检查排水中枢，准备临时抽排设备')
ON CONFLICT DO NOTHING;

INSERT INTO metrics (label, value, trend, status) VALUES
  ('热风险指数', '0.82', '+0.06', 'warning'),
  ('城区平均蒸散', '1.4 mm/h', '+0.2', 'success'),
  ('应急工单完成率', '96%', '+4%', 'success'),
  ('碳收益预测', '¥ 2.18M', '+12%', 'neutral')
ON CONFLICT DO NOTHING;

INSERT INTO reports (title, kpi, value, delta, "desc") VALUES
  ('热浪治理', '热压力指数', '0.78', '-0.04', '受制冷岛扩容影响，主城区热压力下降。'),
  ('雨洪调控', '排水系统负荷', '63%', '-6%', '夜间对冲排水完成，河道水位安全。'),
  ('空气质量', 'AQI', '58', '+8', '北向来流导致 PM2.5 短暂抬升，需关注工业区。')
ON CONFLICT DO NOTHING;

INSERT INTO timelines (time, event) VALUES
  ('08:30', 'AI 推送"午后热浪预警"剧本草案'),
  ('09:10', '应急中心确认冷站容量 · 任务派发 12 条'),
  ('11:45', '智慧水务完成雨水泵房检修'),
  ('14:20', '网格员上报热感热点，完成 8 次喷雾作业')
ON CONFLICT DO NOTHING;

