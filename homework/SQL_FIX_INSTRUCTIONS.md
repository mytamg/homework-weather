# SQL 修复说明

## 问题
错误：`column "user_id" does not exist`，提示应该使用 `owner_id`

## 已修复的文件
1. ✅ `supabase-schema-v2.sql` - 已将 `user_id` 改为 `owner_id`
2. ✅ `supabase-schema.sql` - 已将 `user_id` 改为 `owner_id`
3. ✅ `src/stores/data.js` - 已更新代码支持 `owner_id`
4. ✅ `src/views/DashboardView.vue` - 已更新使用 `owner_id`

## 执行步骤

### 情况 1：表已存在，需要修复现有字段名

如果你的表已经存在并且有 `user_id` 字段，先执行修复脚本：

```sql
-- 在 Supabase Dashboard 的 SQL Editor 中执行
supabase-migration-fix.sql
```

这个脚本会：
- 检查 `tasks` 表是否有 `user_id` 字段
- 如果有，将其重命名为 `owner_id`
- 更新 RLS 策略

### 情况 2：表不存在或需要重新创建

如果表不存在，或者你想重新创建表，执行：

```sql
-- 1. 先执行 schema（创建表结构）
supabase-schema-v2.sql

-- 2. 然后执行 seed data（填充数据）
supabase-seed-data.sql
```

## 验证

执行后，运行以下 SQL 验证字段名是否正确：

```sql
SELECT 
  column_name, 
  data_type, 
  is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' 
  AND table_name = 'tasks' 
  AND column_name = 'owner_id';
```

应该看到 `owner_id` 字段，而不是 `user_id`。

## 注意事项

- 如果表已经存在且有数据，执行 `supabase-migration-fix.sql` 不会丢失数据
- 如果表不存在，直接执行 `supabase-schema-v2.sql` 即可
- 代码已经更新，支持 `owner_id` 字段

