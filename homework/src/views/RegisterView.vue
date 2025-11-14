<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const form = reactive({
  name: '',
  email: '',
  password: '',
  organization: '',
  phone: '',
  agree: true,
})

const loading = ref(false)
const message = ref('')
const isError = ref(false)

const canSubmit = computed(() => {
  return (
    form.name.trim() &&
    form.email.includes('@') &&
    form.password.length >= 6 &&
    form.organization.trim() &&
    form.agree &&
    !loading.value
  )
})

const handleSubmit = async () => {
  if (!canSubmit.value) return
  loading.value = true
  message.value = ''
  try {
    await auth.register({ ...form })
    isError.value = false
    message.value = '注册成功，正在为您配置驾驶舱...'
    setTimeout(() => router.push({ name: 'dashboard' }), 600)
  } catch (error) {
    isError.value = true
    message.value = error?.message || '注册失败，请稍后重试'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="register">
    <div class="intro">
      <p class="eyebrow">加入微气候慧治计划</p>
      <h1>3 分钟创建团队试用</h1>
      <p>
        免费解锁 30 天全量场景，包括 AI 推演、驾驶舱协同、碳效评估等模块。适用于政府、园区、能源与地产运营方。
      </p>

      <div class="steps">
        <article>
          <p class="step">01</p>
          <h3>填写机构信息</h3>
          <p>便于我们完成权限开通与治理场景定制。</p>
        </article>
        <article>
          <p class="step">02</p>
          <h3>接入站点</h3>
          <p>支持一键导入已有 IoT / SCADA / 卫星遥感等数据。</p>
        </article>
        <article>
          <p class="step">03</p>
          <h3>协同演练</h3>
          <p>邀请团队成员，快速体验风雨及时的应急演练。</p>
        </article>
      </div>
    </div>

    <form class="panel" @submit.prevent="handleSubmit">
      <h2>创建团队账号</h2>
      <div class="grid">
        <label>
          <span>联系人姓名</span>
          <input v-model.trim="form.name" type="text" placeholder="张三 · 微气候专员" required />
        </label>
        <label>
          <span>工作邮箱</span>
          <input v-model.trim="form.email" type="email" placeholder="name@smartcity.cn" required />
        </label>
      </div>

      <label>
        <span>所属机构 / 园区</span>
        <input v-model.trim="form.organization" type="text" placeholder="某市气象与应急局" required />
      </label>

      <div class="grid">
        <label>
          <span>联系电话</span>
          <input v-model.trim="form.phone" type="tel" placeholder="138****8899" />
        </label>
        <label>
          <span>登录密码</span>
          <input v-model="form.password" type="password" minlength="6" placeholder="至少 6 位" required />
        </label>
      </div>

      <label class="agree">
        <input v-model="form.agree" type="checkbox" required />
        <span>
          我已阅读并同意
          <RouterLink to="/">《服务协议》</RouterLink>
          与
          <RouterLink to="/">《隐私政策》</RouterLink>
        </span>
      </label>

      <button class="submit" type="submit" :disabled="!canSubmit">
        {{ loading ? '创建中...' : '创建试用账号' }}
      </button>

      <p v-if="message" :class="['feedback', isError ? 'error' : 'success']">
        {{ message }}
      </p>

      <p class="footer">
        已有账号？
        <RouterLink :to="{ name: 'login' }">返回登录</RouterLink>
      </p>
    </form>
  </section>
</template>

<style scoped>
.register {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 5vw, 5rem);
  align-items: flex-start;
  padding: clamp(2rem, 4vw, 4rem) clamp(2rem, 4vw, 5rem);
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  min-height: calc(100vh - 200px);
}

.intro {
  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: 32px;
  background: linear-gradient(140deg, #031829, #0d74ff 70%);
  color: white;
  box-shadow: 0 30px 50px rgba(3, 24, 41, 0.4);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.steps {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.steps article {
  padding: 1.25rem;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.step {
  letter-spacing: 0.2em;
  font-size: 0.75rem;
  margin-bottom: 0.25rem;
  color: rgba(255, 255, 255, 0.7);
}

.panel {
  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: 32px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(7, 38, 64, 0.08);
  box-shadow: 0 20px 50px rgba(7, 38, 64, 0.08);
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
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
  transition: border-color 0.2s ease;
}

input:focus {
  outline: none;
  border-color: #0d74ff;
  box-shadow: 0 0 0 3px rgba(13, 116, 255, 0.15);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.agree {
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
}

.agree input {
  width: 18px;
  height: 18px;
}

.submit {
  padding: 0.95rem 1.25rem;
  border-radius: 18px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  background: linear-gradient(120deg, #42d392, #0d74ff);
  color: white;
  box-shadow: 0 20px 35px rgba(13, 116, 255, 0.3);
}

.submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  box-shadow: none;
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
  .register {
    grid-template-columns: 1fr;
    padding: 2rem 1.5rem;
  }
}
</style>

