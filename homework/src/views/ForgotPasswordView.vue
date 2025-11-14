<script setup>
import { reactive, ref, onMounted } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const stage = ref('request')
const requestForm = reactive({
  email: '',
})

const resetForm = reactive({
  email: '',
  token: '',
  newPassword: '',
})

const loading = ref(false)
const message = ref('')
const isError = ref(false)

// 检查是否从邮件链接进入（有 session）
onMounted(() => {
  if (route.name === 'reset-password' && auth.isAuthenticated.value) {
    stage.value = 'reset'
    resetForm.email = auth.currentUser.value?.email || ''
    message.value = '请设置您的新密码'
  }
})

const handleRequest = async () => {
  if (!requestForm.email.includes('@')) return
  loading.value = true
  message.value = ''
  try {
    await auth.requestPasswordReset(requestForm.email)
    resetForm.email = requestForm.email
    stage.value = 'reset'
    isError.value = false
    message.value = '密码重置链接已发送到您的邮箱，请查收并点击链接完成重置'
  } catch (error) {
    isError.value = true
    message.value = error?.message || '发送失败，请稍后重试'
  } finally {
    loading.value = false
  }
}

const handleReset = async () => {
  if (!resetForm.newPassword || resetForm.newPassword.length < 6) return
  loading.value = true
  message.value = ''
  try {
    await auth.resetPassword({ ...resetForm })
    isError.value = false
    message.value = '密码已重置，正在跳转登录'
    setTimeout(() => router.push({ name: 'login', query: { email: resetForm.email } }), 800)
  } catch (error) {
    isError.value = true
    message.value = error?.message || '重置失败，请重试'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="forgot">
    <div class="hero">
      <p class="eyebrow">账号支持 · 7x24 小时</p>
      <h1>找回密码</h1>
      <p>
        我们将向您的工作邮箱发送一次性验证码（示范环境将直接显示 token），帮助您安全地设置新密码。
      </p>
      <ul>
        <li>验证码有效期 15 分钟</li>
        <li>连续失败 5 次将触发人工核验</li>
        <li>如遇紧急事件，请联系管理员 400-123-4567</li>
      </ul>
    </div>

    <div class="panel">
      <template v-if="stage === 'request'">
        <h2>发送验证码</h2>
        <label>
          <span>工作邮箱</span>
          <input v-model.trim="requestForm.email" type="email" placeholder="name@smartcity.cn" required />
        </label>
        <button type="button" class="primary" :disabled="loading" @click="handleRequest">
          {{ loading ? '发送中...' : '获取验证码' }}
        </button>
      </template>

      <template v-else>
        <h2>设置新密码</h2>
        <p style="color: rgba(7, 38, 64, 0.7); margin-bottom: 1rem;">
          请点击邮件中的重置链接，然后在弹出的页面中设置新密码。如果您已经通过邮件链接进入，请直接在此设置新密码。
        </p>
        <label>
          <span>工作邮箱</span>
          <input v-model="resetForm.email" type="email" readonly />
        </label>
        <label>
          <span>新密码</span>
          <input v-model="resetForm.newPassword" type="password" minlength="6" placeholder="至少 6 位" required />
        </label>
        <button type="button" class="primary" :disabled="loading" @click="handleReset">
          {{ loading ? '重置中...' : '完成重置' }}
        </button>
      </template>

      <p v-if="message" :class="['feedback', isError ? 'error' : 'success']">
        {{ message }}
      </p>

      <p class="footer">
        记起密码了？
        <RouterLink :to="{ name: 'login', query: { email: resetForm.email || requestForm.email } }">返回登录</RouterLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
.forgot {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 5vw, 5rem);
  padding: clamp(2rem, 4vw, 4rem) clamp(2rem, 4vw, 5rem);
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  min-height: calc(100vh - 200px);
}

.hero {
  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: 32px;
  background: linear-gradient(150deg, #031829, #00c6ff 70%);
  color: white;
  box-shadow: 0 30px 50px rgba(3, 24, 41, 0.4);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.hero ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  color: rgba(255, 255, 255, 0.8);
}

.panel {
  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: 32px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(7, 38, 64, 0.08);
  box-shadow: 0 20px 50px rgba(7, 38, 64, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-weight: 600;
  color: rgba(7, 38, 64, 0.85);
}

input {
  border-radius: 16px;
  border: 1px solid rgba(7, 38, 64, 0.2);
  padding: 0.85rem 1rem;
  font-size: 1rem;
}

.primary {
  padding: 0.95rem 1.25rem;
  border-radius: 18px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  background: linear-gradient(120deg, #0d74ff, #00c6ff);
  color: white;
}

.primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.feedback {
  padding: 0.9rem 1rem;
  border-radius: 16px;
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

.footer {
  text-align: center;
  color: rgba(7, 38, 64, 0.7);
}

@media (max-width: 1024px) {
  .forgot {
    grid-template-columns: 1fr;
    padding: 2rem 1.5rem;
  }
}
</style>

