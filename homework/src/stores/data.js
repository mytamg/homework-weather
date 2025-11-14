import { reactive, ref } from 'vue'
import { supabase } from '../lib/supabase'

const state = reactive({
  alerts: [],
  tasks: [],
  metrics: [],
  reports: [],
  timelines: [],
  loading: false,
  error: null,
})

const ensureSupabase = () => {
  if (!supabase) {
    throw new Error('Supabase 未正确配置，请检查环境变量。')
  }
}

export function useDataStore() {
  const fetchAlerts = async () => {
    ensureSupabase()
    state.loading = true
    state.error = null
    try {
      // 尝试新 schema (hazard_type, action_plan)
      let { data, error } = await supabase
        .from('alerts')
        .select('*')
        .order('issued_at', { ascending: false })
        .limit(10)

      if (error) throw error
      
      // 转换新格式到前端期望的格式（向后兼容）
      if (data && data.length > 0) {
        state.alerts = data.map(alert => ({
          ...alert,
          type: alert.hazard_type || alert.type,
          action: alert.action_plan || alert.action,
        }))
      } else {
        state.alerts = []
      }
    } catch (error) {
      state.error = error.message
      console.error('获取告警失败:', error)
      // 如果表不存在，使用默认数据
      state.alerts = [
        {
          id: 1,
          type: '热浪',
          level: '红色',
          area: '滨江示范区',
          action: '立即调度雾化冷却车与遮阳系统',
          created_at: new Date().toISOString(),
        },
        {
          id: 2,
          type: '降雨',
          level: '黄色',
          area: '城东老旧片区',
          action: '检查排水中枢，准备临时抽排设备',
          created_at: new Date().toISOString(),
        },
      ]
    } finally {
      state.loading = false
    }
  }

  const fetchTasks = async () => {
    ensureSupabase()
    state.loading = true
    state.error = null
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('due_at', { ascending: true })
        .limit(10)

      if (error) throw error
      
      // 转换新格式到前端期望的格式（向后兼容）
      if (data && data.length > 0) {
        state.tasks = data.map(task => ({
          ...task,
          owner: task.owner_name || task.owner,
          deadline: task.due_at 
            ? new Date(task.due_at).toLocaleString('zh-CN', { 
                month: 'numeric', 
                day: 'numeric', 
                hour: '2-digit', 
                minute: '2-digit' 
              })
            : task.deadline,
        }))
      } else {
        state.tasks = []
      }
    } catch (error) {
      state.error = error.message
      console.error('获取任务失败:', error)
      // 如果表不存在，使用默认数据
      state.tasks = [
        {
          id: 1,
          title: '更新热浪响应剧本 · 2025 版',
          owner: '李气象',
          deadline: '今日 16:30',
          created_at: new Date().toISOString(),
        },
        {
          id: 2,
          title: '同步智慧冷岛调度策略',
          owner: '王运行',
          deadline: '今日 18:00',
          created_at: new Date().toISOString(),
        },
        {
          id: 3,
          title: '演练"极端对流"场景',
          owner: '陈应急',
          deadline: '明日 09:00',
          created_at: new Date().toISOString(),
        },
      ]
    } finally {
      state.loading = false
    }
  }

  const fetchMetrics = async () => {
    ensureSupabase()
    state.loading = true
    state.error = null
    try {
      // 先尝试新表 metrics_daily
      let { data, error } = await supabase
        .from('metrics_daily')
        .select('*')
        .order('as_of_date', { ascending: false })
        .limit(10)

      // 如果新表不存在，尝试旧表 metrics
      if (error && error.code === '42P01') {
        const result = await supabase
          .from('metrics')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(10)
        data = result.data
        error = result.error
      }

      if (error) throw error
      
      // 转换新格式到前端期望的格式
      if (data && data.length > 0) {
        state.metrics = data.map(metric => {
          // 新格式：metric_label, metric_value, trend, unit
          if (metric.metric_label) {
            const value = metric.unit 
              ? `${metric.metric_value} ${metric.unit}`
              : String(metric.metric_value)
            const trend = metric.trend_label 
              ? `${metric.trend >= 0 ? '+' : ''}${metric.trend} ${metric.trend_label}`
              : `${metric.trend >= 0 ? '+' : ''}${metric.trend}`
            return {
              id: metric.id,
              label: metric.metric_label || metric.label,
              value: value,
              trend: trend,
              status: metric.status,
              created_at: metric.created_at,
            }
          }
          // 旧格式：直接返回
          return metric
        })
      } else {
        state.metrics = []
      }
    } catch (error) {
      state.error = error.message
      console.error('获取指标失败:', error)
      // 如果表不存在，使用默认数据
      state.metrics = [
        {
          id: 1,
          label: '热风险指数',
          value: '0.82',
          trend: '+0.06',
          status: 'warning',
          created_at: new Date().toISOString(),
        },
        {
          id: 2,
          label: '城区平均蒸散',
          value: '1.4 mm/h',
          trend: '+0.2',
          status: 'success',
          created_at: new Date().toISOString(),
        },
        {
          id: 3,
          label: '应急工单完成率',
          value: '96%',
          trend: '+4%',
          status: 'success',
          created_at: new Date().toISOString(),
        },
        {
          id: 4,
          label: '碳收益预测',
          value: '¥ 2.18M',
          trend: '+12%',
          status: 'neutral',
          created_at: new Date().toISOString(),
        },
      ]
    } finally {
      state.loading = false
    }
  }

  const fetchReports = async () => {
    ensureSupabase()
    state.loading = true
    state.error = null
    try {
      // 先尝试新表 report_streams
      let { data, error } = await supabase
        .from('report_streams')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10)

      // 如果新表不存在，尝试旧表 reports
      if (error && error.code === '42P01') {
        const result = await supabase
          .from('reports')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(10)
        data = result.data
        error = result.error
      }

      if (error) throw error
      
      // 转换新格式到前端期望的格式
      if (data && data.length > 0) {
        state.reports = data.map(report => {
          // 新格式：value_text, delta_text, description
          if (report.value_text !== undefined) {
            return {
              id: report.id,
              title: report.title,
              kpi: report.kpi,
              value: report.value_text || String(report.current_value),
              delta: report.delta_text || String(report.delta),
              desc: report.description || report.desc,
              created_at: report.created_at,
            }
          }
          // 旧格式：直接返回
          return report
        })
      } else {
        state.reports = []
      }
    } catch (error) {
      state.error = error.message
      console.error('获取报告失败:', error)
      // 如果表不存在，使用默认数据
      state.reports = [
        {
          id: 1,
          title: '热浪治理',
          kpi: '热压力指数',
          value: '0.78',
          delta: '-0.04',
          desc: '受制冷岛扩容影响，主城区热压力下降。',
          created_at: new Date().toISOString(),
        },
        {
          id: 2,
          title: '雨洪调控',
          kpi: '排水系统负荷',
          value: '63%',
          delta: '-6%',
          desc: '夜间对冲排水完成，河道水位安全。',
          created_at: new Date().toISOString(),
        },
        {
          id: 3,
          title: '空气质量',
          kpi: 'AQI',
          value: '58',
          delta: '+8',
          desc: '北向来流导致 PM2.5 短暂抬升，需关注工业区。',
          created_at: new Date().toISOString(),
        },
      ]
    } finally {
      state.loading = false
    }
  }

  const fetchTimelines = async () => {
    ensureSupabase()
    state.loading = true
    state.error = null
    try {
      // 先尝试新表 event_timelines
      let { data, error } = await supabase
        .from('event_timelines')
        .select('*')
        .order('reported_at', { ascending: false })
        .limit(20)

      // 如果新表不存在，尝试旧表 timelines
      if (error && error.code === '42P01') {
        const result = await supabase
          .from('timelines')
          .select('*')
          .order('time', { ascending: false })
          .limit(20)
        data = result.data
        error = result.error
      }

      if (error) throw error
      
      // 转换新格式到前端期望的格式
      if (data && data.length > 0) {
        state.timelines = data.map(timeline => {
          // 新格式：reported_at, title, description
          if (timeline.reported_at) {
            const date = new Date(timeline.reported_at)
            const time = date.toLocaleTimeString('zh-CN', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })
            return {
              id: timeline.id,
              time: time,
              event: timeline.title || timeline.event,
              description: timeline.description,
              severity: timeline.severity,
              source: timeline.source,
              created_at: timeline.created_at,
            }
          }
          // 旧格式：直接返回
          return timeline
        })
      } else {
        state.timelines = []
      }
    } catch (error) {
      state.error = error.message
      console.error('获取时间轴失败:', error)
      // 如果表不存在，使用默认数据
      state.timelines = [
        {
          id: 1,
          time: '08:30',
          event: 'AI 推送"午后热浪预警"剧本草案',
          created_at: new Date().toISOString(),
        },
        {
          id: 2,
          time: '09:10',
          event: '应急中心确认冷站容量 · 任务派发 12 条',
          created_at: new Date().toISOString(),
        },
        {
          id: 3,
          time: '11:45',
          event: '智慧水务完成雨水泵房检修',
          created_at: new Date().toISOString(),
        },
        {
          id: 4,
          time: '14:20',
          event: '网格员上报热感热点，完成 8 次喷雾作业',
          created_at: new Date().toISOString(),
        },
      ]
    } finally {
      state.loading = false
    }
  }

  const createTask = async (task) => {
    ensureSupabase()
    try {
      // 转换旧格式到新格式
      const newTask = {
        ...task,
        owner_name: task.owner_name || task.owner,
        due_at: task.due_at || (task.deadline ? new Date(task.deadline).toISOString() : null),
        owner_id: task.owner_id || task.user_id, // 支持新旧两种字段名
      }
      // 移除旧字段
      delete newTask.owner
      delete newTask.deadline
      delete newTask.user_id // 移除旧的 user_id，使用 owner_id
      
      const { data, error } = await supabase.from('tasks').insert([newTask]).select()
      if (error) throw error
      await fetchTasks()
      return data[0]
    } catch (error) {
      console.error('创建任务失败:', error)
      throw error
    }
  }

  const updateTask = async (id, updates) => {
    ensureSupabase()
    try {
      const { data, error } = await supabase.from('tasks').update(updates).eq('id', id).select()
      if (error) throw error
      await fetchTasks()
      return data[0]
    } catch (error) {
      console.error('更新任务失败:', error)
      throw error
    }
  }

  const createAlert = async (alert) => {
    ensureSupabase()
    try {
      // 转换旧格式到新格式
      const newAlert = {
        ...alert,
        hazard_type: alert.hazard_type || alert.type,
        action_plan: alert.action_plan || alert.action,
        issued_at: alert.issued_at || alert.created_at || new Date().toISOString(),
      }
      // 移除旧字段
      delete newAlert.type
      delete newAlert.action
      
      const { data, error } = await supabase.from('alerts').insert([newAlert]).select()
      if (error) throw error
      await fetchAlerts()
      return data[0]
    } catch (error) {
      console.error('创建告警失败:', error)
      throw error
    }
  }

  return {
    state,
    fetchAlerts,
    fetchTasks,
    fetchMetrics,
    fetchReports,
    fetchTimelines,
    createTask,
    updateTask,
    createAlert,
  }
}

