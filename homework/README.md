# 微气候治理平台

基于 Vue 3 + Vite + Supabase 构建的城市微气候治理平台，提供实时监控、告警管理和协同任务等功能。

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd) 
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## 项目设置

### 1. 安装依赖

```sh
npm install
```

### 2. 配置 Supabase

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 配置环境变量：
   - 复制 `.env.example` 文件为 `.env`：
     ```sh
     cp .env.example .env
     # Windows PowerShell:
     Copy-Item .env.example .env
     ```
   - 编辑 `.env` 文件，填入你的 Supabase 凭证

   **获取凭证：**
   - 进入 Supabase Dashboard > Settings > API
   - 复制 **Project URL** 作为 `VITE_SUPABASE_URL`
   - 复制 **anon/public key** 作为 `VITE_SUPABASE_ANON_KEY`

   **注意：** `.env` 文件包含敏感信息，不会被提交到 Git。`.env.example` 是模板文件，可以安全地提交到版本控制。

3. 在 Supabase Dashboard 的 SQL Editor 中执行 `supabase-schema.sql` 脚本来创建数据表结构

4. （可选）填充示例数据：
   - **方法一（推荐）**：在 Supabase Dashboard 的 SQL Editor 中执行 `supabase-seed-data.sql` 脚本
   - **方法二**：使用 Node.js 脚本自动插入数据（需要先配置 `.env` 文件）：
     ```sh
     npm run seed
     ```

### 2.1 Netlify 部署配置

**重要：** 将代码推送到 Git 后，在 Netlify 控制台配置环境变量即可，**不需要**将 `.env` 文件提交到 Git。

**快速部署步骤：**

1. **推送代码到 Git**
   ```sh
   git add .
   git commit -m "准备部署"
   git push
   ```

2. **在 Netlify 配置环境变量**
   - 登录 [Netlify Dashboard](https://app.netlify.com)
   - 选择站点 > **Site configuration** > **Environment variables**
   - 添加：
     - `VITE_SUPABASE_URL` = 你的 Supabase 项目 URL
     - `VITE_SUPABASE_ANON_KEY` = 你的 Supabase anon key
   - 保存后 Netlify 会自动重新部署

**详细说明请参考：** 
- [SUPABASE_CONFIG.md](./SUPABASE_CONFIG.md) - Supabase 配置说明
- [NETLIFY_DEPLOY.md](./NETLIFY_DEPLOY.md) - Netlify 部署指南
- [NETLIFY_TROUBLESHOOTING.md](./NETLIFY_TROUBLESHOOTING.md) - 故障排查指南（如果遇到问题）

### 3. 功能说明

- **认证系统**：用户注册、登录、密码重置
- **仪表板**：实时告警、任务管理和关键指标展示
- **报告中心**：微气候行动报告和事件时间轴
- **个人设置**：用户资料和偏好设置

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
