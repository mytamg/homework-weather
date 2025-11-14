/**
 * 数据填充脚本
 * 通过 Supabase API 自动插入示例数据
 * 
 * 使用方法：
 * 1. 确保已配置 .env 文件（包含 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY）
 * 2. 运行: node scripts/seed-data.js
 */

import { createClient } from '@supabase/supabase-js'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'
import { config } from 'dotenv'

// 加载环境变量（从项目根目录加载 .env 文件）
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
config({ path: resolve(__dirname, '../.env') })

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ 错误: 未找到 VITE_SUPABASE_URL 或 VITE_SUPABASE_ANON_KEY 环境变量')
  console.error('请确保 .env 文件已正确配置')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

// 示例数据
const alerts = [
  { type: '热浪', level: '红色', area: '滨江示范区', action: '立即调度雾化冷却车与遮阳系统' },
  { type: '降雨', level: '黄色', area: '城东老旧片区', action: '检查排水中枢，准备临时抽排设备' },
  { type: '高温', level: '橙色', area: '市中心商业区', action: '启动区域降温预案，增加遮阳设施' },
  { type: '强风', level: '黄色', area: '沿海新区', action: '检查户外设施固定情况，暂停高空作业' },
  { type: '暴雨', level: '红色', area: '城西工业区', action: '启动应急排水预案，疏散低洼区域' },
  { type: '雾霾', level: '橙色', area: '城北居住区', action: '发布健康提醒，建议减少户外活动' },
  { type: '干旱', level: '黄色', area: '城南农业区', action: '启动节水措施，协调水源调配' },
  { type: '雷电', level: '橙色', area: '科技园区', action: '暂停户外作业，检查防雷设施' },
  { type: '冰雹', level: '红色', area: '山区旅游区', action: '启动应急预案，疏散游客至安全区域' },
  { type: '沙尘', level: '黄色', area: '城郊开发区', action: '发布空气质量预警，建议佩戴口罩' },
]

const tasks = [
  { title: '更新热浪响应剧本 · 2025 版', owner: '李气象', deadline: '今日 16:30', status: 'pending' },
  { title: '同步智慧冷岛调度策略', owner: '王运行', deadline: '今日 18:00', status: 'in_progress' },
  { title: '演练"极端对流"场景', owner: '陈应急', deadline: '明日 09:00', status: 'pending' },
  { title: '检查滨江示范区冷却系统', owner: '张工程', deadline: '今日 14:00', status: 'completed' },
  { title: '更新城东片区排水预案', owner: '刘水务', deadline: '明日 10:00', status: 'pending' },
  { title: '分析市中心高温成因报告', owner: '赵研究', deadline: '后日 12:00', status: 'pending' },
  { title: '协调沿海新区防风措施', owner: '孙协调', deadline: '今日 17:00', status: 'in_progress' },
  { title: '评估城西工业区排水能力', owner: '周评估', deadline: '明日 15:00', status: 'pending' },
  { title: '制定城北居住区雾霾应对方案', owner: '吴规划', deadline: '后日 09:00', status: 'pending' },
  { title: '优化城南农业区灌溉系统', owner: '郑农业', deadline: '明日 11:00', status: 'in_progress' },
  { title: '检查科技园区防雷设施', owner: '钱安全', deadline: '今日 15:30', status: 'completed' },
  { title: '制定山区旅游区应急预案', owner: '冯旅游', deadline: '后日 14:00', status: 'pending' },
]

const metrics = [
  { label: '热风险指数', value: '0.82', trend: '+0.06', status: 'warning' },
  { label: '城区平均蒸散', value: '1.4 mm/h', trend: '+0.2', status: 'success' },
  { label: '应急工单完成率', value: '96%', trend: '+4%', status: 'success' },
  { label: '碳收益预测', value: '¥ 2.18M', trend: '+12%', status: 'neutral' },
  { label: '空气质量指数', value: '58', trend: '+8', status: 'warning' },
  { label: '降雨量累计', value: '125 mm', trend: '+15 mm', status: 'success' },
  { label: '温度异常区域', value: '3 处', trend: '-2 处', status: 'success' },
  { label: '应急响应时间', value: '8.5 分钟', trend: '-1.2 分钟', status: 'success' },
  { label: '绿化覆盖率', value: '42.3%', trend: '+1.2%', status: 'success' },
  { label: '水资源利用率', value: '78%', trend: '+3%', status: 'success' },
  { label: '能源消耗', value: '1.25 GW', trend: '-0.15 GW', status: 'success' },
  { label: '公众满意度', value: '4.6/5.0', trend: '+0.2', status: 'success' },
]

const reports = [
  { title: '热浪治理', kpi: '热压力指数', value: '0.78', delta: '-0.04', desc: '受制冷岛扩容影响，主城区热压力下降。' },
  { title: '雨洪调控', kpi: '排水系统负荷', value: '63%', delta: '-6%', desc: '夜间对冲排水完成，河道水位安全。' },
  { title: '空气质量', kpi: 'AQI', value: '58', delta: '+8', desc: '北向来流导致 PM2.5 短暂抬升，需关注工业区。' },
  { title: '温度监测', kpi: '平均温度', value: '28.5°C', delta: '-1.2°C', desc: '降温措施生效，城区温度明显下降。' },
  { title: '风速监测', kpi: '平均风速', value: '3.2 m/s', delta: '+0.5 m/s', desc: '沿海区域风速增加，已启动防风预案。' },
  { title: '湿度监测', kpi: '相对湿度', value: '68%', delta: '+5%', desc: '降雨后湿度上升，有利于缓解高温。' },
  { title: '能见度监测', kpi: '能见度', value: '8.5 km', delta: '-1.2 km', desc: '轻微雾霾影响能见度，建议减少户外活动。' },
  { title: '降水监测', kpi: '24h 降水量', value: '45 mm', delta: '+12 mm', desc: '局部强降雨，排水系统运行正常。' },
  { title: '土壤湿度', kpi: '土壤湿度指数', value: '0.72', delta: '+0.08', desc: '降雨补充土壤水分，农业区受益明显。' },
  { title: '城市热岛', kpi: '热岛强度', value: '2.3°C', delta: '-0.4°C', desc: '绿化措施见效，热岛效应减弱。' },
]

const timelines = [
  { time: '08:30', event: 'AI 推送"午后热浪预警"剧本草案' },
  { time: '09:10', event: '应急中心确认冷站容量 · 任务派发 12 条' },
  { time: '11:45', event: '智慧水务完成雨水泵房检修' },
  { time: '14:20', event: '网格员上报热感热点，完成 8 次喷雾作业' },
  { time: '15:00', event: '气象部门发布高温橙色预警' },
  { time: '15:30', event: '启动滨江示范区降温预案' },
  { time: '16:00', event: '完成城东片区排水系统检查' },
  { time: '16:45', event: '协调中心调度 3 辆雾化冷却车' },
  { time: '17:20', event: '空气质量监测站数据更新' },
  { time: '18:00', event: '完成今日应急响应总结会议' },
  { time: '19:30', event: '发布明日天气预警与应对建议' },
  { time: '20:15', event: '系统自动生成夜间监测报告' },
  { time: '21:00', event: '值班人员交接，夜班监测启动' },
  { time: '22:30', event: '完成沿海新区防风设施检查' },
  { time: '23:45', event: '系统自动备份今日所有数据' },
]

async function seedData() {
  console.log('🌱 开始填充数据...\n')

  try {
    // 插入告警数据
    console.log('📢 插入告警数据...')
    const { data: alertsData, error: alertsError } = await supabase
      .from('alerts')
      .insert(alerts)
      .select()
    
    if (alertsError) {
      if (alertsError.code === 'PGRST116') {
        console.log('  ⚠️  告警表可能不存在或已有数据，跳过')
      } else {
        throw alertsError
      }
    } else {
      console.log(`  ✅ 成功插入 ${alertsData?.length || 0} 条告警数据`)
    }

    // 插入任务数据
    console.log('📋 插入任务数据...')
    const { data: tasksData, error: tasksError } = await supabase
      .from('tasks')
      .insert(tasks)
      .select()
    
    if (tasksError) {
      if (tasksError.code === 'PGRST116') {
        console.log('  ⚠️  任务表可能不存在或已有数据，跳过')
      } else {
        throw tasksError
      }
    } else {
      console.log(`  ✅ 成功插入 ${tasksData?.length || 0} 条任务数据`)
    }

    // 插入指标数据
    console.log('📊 插入指标数据...')
    const { data: metricsData, error: metricsError } = await supabase
      .from('metrics')
      .insert(metrics)
      .select()
    
    if (metricsError) {
      if (metricsError.code === 'PGRST116') {
        console.log('  ⚠️  指标表可能不存在或已有数据，跳过')
      } else {
        throw metricsError
      }
    } else {
      console.log(`  ✅ 成功插入 ${metricsData?.length || 0} 条指标数据`)
    }

    // 插入报告数据
    console.log('📄 插入报告数据...')
    const { data: reportsData, error: reportsError } = await supabase
      .from('reports')
      .insert(reports)
      .select()
    
    if (reportsError) {
      if (reportsError.code === 'PGRST116') {
        console.log('  ⚠️  报告表可能不存在或已有数据，跳过')
      } else {
        throw reportsError
      }
    } else {
      console.log(`  ✅ 成功插入 ${reportsData?.length || 0} 条报告数据`)
    }

    // 插入时间轴数据
    console.log('⏰ 插入时间轴数据...')
    const { data: timelinesData, error: timelinesError } = await supabase
      .from('timelines')
      .insert(timelines)
      .select()
    
    if (timelinesError) {
      if (timelinesError.code === 'PGRST116') {
        console.log('  ⚠️  时间轴表可能不存在或已有数据，跳过')
      } else {
        throw timelinesError
      }
    } else {
      console.log(`  ✅ 成功插入 ${timelinesData?.length || 0} 条时间轴数据`)
    }

    console.log('\n✨ 数据填充完成！')
    console.log('\n📊 数据统计:')
    console.log(`   - 告警: ${alerts.length} 条`)
    console.log(`   - 任务: ${tasks.length} 条`)
    console.log(`   - 指标: ${metrics.length} 条`)
    console.log(`   - 报告: ${reports.length} 条`)
    console.log(`   - 时间轴: ${timelines.length} 条`)

  } catch (error) {
    console.error('\n❌ 错误:', error.message)
    if (error.details) {
      console.error('详情:', error.details)
    }
    if (error.hint) {
      console.error('提示:', error.hint)
    }
    process.exit(1)
  }
}

// 执行填充
seedData()

