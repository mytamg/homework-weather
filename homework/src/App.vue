<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'

const router = useRouter()
const auth = useAuthStore()

const navigation = computed(() => [
  { label: '首页', to: { name: 'home' }, public: true },
  { label: '数据驾驶舱', to: { name: 'dashboard' }, auth: true },
  { label: '智能报告', to: { name: 'reports' }, auth: true },
  { label: '系统设置', to: { name: 'settings' }, auth: true },
])

const isLoggedIn = computed(() => auth.isAuthenticated.value)

const handleLogout = () => {
  auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <RouterLink class="brand" to="/">
        <div class="logo-mark">μC</div>
        <div>
          <p class="brand-title">微气候慧治平台</p>
          <p class="brand-subtitle">Microclimate Governance Suite</p>
        </div>
      </RouterLink>

      <nav class="main-nav">
        <RouterLink
          v-for="item in navigation"
          :key="item.label"
          :to="item.to"
          v-show="item.public || (item.auth && isLoggedIn)"
          class="nav-link"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="auth-actions" v-if="isLoggedIn">
        <span class="user-chip">
          {{ auth.currentUser.value?.name || '访客' }}
        </span>
        <button class="ghost-btn" type="button" @click="router.push({ name: 'dashboard' })">
          进入控制台
        </button>
        <button class="solid-btn" type="button" @click="handleLogout">退出</button>
      </div>

      <div class="auth-actions" v-else>
        <button class="ghost-btn" type="button" @click="router.push({ name: 'login' })">
          登录
        </button>
        <button class="solid-btn" type="button" @click="router.push({ name: 'register' })">
          免费试用
        </button>
      </div>
    </header>

    <main class="page">
      <RouterView />
    </main>

    <footer class="footer">
      <p>© {{ new Date().getFullYear() }} 微气候慧治示范区 · 以数据守护城市韧性</p>
      <div class="footer-links">
        <RouterLink to="/">产品白皮书</RouterLink>
        <RouterLink to="/">隐私政策</RouterLink>
        <RouterLink to="/">服务协议</RouterLink>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 50%, #f0f4f8 100%);
  position: relative;
}

.app-shell::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 30%, rgba(13, 116, 255, 0.03) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(0, 198, 255, 0.02) 0%, transparent 50%);
  pointer-events: none;
  z-index: 0;
}

.app-shell > * {
  position: relative;
  z-index: 1;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 2rem;
  padding: 1.25rem clamp(1.5rem, 4vw, 4rem);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px) saturate(180%);
  border-bottom: 1px solid rgba(13, 61, 99, 0.1);
  box-shadow: 0 1px 20px rgba(0, 0, 0, 0.03);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
}

.logo-mark {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: radial-gradient(circle at 30% 30%, #42d392, #0d3d63);
  color: white;
  font-weight: 700;
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(6, 63, 109, 0.25);
}

.brand-title {
  font-weight: 700;
  color: #072640;
  font-size: 1rem;
}

.brand-subtitle {
  font-size: 0.75rem;
  color: rgba(7, 38, 64, 0.7);
}

.main-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  margin: 0 auto;
}

.nav-link {
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  color: rgba(7, 38, 64, 0.8);
  font-weight: 500;
  text-decoration: none;
  background: transparent;
  transition: all 0.2s ease;
}

.nav-link.router-link-active {
  color: #072640;
  background: rgba(7, 38, 64, 0.1);
}

.nav-link:hover {
  background: rgba(7, 38, 64, 0.15);
}

.auth-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.user-chip {
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  background: rgba(6, 63, 109, 0.09);
  color: #072640;
  font-weight: 600;
}

.ghost-btn,
.solid-btn {
  border-radius: 999px;
  padding: 0.45rem 1.25rem;
  border: 1px solid transparent;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ghost-btn {
  border-color: rgba(6, 63, 109, 0.25);
  color: #0d3d63;
  background: transparent;
}

.ghost-btn:hover {
  border-color: rgba(6, 63, 109, 0.45);
  background: rgba(6, 63, 109, 0.08);
}

.solid-btn {
  background: linear-gradient(120deg, #0d74ff, #00c6ff);
  color: white;
  box-shadow: 0 12px 24px rgba(12, 99, 182, 0.2);
}

.solid-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 14px 32px rgba(12, 99, 182, 0.3);
}

.page {
  flex: 1;
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 0;
}

.footer {
  padding: 1.5rem clamp(1.5rem, 4vw, 3.5rem);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  font-size: 0.9rem;
  color: rgba(7, 38, 64, 0.6);
  border-top: 1px solid rgba(13, 61, 99, 0.08);
}

.footer-links {
  display: flex;
  gap: 1rem;
}

.footer-links a {
  color: inherit;
  text-decoration: none;
}

.footer-links a:hover {
  color: rgba(7, 38, 64, 0.95);
}

@media (max-width: 1024px) {
  .topbar {
    grid-template-columns: auto 1fr;
    gap: 1rem;
  }

  .main-nav {
    order: 3;
    grid-column: 1 / -1;
    justify-content: flex-start;
    overflow-x: auto;
    padding-top: 0.5rem;
    border-top: 1px solid rgba(13, 61, 99, 0.08);
  }

  .auth-actions {
    justify-content: flex-end;
  }
}

@media (max-width: 768px) {
  .topbar {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .main-nav {
    justify-content: flex-start;
    overflow-x: auto;
  }

  .auth-actions {
    justify-content: center;
  }

  .brand {
    justify-content: center;
  }

  .footer {
    flex-direction: column;
    gap: 0.75rem;
    text-align: center;
  }
}
</style>
