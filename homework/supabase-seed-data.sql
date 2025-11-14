-- Supabase 数据填充脚本
-- 在 Supabase Dashboard 的 SQL Editor 中执行此脚本
-- 注意：执行前请确保已经执行了 supabase-schema.sql 创建表结构
-- 注意：此脚本使用 service_role 权限执行，以绕过 RLS 策略

-- 清空现有数据（可选，如果需要重新填充）
-- TRUNCATE TABLE event_timelines, report_streams, metrics_daily, tasks, alerts, profiles, organizations RESTART IDENTITY CASCADE;

-- ============================================
-- 1. 插入组织数据
-- ============================================
INSERT INTO public.organizations (name, slug, region, contact_email) VALUES
  ('智慧城市气候治理中心', 'smart-climate-hub', '华东', 'admin@climate-hub.gov.cn'),
  ('滨江示范区管委会', 'binjiang-demo', '华东', 'contact@binjiang.gov.cn'),
  ('城东片区应急中心', 'east-district', '华东', 'emergency@east.gov.cn')
ON CONFLICT (slug) DO NOTHING;

-- 获取默认组织 ID（用于后续数据插入）
DO $$
DECLARE
  default_org_id uuid;
BEGIN
  SELECT id INTO default_org_id FROM public.organizations WHERE slug = 'smart-climate-hub' LIMIT 1;
  
  -- ============================================
  -- 2. 插入个人档案数据
  -- ============================================
  -- 注意：profiles 需要关联 auth.users，请先通过 Supabase Auth 创建用户
  -- 或者使用以下方式创建测试用户（需要 service_role 权限）：
  -- INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at)
  -- VALUES (gen_random_uuid(), 'test@example.com', crypt('password', gen_salt('bf')), now(), now(), now());
  -- 然后插入对应的 profile
  
  -- ============================================
  -- 3. 插入告警数据
  -- ============================================
  INSERT INTO public.alerts (organization_id, hazard_type, level, area, action_plan, status, issued_at, resolved_at) VALUES
    (default_org_id, '热浪', '红色', '滨江示范区', '立即调度雾化冷却车与遮阳系统', 'open', now() - interval '2 hours', null),
    (default_org_id, '降雨', '黄色', '城东老旧片区', '检查排水中枢，准备临时抽排设备', 'acknowledged', now() - interval '4 hours', null),
    (default_org_id, '高温', '橙色', '市中心商业区', '启动区域降温预案，增加遮阳设施', 'dispatched', now() - interval '1 hour', null),
    (default_org_id, '强风', '黄色', '沿海新区', '检查户外设施固定情况，暂停高空作业', 'open', now() - interval '30 minutes', null),
    (default_org_id, '暴雨', '红色', '城西工业区', '启动应急排水预案，疏散低洼区域', 'resolved', now() - interval '6 hours', now() - interval '1 hour'),
    (default_org_id, '雾霾', '橙色', '城北居住区', '发布健康提醒，建议减少户外活动', 'acknowledged', now() - interval '3 hours', null),
    (default_org_id, '干旱', '黄色', '城南农业区', '启动节水措施，协调水源调配', 'open', now() - interval '5 hours', null),
    (default_org_id, '雷电', '橙色', '科技园区', '暂停户外作业，检查防雷设施', 'dispatched', now() - interval '2 hours', null),
    (default_org_id, '冰雹', '红色', '山区旅游区', '启动应急预案，疏散游客至安全区域', 'resolved', now() - interval '8 hours', now() - interval '2 hours'),
    (default_org_id, '沙尘', '黄色', '城郊开发区', '发布空气质量预警，建议佩戴口罩', 'open', now() - interval '1 hour', null)
  ON CONFLICT DO NOTHING;

  -- ============================================
  -- 4. 插入任务数据
  -- ============================================
  INSERT INTO public.tasks (organization_id, title, description, owner_name, due_at, status, priority) VALUES
    (default_org_id, '更新热浪响应剧本 · 2025 版', '根据最新气象数据和历史案例，更新热浪应急响应剧本', '李气象', now() + interval '4 hours', 'pending', 'high'),
    (default_org_id, '同步智慧冷岛调度策略', '与各冷站协调，统一调度策略和运行参数', '王运行', now() + interval '6 hours', 'in_progress', 'high'),
    (default_org_id, '演练"极端对流"场景', '组织多部门联合演练极端对流天气应对流程', '陈应急', now() + interval '1 day' + interval '9 hours', 'pending', 'medium'),
    (default_org_id, '检查滨江示范区冷却系统', '全面检查冷却系统运行状态，确保高温期间正常运行', '张工程', now() - interval '2 hours', 'done', 'critical'),
    (default_org_id, '更新城东片区排水预案', '根据最新降雨数据，优化城东片区排水预案', '刘水务', now() + interval '1 day' + interval '10 hours', 'pending', 'medium'),
    (default_org_id, '分析市中心高温成因报告', '深入分析市中心高温成因，提出针对性治理方案', '赵研究', now() + interval '2 days' + interval '12 hours', 'pending', 'low'),
    (default_org_id, '协调沿海新区防风措施', '协调各部门落实沿海新区防风措施', '孙协调', now() + interval '5 hours', 'in_progress', 'high'),
    (default_org_id, '评估城西工业区排水能力', '评估工业区排水系统承载能力，识别薄弱环节', '周评估', now() + interval '1 day' + interval '15 hours', 'pending', 'medium'),
    (default_org_id, '制定城北居住区雾霾应对方案', '制定针对性的雾霾应对方案，保护居民健康', '吴规划', now() + interval '2 days' + interval '9 hours', 'pending', 'medium'),
    (default_org_id, '优化城南农业区灌溉系统', '优化灌溉系统，提高水资源利用效率', '郑农业', now() + interval '1 day' + interval '11 hours', 'in_progress', 'medium'),
    (default_org_id, '检查科技园区防雷设施', '全面检查防雷设施，确保雷雨天气安全', '钱安全', now() - interval '30 minutes', 'done', 'high'),
    (default_org_id, '制定山区旅游区应急预案', '制定山区旅游区极端天气应急预案', '冯旅游', now() + interval '2 days' + interval '14 hours', 'pending', 'low')
  ON CONFLICT DO NOTHING;

  -- ============================================
  -- 5. 插入指标数据（日级）
  -- ============================================
  INSERT INTO public.metrics_daily (organization_id, metric_key, metric_label, metric_value, unit, trend, trend_label, status, as_of_date) VALUES
    (default_org_id, 'heat_risk_index', '热风险指数', 0.82, null, 0.06, '较昨日', 'warning', current_date),
    (default_org_id, 'avg_evapotranspiration', '城区平均蒸散', 1.4, 'mm/h', 0.2, '较昨日', 'success', current_date),
    (default_org_id, 'emergency_completion_rate', '应急工单完成率', 96, '%', 4, '较昨日', 'success', current_date),
    (default_org_id, 'carbon_revenue_forecast', '碳收益预测', 2180000, '¥', 0.12, '较昨日', 'neutral', current_date),
    (default_org_id, 'air_quality_index', '空气质量指数', 58, null, 8, '较昨日', 'warning', current_date),
    (default_org_id, 'rainfall_accumulated', '降雨量累计', 125, 'mm', 15, '较昨日', 'success', current_date),
    (default_org_id, 'temp_anomaly_areas', '温度异常区域', 3, '处', -2, '较昨日', 'success', current_date),
    (default_org_id, 'emergency_response_time', '应急响应时间', 8.5, '分钟', -1.2, '较昨日', 'success', current_date),
    (default_org_id, 'green_coverage_rate', '绿化覆盖率', 42.3, '%', 1.2, '较昨日', 'success', current_date),
    (default_org_id, 'water_utilization_rate', '水资源利用率', 78, '%', 3, '较昨日', 'success', current_date),
    (default_org_id, 'energy_consumption', '能源消耗', 1.25, 'GW', -0.15, '较昨日', 'success', current_date),
    (default_org_id, 'public_satisfaction', '公众满意度', 4.6, '/5.0', 0.2, '较昨日', 'success', current_date)
  ON CONFLICT (organization_id, metric_key, as_of_date) DO NOTHING;

  -- ============================================
  -- 6. 插入报告流数据
  -- ============================================
  INSERT INTO public.report_streams (organization_id, stream_key, title, kpi, current_value, value_text, delta, delta_text, description) VALUES
    (default_org_id, 'heat_governance', '热浪治理', '热压力指数', 0.78, '0.78', -0.04, '-0.04', '受制冷岛扩容影响，主城区热压力下降。'),
    (default_org_id, 'rain_flood_control', '雨洪调控', '排水系统负荷', 63, '63%', -6, '-6%', '夜间对冲排水完成，河道水位安全。'),
    (default_org_id, 'air_quality', '空气质量', 'AQI', 58, '58', 8, '+8', '北向来流导致 PM2.5 短暂抬升，需关注工业区。'),
    (default_org_id, 'temperature_monitoring', '温度监测', '平均温度', 28.5, '28.5°C', -1.2, '-1.2°C', '降温措施生效，城区温度明显下降。'),
    (default_org_id, 'wind_speed_monitoring', '风速监测', '平均风速', 3.2, '3.2 m/s', 0.5, '+0.5 m/s', '沿海区域风速增加，已启动防风预案。'),
    (default_org_id, 'humidity_monitoring', '湿度监测', '相对湿度', 68, '68%', 5, '+5%', '降雨后湿度上升，有利于缓解高温。'),
    (default_org_id, 'visibility_monitoring', '能见度监测', '能见度', 8.5, '8.5 km', -1.2, '-1.2 km', '轻微雾霾影响能见度，建议减少户外活动。'),
    (default_org_id, 'precipitation_monitoring', '降水监测', '24h 降水量', 45, '45 mm', 12, '+12 mm', '局部强降雨，排水系统运行正常。'),
    (default_org_id, 'soil_moisture', '土壤湿度', '土壤湿度指数', 0.72, '0.72', 0.08, '+0.08', '降雨补充土壤水分，农业区受益明显。'),
    (default_org_id, 'urban_heat_island', '城市热岛', '热岛强度', 2.3, '2.3°C', -0.4, '-0.4°C', '绿化措施见效，热岛效应减弱。')
  ON CONFLICT DO NOTHING;

  -- ============================================
  -- 7. 插入协同事件时间轴数据
  -- ============================================
  INSERT INTO public.event_timelines (organization_id, reported_at, title, description, severity, source) VALUES
    (default_org_id, current_date + interval '8 hours 30 minutes', 'AI 推送"午后热浪预警"剧本草案', 'AI 系统基于气象数据预测，自动生成午后热浪预警剧本草案', 'warning', 'AI系统'),
    (default_org_id, current_date + interval '9 hours 10 minutes', '应急中心确认冷站容量 · 任务派发 12 条', '应急中心确认各冷站容量，并派发 12 条相关任务', 'info', '应急中心'),
    (default_org_id, current_date + interval '11 hours 45 minutes', '智慧水务完成雨水泵房检修', '智慧水务系统完成城东片区雨水泵房检修工作', 'info', '智慧水务'),
    (default_org_id, current_date + interval '14 hours 20 minutes', '网格员上报热感热点，完成 8 次喷雾作业', '网格员上报热感热点，并完成 8 次喷雾降温作业', 'notice', '网格员'),
    (default_org_id, current_date + interval '15 hours', '气象部门发布高温橙色预警', '气象部门正式发布高温橙色预警信号', 'warning', '气象部门'),
    (default_org_id, current_date + interval '15 hours 30 minutes', '启动滨江示范区降温预案', '根据预警信息，启动滨江示范区降温预案', 'info', '应急中心'),
    (default_org_id, current_date + interval '16 hours', '完成城东片区排水系统检查', '完成城东片区排水系统全面检查，系统运行正常', 'info', '水务部门'),
    (default_org_id, current_date + interval '16 hours 45 minutes', '协调中心调度 3 辆雾化冷却车', '协调中心调度 3 辆雾化冷却车前往热点区域', 'notice', '协调中心'),
    (default_org_id, current_date + interval '17 hours 20 minutes', '空气质量监测站数据更新', '空气质量监测站完成数据更新，AQI 为 58', 'info', '监测站'),
    (default_org_id, current_date + interval '18 hours', '完成今日应急响应总结会议', '完成今日应急响应总结会议，讨论明日应对策略', 'info', '应急中心'),
    (default_org_id, current_date + interval '19 hours 30 minutes', '发布明日天气预警与应对建议', '发布明日天气预警信息及应对建议', 'notice', '气象部门'),
    (default_org_id, current_date + interval '20 hours 15 minutes', '系统自动生成夜间监测报告', '系统自动生成夜间监测报告，各项指标正常', 'info', 'AI系统'),
    (default_org_id, current_date + interval '21 hours', '值班人员交接，夜班监测启动', '完成值班人员交接，夜班监测系统启动', 'info', '值班室'),
    (default_org_id, current_date + interval '22 hours 30 minutes', '完成沿海新区防风设施检查', '完成沿海新区防风设施检查，设施完好', 'info', '工程部门'),
    (default_org_id, current_date + interval '23 hours 45 minutes', '系统自动备份今日所有数据', '系统自动备份今日所有监测和响应数据', 'info', 'AI系统')
  ON CONFLICT DO NOTHING;

END $$;

-- ============================================
-- 8. 查询验证数据
-- ============================================
SELECT 'organizations' as table_name, COUNT(*) as count FROM public.organizations
UNION ALL
SELECT 'alerts', COUNT(*) FROM public.alerts
UNION ALL
SELECT 'tasks', COUNT(*) FROM public.tasks
UNION ALL
SELECT 'metrics_daily', COUNT(*) FROM public.metrics_daily
UNION ALL
SELECT 'report_streams', COUNT(*) FROM public.report_streams
UNION ALL
SELECT 'event_timelines', COUNT(*) FROM public.event_timelines;
