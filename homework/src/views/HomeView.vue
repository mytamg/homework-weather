<script setup>
import { RouterLink } from 'vue-router'

const stats = [
  { label: '城区站点', value: '148', hint: 'IoT 微气候节点实时在线' },
  { label: '预警准确率', value: '92%', hint: '融合 AI 多模态识别' },
  { label: '应急响应', value: '＜3min', hint: '事件自动派发完成时长' },
  { label: '碳减排潜力', value: '18%', hint: '年度综合治理贡献值' },
]

const features = [
  {
    title: '超级观测网',
    desc: '自动汇聚气溶胶、热力、湿度与人流等多源数据，并进行动态网格化分析。',
    icon: '🌐',
  },
  {
    title: 'AI 情景推演',
    desc: '内置 26 种极端天气剧本，秒级推演风险路径，辅助制定精准响应方案。',
    icon: '🧠',
  },
  {
    title: '协同指挥链',
    desc: '跨部门任务编排、闭环追踪与反馈，确保每个治理动作可追溯可复盘。',
    icon: '🛰️',
  },
  {
    title: '碳效评估器',
    desc: '实时测算治理举措对碳排的影响，支持项目级 MRV 审核。',
    icon: '♻️',
  },
]
</script>

<template>
  <section class="hero">
    <div>
      <p class="eyebrow">MICROCLIMATE INTELLIGENCE · 城市级气候操作系统</p>
      <h1>
        让每一次气象变化<br />
        都被提前洞察、快速应答
      </h1>
      <p class="lead">
        微气候慧治平台串联城市传感器、AI 引擎与应急指挥中心，为城市降温、雨洪治理、空气与碳资产管理提供全流程的数字化支撑。
      </p>
      <div class="hero-actions">
        <RouterLink class="cta primary" :to="{ name: 'register' }"> 3 分钟开启试用 </RouterLink>
        <RouterLink class="cta ghost" :to="{ name: 'reports' }"> 查看实时驾驶舱 </RouterLink>
      </div>
      <ul class="hero-stats">
        <li v-for="item in stats" :key="item.label">
          <p class="value">{{ item.value }}</p>
          <p class="label">{{ item.label }}</p>
          <p class="hint">{{ item.hint }}</p>
        </li>
      </ul>
    </div>
    <div class="hero-panel">
      <p class="panel-title">今日风险雷达</p>
      <div class="panel-card severe">
        <p class="tag">红色 · 热浪事件</p>
        <h3>沿江科创带</h3>
        <p>预计 14:00 出现热压力峰值，请同步调整露天施工计划并开放夜间冷站。</p>
      </div>
      <div class="panel-card">
        <div>
          <p class="muted">智慧冷岛</p>
          <h4>运行功率</h4>
        </div>
        <p class="reading">78%</p>
        <p class="sub">较昨日下降 6%</p>
      </div>
      <div class="panel-card split">
        <div>
          <p class="muted">城市水系</p>
          <h4>驳岸渗透率</h4>
          <p class="reading">63%</p>
        </div>
        <div>
          <p class="muted">绿地蒸散</p>
          <h4>冷却贡献</h4>
          <p class="reading">-2.1℃</p>
        </div>
      </div>
    </div>
  </section>

  <section class="feature-grid">
    <article v-for="card in features" :key="card.title">
      <div class="icon">{{ card.icon }}</div>
      <h3>{{ card.title }}</h3>
      <p>{{ card.desc }}</p>
    </article>
  </section>

  <section class="cta-banner">
    <div>
      <p class="eyebrow">双碳治理实验室</p>
      <h2>用一套平台，统筹气候安全、碳资产与韧性运营</h2>
      <p>
        连接传感器、遥感、卫星、移动终端的数据流，构建“数理融合”的中台能力，助力政府、园区与企业打造更可持续的空间。
      </p>
    </div>
    <div class="cta-actions">
      <RouterLink class="cta primary" :to="{ name: 'login' }"> 预约演示 </RouterLink>
      <RouterLink class="cta outline" :to="{ name: 'forgot-password' }"> 体验危机演练 </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: clamp(3rem, 6vw, 6rem);
  padding: clamp(3rem, 6vw, 6rem) clamp(2rem, 4vw, 5rem);
  max-width: 1600px;
  margin: 0 auto;
  align-items: center;
}

.eyebrow {
  letter-spacing: 0.25em;
  font-size: 0.75rem;
  color: rgba(7, 38, 64, 0.65);
  text-transform: uppercase;
  margin-bottom: 1rem;
}

h1 {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  line-height: 1.1;
  color: #031829;
  margin-bottom: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.lead {
  font-size: clamp(1.1rem, 1.5vw, 1.35rem);
  color: rgba(7, 38, 64, 0.75);
  margin-bottom: 2rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
}

.cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  padding: 0.85rem 1.5rem;
  font-weight: 600;
  text-decoration: none;
  min-width: 200px;
}

.cta.primary {
  background: linear-gradient(120deg, #0d74ff, #00c6ff);
  color: #fff;
  box-shadow: 0 15px 30px rgba(10, 92, 172, 0.35);
}

.cta.ghost {
  border: 1px solid rgba(7, 38, 64, 0.25);
  color: #072640;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
  list-style: none;
  padding: 0;
  margin-top: 2rem;
}

.hero-stats li {
  padding: 1.5rem 1.25rem;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(7, 38, 64, 0.1);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.hero-stats li:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

.value {
  font-size: 1.9rem;
  font-weight: 700;
  color: #031829;
}

.label {
  font-weight: 600;
  color: rgba(7, 38, 64, 0.7);
}

.hint {
  font-size: 0.85rem;
  color: rgba(7, 38, 64, 0.55);
}

.hero-panel {
  border-radius: 32px;
  padding: 2rem;
  background: linear-gradient(135deg, rgba(13, 116, 255, 0.15) 0%, rgba(0, 198, 255, 0.1) 50%, rgba(9, 48, 84, 0.95) 100%);
  color: white;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  box-shadow: 0 30px 80px rgba(3, 19, 33, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1) inset;
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.hero-panel > * {
  position: relative;
  z-index: 2;
}

.hero-panel::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(0, 198, 255, 0.2) 0%, transparent 70%);
  animation: pulse 8s ease-in-out infinite;
  z-index: 1;
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.1); }
}

.panel-title {
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.75);
}

.panel-card {
  padding: 1.25rem;
  border-radius: 18px;
  background: rgba(0, 0, 0, 0.25);
}

.panel-card.severe {
  background: rgba(255, 89, 89, 0.18);
  border: 1px solid rgba(255, 135, 102, 0.5);
}

.panel-card .tag {
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-bottom: 0.35rem;
}

.panel-card h3,
.panel-card h4 {
  margin-bottom: 0.35rem;
}

.reading {
  font-size: 1.7rem;
  font-weight: 700;
}

.panel-card.split {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
}

.muted {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.7);
}

.feature-grid {
  margin-top: clamp(3rem, 6vw, 5rem);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  padding: 0 clamp(2rem, 4vw, 5rem);
  max-width: 1600px;
  margin-left: auto;
  margin-right: auto;
}

.feature-grid article {
  padding: 2rem;
  border-radius: 28px;
  border: 1px solid rgba(7, 38, 64, 0.1);
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 8px 30px rgba(9, 48, 84, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.feature-grid article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #0d74ff, #00c6ff);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.feature-grid article:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 50px rgba(9, 48, 84, 0.15);
  border-color: rgba(13, 116, 255, 0.2);
}

.feature-grid article:hover::before {
  transform: scaleX(1);
}

.feature-grid h3 {
  margin-bottom: 0.5rem;
  color: #072640;
}

.feature-grid p {
  color: rgba(7, 38, 64, 0.7);
}

.feature-grid .icon {
  width: 3rem;
  height: 3rem;
  border-radius: 16px;
  background: rgba(7, 38, 64, 0.07);
  display: grid;
  place-items: center;
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.cta-banner {
  margin: clamp(4rem, 8vw, 6rem) clamp(2rem, 4vw, 5rem);
  padding: clamp(3rem, 6vw, 5rem);
  border-radius: 32px;
  background: linear-gradient(135deg, #031829 0%, #0d74ff 50%, #00c6ff 100%);
  color: white;
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  align-items: center;
  justify-content: space-between;
  max-width: 1600px;
  margin-left: auto;
  margin-right: auto;
  box-shadow: 0 30px 80px rgba(13, 116, 255, 0.3);
  position: relative;
  overflow: hidden;
}

.cta-banner > * {
  position: relative;
  z-index: 1;
}

.cta-banner::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  border-radius: 50%;
  z-index: 0;
}

.cta-banner h2 {
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  margin-bottom: 0.5rem;
}

.cta-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 200px;
}

.cta.outline {
  border: 1px solid rgba(255, 255, 255, 0.4);
  color: white;
}

@media (max-width: 1200px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .hero-panel {
    order: -1;
  }

  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .hero-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 2rem 1.5rem;
  }

  .hero-stats {
    grid-template-columns: 1fr;
  }

  .hero-actions {
    flex-direction: column;
  }

  .cta {
    width: 100%;
  }

  .feature-grid {
    grid-template-columns: 1fr;
    padding: 0 1.5rem;
  }

  .cta-banner {
    flex-direction: column;
    text-align: center;
    padding: 2.5rem 2rem;
  }
}
</style>