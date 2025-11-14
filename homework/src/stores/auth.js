import { reactive, computed } from 'vue'
import { supabase } from '../lib/supabase'

const state = reactive({
  session: null,
  user: null,
  initialized: false,
})

async function bootstrapSession() {
  if (!supabase) return
  const {
    data: { session },
  } = await supabase.auth.getSession()
  state.session = session
  // 从 user_metadata 中获取用户信息
  if (session?.user) {
    state.user = {
      ...session.user,
      name: session.user.user_metadata?.name || '',
      organization: session.user.user_metadata?.organization || '',
      phone: session.user.user_metadata?.phone || '',
      role: session.user.user_metadata?.role || '',
      preferences: session.user.user_metadata?.preferences || {},
    }
  } else {
    state.user = null
  }
  state.initialized = true

  supabase.auth.onAuthStateChange((_event, nextSession) => {
    state.session = nextSession
    if (nextSession?.user) {
      state.user = {
        ...nextSession.user,
        name: nextSession.user.user_metadata?.name || '',
        organization: nextSession.user.user_metadata?.organization || '',
        phone: nextSession.user.user_metadata?.phone || '',
        role: nextSession.user.user_metadata?.role || '',
        preferences: nextSession.user.user_metadata?.preferences || {},
      }
    } else {
      state.user = null
    }
  })
}

bootstrapSession()

const ensureSupabase = () => {
  if (!supabase) {
    const envUrl = import.meta.env.VITE_SUPABASE_URL
    const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY
    
    console.error('[auth] Supabase 配置错误:', {
      hasUrl: !!envUrl,
      hasKey: !!envKey,
      urlValue: envUrl || '(未设置)',
      keyPreview: envKey ? `${envKey.substring(0, 20)}...` : '(未设置)',
    })
    
    const errorMsg = 'Supabase 未正确配置，请检查环境变量。\n' +
      '请查看浏览器控制台获取详细调试信息。\n' +
      '如果已配置 .env 文件，请重启开发服务器。'
    
    throw new Error(errorMsg)
  }
}

const normalizeEmail = (email) => email?.trim().toLowerCase() ?? ''

export function useAuthStore() {
  const currentUser = computed(() => state.user)
  const isAuthenticated = computed(() => Boolean(state.session))

  const register = async ({ name, email, password, organization, phone }) => {
    ensureSupabase()
    const { data, error } = await supabase.auth.signUp({
      email: normalizeEmail(email),
      password,
      options: {
        data: {
          name: name?.trim() || '',
          organization: organization?.trim() || '',
          phone: phone?.trim() || '',
        },
        emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
      },
    })
    if (error) {
      throw new Error(error.message)
    }
    state.session = data.session
    if (data.user || data.session?.user) {
      const user = data.user ?? data.session.user
      state.user = {
        ...user,
        name: user.user_metadata?.name || '',
        organization: user.user_metadata?.organization || '',
        phone: user.user_metadata?.phone || '',
        role: user.user_metadata?.role || '',
        preferences: user.user_metadata?.preferences || {},
      }
    }
    return state.user
  }

  const login = async ({ email, password }) => {
    ensureSupabase()
    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizeEmail(email),
      password,
    })
    if (error) {
      throw new Error(error.message)
    }
    state.session = data.session
    if (data.user || data.session?.user) {
      const user = data.user ?? data.session.user
      state.user = {
        ...user,
        name: user.user_metadata?.name || '',
        organization: user.user_metadata?.organization || '',
        phone: user.user_metadata?.phone || '',
        role: user.user_metadata?.role || '',
        preferences: user.user_metadata?.preferences || {},
      }
    }
    return state.user
  }

  const logout = async () => {
    ensureSupabase()
    const { error } = await supabase.auth.signOut()
    if (error) {
      throw new Error(error.message)
    }
    state.session = null
    state.user = null
  }

  const requestPasswordReset = async (email) => {
    ensureSupabase()
    const { error } = await supabase.auth.resetPasswordForEmail(normalizeEmail(email), {
      redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/reset-password` : undefined,
    })
    if (error) {
      throw new Error(error.message)
    }
    return true
  }

  const resetPassword = async ({ token, newPassword }) => {
    ensureSupabase()
    // Supabase 使用 session 来重置密码，通常通过邮件链接完成
    // 如果使用 token，需要先验证 token 或使用 updateUser
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    })
    if (error) {
      throw new Error(error.message)
    }
    return data.user
  }

  const updateProfile = async (updates) => {
    ensureSupabase()
    const { data, error } = await supabase.auth.updateUser({
      data: {
        name: updates.name,
        organization: updates.organization,
        phone: updates.phone,
        role: updates.role,
        preferences: updates.preferences,
      },
    })
    if (error) {
      throw new Error(error.message)
    }
    // 更新本地状态
    if (data.user) {
      state.user = data.user
    }
    return data.user
  }

  return {
    currentUser,
    isAuthenticated,
    register,
    login,
    logout,
    requestPasswordReset,
    resetPassword,
    updateProfile,
  }
}


