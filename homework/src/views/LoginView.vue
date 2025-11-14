<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const form = reactive({
  email: route.query.email || 'demo@smartcity.cn',
  password: '',
  remember: true,
})

const passwordVisible = ref(false)
const loading = ref(false)
const message = ref('')
const isError = ref(false)

const canSubmit = computed(() => form.email.trim() && form.password.length >= 6 && !loading.value)

const handleDemoFill = () => {
  form.email = 'demo@smartcity.cn'
  form.password = 'demo1234'
  message.value = '已填入演示账号，可直接登录'
  isError.value = false
}

const handleSubmit = async () => {
  if (!canSubmit.value) return
  loading.value = true
  message.value = ''
  try {
    await auth.login({ email: form.email, password: form.password })
    isError.value = false
    message.value = '登录成功，正在进入驾驶舱...'
    const redirect = route.query.redirect
    setTimeout(() => {
      router.push(redirect ? decodeURIComponent(redirect) : { name: 'dashboard' })
    }, 600)
  } catch (error) {
    isError.value = true
    message.value = error?.message || '登录失败，请稍后重试'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="auth-layout">
    <div class="promo">
      <p class="eyebrow">微气候慧治 · 数字韧性底座</p>
      <h1>
        登录中枢驾驶舱<br />
        即刻掌握城市微气候
      </h1>
      <p>
        通过统一的气候智能平台，实时洞察热浪、雨洪与空气质量风险，调度跨部门资源，打造可持续的空间运营能力。
      </p>

      <ul>
        <li>IoT 站点 / 遥感 / 人流 · 全域接入</li>
        <li>AI 风险推演 · 26 种极端天气剧本</li>
        <li>事件闭环 · 任务协同与处置复盘</li>
      </ul>

      <div class="promo-card">
        <p class="label">今日推荐</p>
        <p class="title">夜间冷站策略 · 降温 1.8℃</p>
        <p class="desc">优先为老旧社区开放 8 个冷站，联动绿地喷雾系统。</p>
      </div>
    </div>

    <form class="auth-panel" @submit.prevent="handleSubmit">
      <div>
        <p class="eyebrow">欢迎回来</p>
        <h2>统一身份认证</h2>
        <p class="sub">使用演示账号或您所在单位的账号登录平台。</p>
      </div>

      <label>
        <span>工作邮箱</span>
        <input
          v-model.trim="form.email"
          type="email"
          name="email"
          placeholder="name@smartcity.cn"
          required
        />
      </label>

      <label class="password-field">
        <div class="row">
          <span>密码</span>
          <RouterLink :to="{ name: 'forgot-password' }">忘记密码？</RouterLink>
        </div>
        <div class="password-input">
          <input
            v-model="form.password"
            :type="passwordVisible ? 'text' : 'password'"
            name="password"
            placeholder="至少 6 位，推荐使用强密码"
            minlength="6"
            required
            @keyup.enter="handleSubmit"
          />
          <button
            type="button"
            class="toggle"
            @click="passwordVisible = !passwordVisible"
            :aria-label="passwordVisible ? '隐藏密码' : '显示密码'"
          >
            {{ passwordVisible ? '🙈' : '👁️' }}
          </button>
        </div>
      </label>

      <label class="remember">
        <input v-model="form.remember" type="checkbox" />
        <span>保持登录状态</span>
      </label>

      <button class="submit" type="submit" :disabled="!canSubmit">
        {{ loading ? '校验中...' : '进入平台' }}
      </button>

      <p v-if="message" :class="['feedback', isError ? 'error' : 'success']">
        {{ message }}
      </p>

      <div class="divider">
        <span></span>
        <p>或</p>
        <span></span>
      </div>

      <button class="demo" type="button" @click="handleDemoFill">快速体验演示账号</button>

      <p class="footer">
        还没有账号？
        <RouterLink :to="{ name: 'register' }">3 分钟申请试用</RouterLink>
      </p>
    </form>
  </section>
</template>

<style scoped>
.auth-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 5vw, 5rem);
  align-items: stretch;
  padding: clamp(2rem, 4vw, 4rem) clamp(2rem, 4vw, 5rem);
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  min-height: calc(100vh - 200px);
}

.promo {
  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: 32px;
  background: radial-gradient(circle at 20% 20%, rgba(0, 198, 255, 0.2), rgba(5, 20, 37, 0.95));
  color: white;
  box-shadow: 0 30px 60px rgba(2, 14, 26, 0.4);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.promo ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.8);
}

.promo-card {
  margin-top: auto;
  padding: 1.25rem;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.promo-card .label {
  letter-spacing: 0.2em;
  font-size: 0.7rem;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.7);
}

.promo-card .title {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0.4rem 0;
}

.promo-card .desc {
  color: rgba(255, 255, 255, 0.8);
}

.auth-panel {
  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: 32px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(7, 38, 64, 0.08);
  box-shadow: 0 20px 50px rgba(7, 38, 64, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.sub {
  color: rgba(7, 38, 64, 0.7);
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-weight: 600;
  color: rgba(7, 38, 64, 0.85);
}

input[type='email'],
input[type='password'],
input[type='text'] {
  border-radius: 16px;
  border: 1px solid rgba(7, 38, 64, 0.2);
  padding: 0.85rem 1rem;
  font-size: 1rem;
  transition: border-color 0.2s ease;
}

input:focus {
  outline: none;
  border-color: #0d74ff;
  box-shadow: 0 0 0 3px rgba(13, 116, 255, 0.15);
}

.password-field .row {
  display: flex;
  justify-content: space-between;
  font-weight: 600;
}

.password-input {
  display: flex;
  align-items: center;
  border-radius: 16px;
  border: 1px solid rgba(7, 38, 64, 0.2);
  padding-right: 0.35rem;
}

.password-input input {
  border: none;
  flex: 1;
  padding-right: 0;
}

.password-input:focus-within {
  border-color: #0d74ff;
  box-shadow: 0 0 0 3px rgba(13, 116, 255, 0.15);
}

.password-input .toggle {
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 1.1rem;
  padding: 0.35rem 0.6rem;
}

.remember {
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
}

.remember input {
  width: 18px;
  height: 18px;
}

.submit,
.demo {
  padding: 0.95rem 1.25rem;
  border-radius: 18px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.submit {
  background: linear-gradient(120deg, #0d74ff, #00c6ff);
  color: white;
  box-shadow: 0 20px 35px rgba(11, 92, 172, 0.3);
}

.submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  box-shadow: none;
}

.demo {
  border: 1px dashed rgba(7, 38, 64, 0.4);
  background: rgba(7, 38, 64, 0.04);
  color: #072640;
}

.feedback {
  padding: 0.9rem 1rem;
  border-radius: 14px;
  font-weight: 600;
}

.feedback.success {
  background: rgba(66, 211, 146, 0.15);
  color: #03663b;
}

.feedback.error {
  background: rgba(255, 107, 107, 0.15);
  color: #8b1d1d;
}

.divider {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: rgba(7, 38, 64, 0.5);
}

.divider span {
  flex: 1;
  height: 1px;
  background: rgba(7, 38, 64, 0.1);
}

.footer {
  text-align: center;
  color: rgba(7, 38, 64, 0.7);
}

@media (max-width: 1024px) {
  .auth-layout {
    grid-template-columns: 1fr;
    padding: 2rem 1.5rem;
  }
}
</style>

