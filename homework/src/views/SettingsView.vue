<script setup>
import { reactive, ref, watch } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const message = ref('')
const isError = ref(false)
const loading = ref(false)

const form = reactive({
  name: auth.currentUser.value?.name || '',
  organization: auth.currentUser.value?.organization || '',
  phone: auth.currentUser.value?.phone || '',
  role: auth.currentUser.value?.role || '',
  newsletters: auth.currentUser.value?.preferences?.newsletters ?? true,
  sms: auth.currentUser.value?.preferences?.sms ?? false,
  beta: auth.currentUser.value?.preferences?.beta ?? false,
})

watch(
  () => auth.currentUser.value,
  (user) => {
    if (!user) return
    form.name = user.name
    form.organization = user.organization
    form.phone = user.phone
    form.role = user.role
    form.newsletters = user.preferences?.newsletters ?? true
    form.sms = user.preferences?.sms ?? false
    form.beta = user.preferences?.beta ?? false
  },
  { immediate: true },
)

const handleSave = async () => {
  loading.value = true
  message.value = ''
  try {
    await auth.updateProfile({
      name: form.name,
      organization: form.organization,
      phone: form.phone,
      role: form.role,
      preferences: {
        newsletters: form.newsletters,
        sms: form.sms,
        beta: form.beta,
      },
    })
    isError.value = false
    message.value = '资料已更新'
  } catch (error) {
    isError.value = true
    message.value = error?.message || '更新失败'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="settings">
    <header>
      <div>
        <p class="eyebrow">账户与偏好</p>
        <h1>个人中心设置</h1>
        <p>更新个人信息、联系方式以及通知偏好。</p>
      </div>
      <button type="button" :disabled="loading" @click="handleSave">
        {{ loading ? '保存中...' : '保存更改' }}
      </button>
    </header>

    <div class="panels">
      <article>
        <h2>基本信息</h2>
        <label>
          <span>姓名</span>
          <input v-model.trim="form.name" type="text" />
        </label>
        <label>
          <span>角色</span>
          <input v-model.trim="form.role" type="text" />
        </label>
        <label>
          <span>机构</span>
          <input v-model.trim="form.organization" type="text" />
        </label>
        <label>
          <span>联系电话</span>
          <input v-model.trim="form.phone" type="tel" />
        </label>
      </article>

      <article>
        <h2>通知偏好</h2>
        <label class="toggle">
          <input v-model="form.newsletters" type="checkbox" />
          <div>
            <p>城市微气候周报</p>
            <small>获取每周治理洞察与案例</small>
          </div>
        </label>
        <label class="toggle">
          <input v-model="form.sms" type="checkbox" />
          <div>
            <p>重大告警短信</p>
            <small>热浪、暴雨等红色事件立即推送</small>
          </div>
        </label>
        <label class="toggle">
          <input v-model="form.beta" type="checkbox" />
          <div>
            <p>新功能体验</p>
            <small>优先试用实验室能力与接口</small>
          </div>
        </label>
      </article>
    </div>

    <p v-if="message" :class="['feedback', isError ? 'error' : 'success']">
      {{ message }}
    </p>
  </section>
</template>

<style scoped>
.settings {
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
  background: linear-gradient(120deg, #031829, #0d74ff 70%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

header button {
  border: none;
  border-radius: 18px;
  padding: 0.85rem 1.5rem;
  font-weight: 600;
  cursor: pointer;
  background: white;
  color: #031829;
}

.panels {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}

article {
  border-radius: 24px;
  border: 1px solid rgba(7, 38, 64, 0.08);
  background: white;
  padding: 1.5rem;
  box-shadow: 0 25px 45px rgba(7, 38, 64, 0.08);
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

input[type='text'],
input[type='tel'] {
  border-radius: 16px;
  border: 1px solid rgba(7, 38, 64, 0.2);
  padding: 0.85rem 1rem;
}

.toggle {
  flex-direction: row;
  align-items: flex-start;
  gap: 0.75rem;
}

.toggle input {
  margin-top: 0.3rem;
  width: 18px;
  height: 18px;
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
</style>

