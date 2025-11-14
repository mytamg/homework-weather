<script setup>
import { computed, onMounted } from 'vue'
import { useDataStore } from '../stores/data'

const dataStore = useDataStore()

const streams = computed(() => dataStore.state.reports)
const timelines = computed(() => dataStore.state.timelines)

const handleExportPDF = () => {
  // PDF 导出功能可以后续实现
  alert('PDF 导出功能开发中...')
}

onMounted(async () => {
  await Promise.all([
    dataStore.fetchReports(),
    dataStore.fetchTimelines(),
  ])
})
</script>

<template>
  <section class="reports">
    <header>
      <div>
        <p class="eyebrow">实时驾驶舱 · Beta</p>
        <h1>微气候行动报告</h1>
        <p>聚合多源站点、遥感与现场反馈，呈现分钟级的气候治理态势。</p>
      </div>
      <button type="button" @click="handleExportPDF">导出 PDF</button>
    </header>

    <section class="streams">
      <article v-for="stream in streams" :key="stream.id || stream.title">
        <p class="label">{{ stream.title }}</p>
        <h2>{{ stream.kpi }}</h2>
        <p class="value">{{ stream.value }}</p>
        <p class="delta">环比 {{ stream.delta }}</p>
        <p class="desc">{{ stream.desc }}</p>
      </article>
    </section>

    <section class="timeline">
      <h2>协同事件时间轴</h2>
      <ul>
        <li v-for="item in timelines" :key="item.id || item.time">
          <span>{{ item.time }}</span>
          <p>{{ item.event }}</p>
        </li>
      </ul>
    </section>
  </section>
</template>

<style scoped>
.reports {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: clamp(2rem, 4vw, 3rem) clamp(2rem, 4vw, 4rem);
  max-width: 1600px;
  margin: 0 auto;
  width: 100%;
}

header {
  padding: 1.5rem;
  border-radius: 28px;
  background: linear-gradient(120deg, #031829, #00c6ff 70%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

header button {
  padding: 0.85rem 1.5rem;
  border-radius: 18px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  background: white;
  color: #031829;
}

.streams {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.streams article {
  padding: 1.5rem;
  border-radius: 24px;
  border: 1px solid rgba(7, 38, 64, 0.08);
  background: white;
  box-shadow: 0 25px 45px rgba(7, 38, 64, 0.08);
}

.streams .value {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0.5rem 0;
}

.streams .delta {
  color: rgba(7, 38, 64, 0.6);
}

.timeline {
  border-radius: 24px;
  border: 1px solid rgba(7, 38, 64, 0.08);
  background: white;
  padding: 1.5rem;
}

.timeline ul {
  list-style: none;
  margin: 1rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.timeline li {
  display: flex;
  gap: 1.25rem;
  padding: 0.9rem 0;
  border-bottom: 1px solid rgba(7, 38, 64, 0.08);
}

.timeline li:last-child {
  border-bottom: none;
}

.timeline span {
  font-weight: 600;
  color: #0d74ff;
  min-width: 70px;
}
</style>

