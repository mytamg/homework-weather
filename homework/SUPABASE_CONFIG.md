# Supabase 配置说明

## 问题说明

如果看到错误提示："Supabase 未正确配置，请检查环境变量"，说明缺少必要的 Supabase 环境变量配置。

## 需要的环境变量

项目需要以下两个环境变量：

- `VITE_SUPABASE_URL` - Supabase 项目 URL
- `VITE_SUPABASE_ANON_KEY` - Supabase 匿名/公开密钥

## 本地开发配置

### 1. 获取 Supabase 凭证

1. 访问 [Supabase Dashboard](https://app.supabase.com)
2. 选择或创建你的项目
3. 进入 **Settings** > **API**
4. 复制以下信息：
   - **Project URL** → 用作 `VITE_SUPABASE_URL`
   - **anon/public key** → 用作 `VITE_SUPABASE_ANON_KEY`

### 2. 创建 `.env` 文件

**推荐方式：** 使用项目提供的 `.env.example` 模板

1. 复制 `.env.example` 文件为 `.env`：
   ```sh
   # Linux/Mac:
   cp .env.example .env
   
   # Windows PowerShell:
   Copy-Item .env.example .env
   
   # Windows CMD:
   copy .env.example .env
   ```

2. 编辑 `.env` 文件，将占位符替换为你的实际值：
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

**手动创建方式：** 如果 `.env.example` 不存在，可以在项目根目录手动创建 `.env` 文件，添加上述内容。

**重要提示：**
- `.env` 文件包含敏感信息，**不会被提交到 Git**（已在 `.gitignore` 中配置）
- `.env.example` 是模板文件，可以安全地提交到版本控制
- 每个开发者需要在自己的本地环境中创建 `.env` 文件

### 3. 重启开发服务器

配置完成后，需要重启开发服务器：

```sh
# 停止当前服务器 (Ctrl+C)
# 然后重新启动
npm run dev
```

## Netlify 部署配置

### 重要说明

**对于 Netlify 部署，你不需要将 `.env` 文件提交到 Git！**

Netlify 会在构建时自动从控制台配置的环境变量中读取值。这是更安全的方式，因为敏感信息不会出现在代码仓库中。

### 部署步骤

#### 1. 将代码推送到 Git 仓库

```sh
git add .
git commit -m "准备部署到 Netlify"
git push
```

**注意：** `.env` 文件会被 `.gitignore` 忽略，不会被提交。这是正确的行为！

#### 2. 在 Netlify 上配置环境变量

1. 登录 [Netlify Dashboard](https://app.netlify.com)
2. 选择你的站点（如果还没有，先连接 Git 仓库创建站点）
3. 进入 **Site configuration** > **Environment variables**
4. 点击 **Add a variable**，添加以下两个变量：

   | Key | Value |
   |-----|-------|
   | `VITE_SUPABASE_URL` | `https://your-project-id.supabase.co` |
   | `VITE_SUPABASE_ANON_KEY` | `your-anon-key-here` |

   **获取这些值：**
   - 访问 [Supabase Dashboard](https://app.supabase.com)
   - 选择你的项目
   - 进入 **Settings** > **API**
   - 复制 **Project URL** 和 **anon/public key**

5. 点击 **Save**

#### 3. 触发部署

配置环境变量后，Netlify 会自动重新部署。你也可以手动触发：

1. 进入 **Deploys** 标签页
2. 点击 **Trigger deploy** > **Deploy site**

#### 4. 验证部署

部署完成后：
1. 访问你的 Netlify 网站 URL
2. 打开浏览器开发者工具（F12）
3. 查看控制台，应该看到：`[supabase] 配置成功`
4. 尝试登录功能，确认一切正常

### 为什么不在代码中配置？

- **安全性**：环境变量包含敏感信息，不应该出现在代码仓库中
- **灵活性**：不同环境（开发、生产）可以使用不同的配置
- **最佳实践**：这是业界标准的部署方式

## 验证配置

配置完成后，可以通过以下方式验证：

1. **本地开发**：
   - 打开浏览器控制台
   - 查看是否有警告：`[supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY`
   - 如果没有警告，说明配置成功

2. **Netlify 部署**：
   - 访问部署的网站
   - 尝试登录功能
   - 如果不再显示 "Supabase 未正确配置" 错误，说明配置成功

## 常见问题

### Q: 为什么需要这两个环境变量？

A: `VITE_SUPABASE_URL` 用于连接到你的 Supabase 项目，`VITE_SUPABASE_ANON_KEY` 用于客户端认证。这两个变量是 Supabase 客户端初始化的必需参数。

### Q: 使用 `anon` key 安全吗？

A: 是的，`anon` key 是设计为在客户端使用的公开密钥。Supabase 使用 Row Level Security (RLS) 来保护数据安全。确保在 Supabase Dashboard 中正确配置了 RLS 策略。

### Q: 配置后仍然报错？

A: 检查以下几点：
1. 环境变量名称是否正确（注意大小写）
2. 环境变量值是否正确（没有多余的空格）
3. 是否重启了开发服务器（本地）或重新部署了站点（Netlify）
4. 检查浏览器控制台是否有其他错误信息

## 相关文件

- `src/lib/supabase.js` - Supabase 客户端初始化
- `src/stores/auth.js` - 认证相关功能
- `src/stores/data.js` - 数据获取功能

