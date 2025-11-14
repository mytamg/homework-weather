# Netlify 环境变量故障排查指南

## 问题 1：构建失败 - Secrets Scanning 检测到密钥

### 错误信息
```
Secrets scanning found secrets in build.
Secret env var "VITE_SUPABASE_ANON_KEY"'s value detected
Secret env var "VITE_SUPABASE_URL"'s value detected
```

### 原因
Netlify 的安全扫描检测到环境变量值出现在构建输出中。对于 Supabase 来说，这是**正常的**，因为：
- `VITE_SUPABASE_ANON_KEY` 是**公开密钥**，设计为在客户端使用
- Vite 在构建时会将这些值替换到代码中
- 这些密钥**应该**出现在构建输出中

### 解决方法
项目已配置 `netlify.toml` 来忽略这些公开密钥的扫描：

```toml
[build.environment]
  SECRETS_SCAN_OMIT_KEYS = "VITE_SUPABASE_ANON_KEY,VITE_SUPABASE_URL"
```

**如果仍然失败，请检查：**
1. 确认 `netlify.toml` 文件已提交到 Git 仓库
2. 确认配置语法正确（如上所示）
3. 重新推送代码并触发部署

---

## 问题 2：已配置环境变量但仍显示 "Supabase 未正确配置"

如果你已经在 Netlify 上配置了 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`，但应用仍然报错，请按以下步骤排查：

## 排查步骤

### 1. 检查浏览器控制台

打开你的 Netlify 网站，按 `F12` 打开开发者工具，查看 **Console** 标签页。

你应该能看到以下调试信息之一：

#### ✅ 如果看到成功信息：
```
[supabase] 配置成功: { url: "https://...", keyPreview: "..." }
```
说明环境变量已正确加载。

#### ❌ 如果看到警告信息：
```
[supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY
[supabase] 调试信息: { hasUrl: false, hasKey: false, ... }
```
说明环境变量未正确加载，继续下面的步骤。

### 2. 验证环境变量配置

在 Netlify Dashboard 中：

1. 进入 **Site configuration** > **Environment variables**
2. 点击每个变量名（`VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`）展开详情
3. 检查以下内容：

   **检查项：**
   - ✅ 变量名完全正确（注意大小写，必须是 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`）
   - ✅ 变量值不为空
   - ✅ URL 格式正确（应该类似 `https://xxxxx.supabase.co`，**不要**包含引号）
   - ✅ Key 值完整（anon key 通常很长，类似 `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`，**不要**包含引号）
   - ✅ 作用域（Scope）包含 **Builds**（这是最重要的！）

### 3. 常见错误

#### ❌ 错误 1：变量值包含引号
```
VITE_SUPABASE_URL = "https://xxxxx.supabase.co"  ❌ 错误
VITE_SUPABASE_URL = https://xxxxx.supabase.co     ✅ 正确
```

#### ❌ 错误 2：变量值前后有空格
```
VITE_SUPABASE_URL =  https://xxxxx.supabase.co   ❌ 错误（前面有空格）
VITE_SUPABASE_URL = https://xxxxx.supabase.co     ✅ 正确
```

#### ❌ 错误 3：作用域不包含 Builds
如果作用域只包含 "Functions" 或 "Runtime"，构建时无法读取变量。

**解决方法：**
1. 点击变量名展开详情
2. 检查 "Scoped to" 是否包含 **Builds**
3. 如果不包含，删除变量并重新添加，确保选择 **Builds, Functions, Runtime**

### 4. 重新部署

配置或修改环境变量后，**必须重新部署**才能生效：

1. 进入 **Deploys** 标签页
2. 点击 **Trigger deploy** > **Deploy site**
3. 等待构建完成（通常需要 1-3 分钟）

### 5. 检查构建日志

在部署过程中，查看构建日志：

1. 进入 **Deploys** 标签页
2. 点击最新的部署记录
3. 查看构建日志，确认：
   - ✅ 构建成功完成
   - ✅ 没有环境变量相关的错误
   - ✅ `npm run build` 命令执行成功

### 6. 验证环境变量值

在 Netlify Dashboard 中，点击变量名展开详情，确认：

**VITE_SUPABASE_URL：**
- 应该以 `https://` 开头
- 应该以 `.supabase.co` 结尾
- 中间是你的项目 ID
- 示例：`https://abcdefghijklmnop.supabase.co`

**VITE_SUPABASE_ANON_KEY：**
- 应该是一个很长的字符串（通常 200+ 字符）
- 以 `eyJ` 开头（这是 JWT token 的标准格式）
- 示例：`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYzODk2NzIwMCwiZXhwIjoxOTU0NTQzMjAwfQ.xxxxx...`

### 7. 测试环境变量是否生效

部署完成后，访问你的网站并打开浏览器控制台（F12），你应该看到：

```javascript
[supabase] 配置成功: {
  url: "https://your-project-id.supabase.co",
  keyPreview: "eyJhbGciOiJIUzI1NiI..."
}
```

如果看到这个，说明配置成功！

## 快速检查清单

- [ ] 环境变量名完全正确（`VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`）
- [ ] 变量值不包含引号
- [ ] 变量值前后没有多余空格
- [ ] 作用域包含 **Builds**
- [ ] 配置后已重新部署
- [ ] 构建日志显示构建成功
- [ ] 浏览器控制台显示 `[supabase] 配置成功`

## 仍然无法解决？

如果按照以上步骤操作后仍然无法解决，请检查：

1. **查看浏览器控制台的完整错误信息**
   - 复制所有 `[supabase]` 和 `[auth]` 开头的日志
   - 这些日志会显示具体缺少哪个变量

2. **检查 Netlify 构建日志**
   - 查看是否有环境变量相关的警告或错误

3. **验证 Supabase 凭证**
   - 确认从 Supabase Dashboard 复制的值是正确的
   - 可以在本地 `.env` 文件中测试（如果本地能工作，说明凭证正确）

4. **清除浏览器缓存**
   - 有时浏览器缓存了旧版本
   - 尝试硬刷新（Ctrl+Shift+R 或 Cmd+Shift+R）

## 联系支持

如果问题仍然存在，请提供以下信息：
- 浏览器控制台的完整日志
- Netlify 构建日志
- 环境变量的配置截图（隐藏敏感值）

