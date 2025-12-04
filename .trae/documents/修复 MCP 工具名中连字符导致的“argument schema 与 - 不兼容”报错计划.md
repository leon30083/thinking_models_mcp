## 问题诊断
- 现有 MCP 服务器的工具名使用了连字符（例如：`get-model-info`、`recommend-models-for-problem`）。
- 部分客户端或上层模型在解析/生成调用时，会将工具名中的 `-` 误当作表达式或非法标识符，进而报出“argument schema 与 - 不兼容”。
- 参数模式（Zod）本身没有使用连字符；冲突更可能由工具名造成。

## 修复策略
- 为所有含连字符的工具名添加下划线别名（保持原名兼容），避免客户端对 `-` 的解析问题。
- 不改动参数结构与逻辑；仅新增无连字符的等价入口。
- 文档与 Trae 安装代码说明同步补充，优先建议使用下划线版本。

## 具体改动
- 在 `src/thinking_models_server.ts` 增加一个注册助手：`registerToolWithAliases(name, schema, description, handler, aliases[])`，内部为每个别名重复 `server.tool()` 注册同一处理函数。
- 为以下工具添加等价下划线别名：
  - `list-models` → `list_models`
  - `search-models` → `search_models`
  - `recommend-models-for-problem` → `recommend_models_for_problem`
  - `get-model-info` → `get_model_info`
  - `get-categories` → `get_categories`
  - `get-related-models` → `get_related_models`
  - `explain-reasoning-process` → `explain_reasoning_process`
  - `interactive-reasoning` → `interactive_reasoning`
  - `generate-validate-hypotheses` → `generate_validate_hypotheses`
  - `count-models` → `count_models`
  - `record-user-feedback` → `record_user_feedback`
  - `detect-knowledge-gap` → `detect_knowledge_gap`
  - `get-model-usage-stats` → `get_model_usage_stats`
  - `analyze-learning-system` → `analyze_learning_system`
  - `get-server-version` → `get_server_version`
  - `create-thinking-model` → `create_thinking_model`
  - `update-thinking-model` → `update_thinking_model`
  - `emergent-model-design` → `emergent_model_design`
  - `get-started-guide` → `get_started_guide`

## 验证步骤
- 本地编译并启动服务器（不通过 Trae 调用）。
- 列出工具，确认同名两套入口均存在（连字符与下划线）。
- 以下划线版本执行最小用例：
  - `get_server_version` → 返回版本/状态
  - `list_models` → 返回模型列表（默认 `lang: zh`）

## 文档同步
- 更新 `README_ZH.md`、`README.md` 工具清单，标注“首选下划线别名”。
- 更新 `用户开发文件夹/Trae里安装mcp的代码格式.md`，在使用提示中明确建议在客户端选择下划线工具名。

## 交付
- 完成代码变更与验证后，向您提供修复说明与回归测试结果；再按您的指示在 Trae 侧进行一次下划线工具的调用验证。

如确认以上计划，我将开始实施修复并进行验证。