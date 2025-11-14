// 环境变量诊断工具
// 运行: node check-env.js

import { readFileSync } from 'fs'
import { resolve } from 'path'

console.log('=== 环境变量诊断 ===\n')

// 检查 .env 文件是否存在
const envPath = resolve(process.cwd(), '.env')
let envExists = false
let envContent = ''

try {
  envContent = readFileSync(envPath, 'utf-8')
  envExists = true
  console.log('✓ .env 文件存在\n')
} catch (error) {
  console.log('✗ .env 文件不存在\n')
  console.log('请创建 .env 文件并添加以下内容：')
  console.log('VITE_SUPABASE_URL=https://your-project-id.supabase.co')
  console.log('VITE_SUPABASE_ANON_KEY=your-anon-key-here\n')
  process.exit(1)
}

// 解析 .env 文件
const envVars = {}
const lines = envContent.split('\n')

lines.forEach((line, index) => {
  const trimmed = line.trim()
  // 跳过空行和注释
  if (!trimmed || trimmed.startsWith('#')) return
  
  const match = trimmed.match(/^([^=]+)=(.*)$/)
  if (match) {
    const key = match[1].trim()
    const value = match[2].trim().replace(/^["']|["']$/g, '') // 移除引号
    envVars[key] = value
  }
})

console.log('从 .env 文件中读取的变量：')
console.log('----------------------------------------')

// 检查必需的变量
const requiredVars = ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY']
let allPresent = true

requiredVars.forEach(varName => {
  const value = envVars[varName]
  if (value) {
    // 隐藏敏感信息，只显示前几个字符
    const displayValue = varName.includes('KEY') 
      ? `${value.substring(0, 20)}...` 
      : value
    console.log(`✓ ${varName} = ${displayValue}`)
  } else {
    console.log(`✗ ${varName} = (未设置)`)
    allPresent = false
  }
})

console.log('----------------------------------------\n')

if (!allPresent) {
  console.log('❌ 缺少必需的环境变量！')
  console.log('\n请确保 .env 文件包含以下变量：')
  console.log('VITE_SUPABASE_URL=...')
  console.log('VITE_SUPABASE_ANON_KEY=...\n')
  process.exit(1)
}

// 验证格式
console.log('验证格式：')
console.log('----------------------------------------')

const urlPattern = /^https?:\/\/.+\.supabase\.co\/?$/
if (envVars.VITE_SUPABASE_URL) {
  if (urlPattern.test(envVars.VITE_SUPABASE_URL)) {
    console.log('✓ VITE_SUPABASE_URL 格式正确')
  } else {
    console.log('⚠ VITE_SUPABASE_URL 格式可能不正确（应该类似 https://xxx.supabase.co）')
  }
}

if (envVars.VITE_SUPABASE_ANON_KEY) {
  if (envVars.VITE_SUPABASE_ANON_KEY.length > 50) {
    console.log('✓ VITE_SUPABASE_ANON_KEY 长度合理')
  } else {
    console.log('⚠ VITE_SUPABASE_ANON_KEY 长度可能不正确（通常应该很长）')
  }
}

console.log('----------------------------------------\n')

// 检查常见问题
console.log('常见问题检查：')
console.log('----------------------------------------')

// 检查是否有空格
Object.entries(envVars).forEach(([key, value]) => {
  if (value.startsWith(' ') || value.endsWith(' ')) {
    console.log(`⚠ ${key} 的值前后可能有空格，请检查`)
  }
})

// 检查是否有引号
Object.entries(envVars).forEach(([key, value]) => {
  if (value.startsWith('"') || value.startsWith("'")) {
    console.log(`⚠ ${key} 的值包含引号，Vite 会自动处理，但建议移除引号`)
  }
})

console.log('----------------------------------------\n')

console.log('✅ 环境变量配置看起来正确！')
console.log('\n如果仍然遇到问题，请：')
console.log('1. 确保开发服务器已重启（停止后重新运行 npm run dev）')
console.log('2. 检查浏览器控制台是否有警告信息')
console.log('3. 确认环境变量值没有多余的空格或特殊字符\n')

