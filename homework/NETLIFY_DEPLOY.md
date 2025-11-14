# Netlify 部署指南

## 快速开始

### 1. 准备代码

确保你的代码已经推送到 Git 仓库（GitHub、GitLab 或 Bitbucket）。

```sh
git add .
git commit -m "准备部署到 Netlify"
git push
```

**重要提示：**
- ✅ `.env.example` 可以提交到 Git（这是模板文件）
- ❌ `.env` 文件**不应该**提交到 Git（包含敏感信息，已在 `.gitignore` 中配置）

### 2. 连接 Netlify 到 Git 仓库

1. 登录 [Netlify Dashboard](https://app.netlify.com)
2. 点击 **Add new site** > **Import an existing project**
3. 选择你的 Git 提供商（GitHub/GitLab/Bitbucket）
4. 授权并选择你的仓库
5. Netlify 会自动检测构建设置：
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. 点击 **Deploy site**

### 3. 配置环境变量

部署开始后，立即配置环境变量（在构建完成前配置更好）：

1. 在站点页面，进入 **Site configuration** > **Environment variables**
2. 点击 **Add a variable**，添加以下变量：

   | 变量名 | 值 | 说明 |
   |--------|-----|------|
   | `VITE_SUPABASE_URL` | `https://your-project-id.supabase.co` | 从 Supabase Dashboard > Settings > API 获取 |
   | `VITE_SUPABASE_ANON_KEY` | `eyJhbGc...` | 从 Supabase Dashboard > Settings > API 获取 |

3. 点击 **Save**

**关于 Secrets Scanning：**
- Netlify 会自动扫描构建输出中的敏感信息
- Supabase 的 `anon key` 是**公开密钥**，设计为在客户端使用，这是正常的
- 项目已配置 `netlify.toml` 来忽略这些公开密钥的扫描
- 如果构建失败并提示 "Secrets scanning found secrets"，请检查 `netlify.toml` 配置是否正确

### 4. 触发重新部署

配置环境变量后，需要重新部署：

1. 进入 **Deploys** 标签页
2. 点击 **Trigger deploy** > **Deploy site**
3. 等待构建完成

### 5. 验证部署

1. 访问你的 Netlify 网站 URL（格式：`https://your-site-name.netlify.app`）
2. 打开浏览器开发者工具（F12）> Console
3. 应该看到：`[supabase] 配置成功`
4. 尝试登录功能，确认一切正常

## 常见问题

### Q: 为什么部署后还是显示 "Supabase 未正确配置"？

**这是最常见的问题！** 请按照以下步骤排查：

1. **打开浏览器控制台（F12）查看详细错误信息**
   - 应该能看到 `[supabase]` 开头的调试信息
   - 这些信息会告诉你具体缺少哪个变量

2. **检查环境变量配置**
   - 变量名必须完全正确：`VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`
   - 变量值**不要**包含引号（如 `"https://..."` 是错误的）
   - 变量值前后**不要**有空格
   - 作用域必须包含 **Builds**

3. **重新部署**
   - 修改环境变量后，必须重新部署才能生效
   - 进入 **Deploys** > **Trigger deploy** > **Deploy site**

4. **查看构建日志**
   - 确认构建成功完成
   - 检查是否有环境变量相关的警告

**详细排查步骤请参考：** [NETLIFY_TROUBLESHOOTING.md](./NETLIFY_TROUBLESHOOTING.md)

### Q: 可以在 `netlify.toml` 中直接写环境变量吗？

**A:** 不推荐。虽然技术上可以，但这样做会：
- 将敏感信息暴露在代码仓库中
- 违反安全最佳实践
- 让所有有仓库访问权限的人都能看到密钥

**正确做法：** 在 Netlify Dashboard 中配置环境变量。

### Q: 本地开发需要 `.env` 文件吗？

**A:** 是的。本地开发时：
1. 复制 `.env.example` 为 `.env`
2. 填入真实的 Supabase 凭证
3. 重启开发服务器

`.env` 文件只在本地使用，不会被提交到 Git。

### Q: 如何为不同环境使用不同的配置？

**A:** Netlify 支持为不同分支设置不同的环境变量：
1. 在 Environment variables 页面
2. 选择 **Add a variable**
3. 在 **Scopes** 中选择特定的分支（如 `production`、`staging`）
4. 为每个分支设置不同的值

## 自动化部署

配置完成后，每次你推送代码到 Git 仓库的主分支，Netlify 会自动：
1. 检测到代码更新
2. 运行构建命令
3. 使用配置的环境变量
4. 部署新版本

你可以在 Netlify Dashboard 的 **Deploys** 标签页查看所有部署历史。

## 相关资源

- [Netlify 文档 - 环境变量](https://docs.netlify.com/environment-variables/overview/)
- [Supabase 配置说明](./SUPABASE_CONFIG.md)
- [项目 README](./README.md)

