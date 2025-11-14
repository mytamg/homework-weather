import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 详细的调试信息
const isNetlify = typeof window !== 'undefined' && window.location.hostname.includes('netlify')
const isDevelopment = import.meta.env.DEV

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ [supabase] 环境变量配置错误')
  console.error('[supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Auth features will not work.')
  
  const debugInfo = {
    hasUrl: !!supabaseUrl,
    hasKey: !!supabaseAnonKey,
    urlValue: supabaseUrl || '(未设置)',
    urlLength: supabaseUrl?.length || 0,
    keyPreview: supabaseAnonKey ? `${supabaseAnonKey.substring(0, 20)}...` : '(未设置)',
    keyLength: supabaseAnonKey?.length || 0,
    allViteEnvKeys: Object.keys(import.meta.env).filter(key => key.startsWith('VITE_')),
    isNetlify,
    isDevelopment,
  }
  
  console.error('[supabase] 详细调试信息:', debugInfo)
  
  // 检查常见问题
  if (supabaseUrl) {
    if (supabaseUrl.includes('"') || supabaseUrl.includes("'")) {
      console.error('⚠️ [supabase] 警告: URL 值包含引号，请移除引号')
    }
    if (supabaseUrl.trim() !== supabaseUrl) {
      console.error('⚠️ [supabase] 警告: URL 值前后可能有空格')
    }
    if (!supabaseUrl.startsWith('https://')) {
      console.error('⚠️ [supabase] 警告: URL 应该以 https:// 开头')
    }
  }
  
  if (supabaseAnonKey) {
    if (supabaseAnonKey.includes('"') || supabaseAnonKey.includes("'")) {
      console.error('⚠️ [supabase] 警告: Key 值包含引号，请移除引号')
    }
    if (supabaseAnonKey.trim() !== supabaseAnonKey) {
      console.error('⚠️ [supabase] 警告: Key 值前后可能有空格')
    }
    if (supabaseAnonKey.length < 50) {
      console.error('⚠️ [supabase] 警告: Key 值似乎太短（通常应该很长）')
    }
  }
  
  console.error('[supabase] 解决方案:')
  if (isNetlify) {
    console.error('  你正在使用 Netlify 部署，请检查:')
    console.error('  1. 在 Netlify Dashboard > Site configuration > Environment variables 中配置变量')
    console.error('  2. 确保变量名完全正确: VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY')
    console.error('  3. 确保变量值不包含引号，前后没有空格')
    console.error('  4. 确保作用域（Scope）包含 "Builds"')
    console.error('  5. 配置后必须重新部署（Trigger deploy > Deploy site）')
    console.error('  6. 查看构建日志确认环境变量已正确加载')
    console.error('  详细说明: 查看 NETLIFY_TROUBLESHOOTING.md')
  } else if (isDevelopment) {
    console.error('  本地开发环境，请检查:')
    console.error('  1. 确保 .env 文件存在于项目根目录')
    console.error('  2. 确保环境变量名称正确: VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY')
    console.error('  3. 确保变量值不包含引号')
    console.error('  4. 重启开发服务器 (停止后重新运行 npm run dev)')
  } else {
    console.error('  请检查环境变量配置')
  }
} else {
  // 验证值的有效性
  const urlValid = supabaseUrl.startsWith('https://') && supabaseUrl.includes('.supabase.co')
  const keyValid = supabaseAnonKey.length > 50 && supabaseAnonKey.startsWith('eyJ')
  
  if (urlValid && keyValid) {
    console.log('✅ [supabase] 配置成功:', {
      url: supabaseUrl,
      keyPreview: `${supabaseAnonKey.substring(0, 20)}...`,
      environment: isNetlify ? 'Netlify' : isDevelopment ? 'Development' : 'Production',
    })
  } else {
    console.warn('⚠️ [supabase] 环境变量已设置，但值可能不正确:')
    if (!urlValid) {
      console.warn('  - URL 格式可能不正确（应该类似 https://xxx.supabase.co）')
    }
    if (!keyValid) {
      console.warn('  - Key 格式可能不正确（应该很长且以 eyJ 开头）')
    }
  }
}

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null

