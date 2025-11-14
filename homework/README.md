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
2. 在项目根目录创建 `.env` 文件，添加以下配置：

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. 在 Supabase Dashboard 的 SQL Editor 中执行 `supabase-schema.sql` 脚本来创建数据表结构

4. （可选）填充示例数据：
   - **方法一（推荐）**：在 Supabase Dashboard 的 SQL Editor 中执行 `supabase-seed-data.sql` 脚本
   - **方法二**：使用 Node.js 脚本自动插入数据（需要先配置 `.env` 文件）：
     ```sh
     npm run seed
     ```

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
