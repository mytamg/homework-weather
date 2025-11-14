# Schema 迁移说明

## 问题诊断

你的项目确实在使用 Supabase，不仅仅是登录注册，还包括：

1. **告警数据** (`alerts`)
2. **任务数据** (`tasks`)
3. **指标数据** (`metrics` / `metrics_daily`)
4. **报告数据** (`reports` / `report_streams`)
5. **时间轴数据** (`timelines` / `event_timelines`)

### 为什么看到的是假数据？

代码中有一个 **fallback 机制**：如果 Supabase 查询失败（表不存在、没有数据、权限问题等），会自动使用硬编码的假数据。这导致你看到的数据可能不是来自数据库。

### 根本原因

1. **表名不匹配**：
   - 代码查询：`metrics`, `reports`, `timelines`
   - 新 schema 使用：`metrics_daily`, `report_streams`, `event_timelines`

2. **字段名不匹配**：
   - 代码期望：`type`, `action`, `owner`, `deadline`
   - 新 schema 使用：`hazard_type`, `action_plan`, `owner_name`, `due_at`

3. **新表定义缺失**：
   - `supabase-seed-data.sql` 尝试插入到新表，但 `supabase-schema.sql` 没有定义这些表

## 解决方案

### 方案 1：使用新 Schema（推荐）

1. **执行新的 schema 文件**：
   ```sql
   -- 在 Supabase Dashboard 的 SQL Editor 中执行
   supabase-schema-v2.sql
   ```

2. **填充数据**：
   ```sql
   -- 在 Supabase Dashboard 的 SQL Editor 中执行
   supabase-seed-data.sql
   ```

3. **代码已更新**：
   - `src/stores/data.js` 已更新，支持新旧两种 schema
   - 会自动检测并使用新表（如果存在）
   - 如果新表不存在，会回退到旧表
   - 数据格式会自动转换

### 方案 2：继续使用旧 Schema

如果你已经执行了 `supabase-schema.sql` 并且有数据，代码仍然可以工作。代码会：
- 优先尝试新表
- 如果新表不存在，自动使用旧表
- 数据格式会自动转换

## 验证数据是否来自 Supabase

1. **打开浏览器控制台**（F12）
2. **查看 Network 标签**：
   - 应该看到对 Supabase API 的请求
   - URL 类似：`https://xxx.supabase.co/rest/v1/alerts`
3. **查看 Console 标签**：
   - 如果有错误，会显示 "获取告警失败" 等消息
   - 如果成功，不会有错误信息

## 如何确认数据来源

在 `src/stores/data.js` 中，每个 `fetch` 函数都有 try-catch：
- **成功**：`state.alerts = data`（来自数据库）
- **失败**：使用 fallback 假数据

你可以临时添加日志来确认：

```javascript
if (data && data.length > 0) {
  console.log('✅ 数据来自 Supabase:', data)
  state.alerts = data
} else {
  console.log('⚠️ 使用假数据')
  state.alerts = [/* 假数据 */]
}
```

## 下一步

1. 确保 Supabase 项目已配置（`.env` 文件）
2. 执行 `supabase-schema-v2.sql` 创建新表
3. 执行 `supabase-seed-data.sql` 填充数据
4. 刷新页面，查看是否显示真实数据
5. 检查浏览器控制台，确认没有错误

