<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useDataStore } from '../stores/data'

const auth = useAuthStore()
const dataStore = useDataStore()
const loading = ref(false)

const user = computed(
  () =>
    auth.currentUser.value || {
      name: '访客',
      organization: '未填写单位',
      role: '观察者',
    },
)

const alerts = computed(() => dataStore.state.alerts)
const metrics = computed(() => dataStore.state.metrics)
const tasks = computed(() => dataStore.state.tasks)

const handleDispatchTask = async (alert) => {
  try {
    loading.value = true
    await dataStore.createTask({
      title: `处理告警：${alert.area} - ${alert.type}`,
      owner: user.value.name || '系统',
      deadline: '今日 18:00',
      status: 'pending',
      owner_id: auth.currentUser.value?.id, // 使用 owner_id 而不是 user_id
    })
    // 可以在这里添加成功提示
  } catch (error) {
    console.error('派发任务失败:', error)
  } finally {
    loading.value = false
  }
}

const handleAdvanceTask = async (task) => {
  try {
    loading.value = true
    await dataStore.updateTask(task.id, { status: 'in_progress' })
  } catch (error) {
    console.error('推进任务失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await Promise.all([
    dataStore.fetchAlerts(),
    dataStore.fetchTasks(),
    dataStore.fetchMetrics(),
  ])
})
</script>

<template>
  <section class="dashboard">
    <header class="welcome">
      <div>
        <p class="eyebrow">欢迎回来，{{ user.name }}</p>
        <h1>{{ user.organization }} · {{ user.role }}</h1>
        <p>以下为最新的微气候态势与协同任务概览。</p>
      </div>
      <RouterLink class="cta" :to="{ name: 'reports' }">查看实时驾驶舱</RouterLink>
    </header>

    <section class="metrics">
      <article v-for="metric in metrics" :key="metric.label" :class="['metric', metric.status]">
        <p class="label">{{ metric.label }}</p>
        <p class="value">{{ metric.value }}</p>
        <p class="trend">{{ metric.trend }} 较昨日</p>
      </article>
    </section>

    <section class="layout">
      <article class="card alerts">
        <h2>重点告警</h2>
        <div v-for="alert in alerts" :key="alert.id || alert.area" class="alert">
          <div>
            <p class="tag">{{ alert.level }} · {{ alert.type }}</p>
            <h3>{{ alert.area }}</h3>
            <p>{{ alert.action }}</p>
          </div>
          <button type="button" :disabled="loading" @click="handleDispatchTask(alert)">派发任务</button>
        </div>
      </article>

      <article class="card tasks">
        <h2>协同任务</h2>
        <ul>
          <li v-for="task in tasks" :key="task.id || task.title">
            <div>
              <p class="title">{{ task.title }}</p>
              <p class="meta">{{ task.owner }} · {{ task.deadline }}</p>
            </div>
            <button type="button" :disabled="loading" @click="handleAdvanceTask(task)">推进</button>
          </li>
        </ul>
      </article>
    </section>
  </section>
</template>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: clamp(2rem, 4vw, 3rem) clamp(2rem, 4vw, 4rem);
  max-width: 1600px;
  margin: 0 auto;
  width: 100%;
}

.welcome {
  padding: 1.75rem;
  border-radius: 28px;
  background: linear-gradient(120deg, #031829, #0d74ff 70%);
  color: white;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.cta {
  padding: 0.9rem 1.4rem;
  border-radius: 18px;
  background: white;
  color: #031829;
  font-weight: 600;
  text-decoration: none;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.metric {
  padding: 1.25rem;
  border-radius: 20px;
  border: 1px solid rgba(7, 38, 64, 0.08);
  background: white;
}

.metric.warning {
  border-color: rgba(255, 170, 0, 0.25);
  background: rgba(255, 234, 198, 0.4);
}

.metric.success {
  border-color: rgba(66, 211, 146, 0.3);
  background: rgba(66, 211, 146, 0.15);
}

.layout {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
}

.card {
  border-radius: 24px;
  background: white;
  border: 1px solid rgba(7, 38, 64, 0.08);
  padding: 1.5rem;
  box-shadow: 0 25px 45px rgba(7, 38, 64, 0.08);
}

.alerts .alert {
  padding: 1rem;
  border-radius: 18px;
  border: 1px solid rgba(7, 38, 64, 0.08);
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  background: rgba(7, 38, 64, 0.04);
}

.alert button,
.tasks button {
  border-radius: 14px;
  border: none;
  padding: 0.6rem 1rem;
  font-weight: 600;
  cursor: pointer;
  background: linear-gradient(120deg, #0d74ff, #00c6ff);
  color: white;
}

.tasks ul {
  list-style: none;
  padding: 0;
  margin: 1rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.tasks li {
  padding: 1rem;
  border-radius: 18px;
  border: 1px solid rgba(7, 38, 64, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.tag {
  letter-spacing: 0.2em;
  font-size: 0.7rem;
  text-transform: uppercase;
  color: rgba(7, 38, 64, 0.7);
}
</style>

