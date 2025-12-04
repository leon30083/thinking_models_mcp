## 目标
- 在 Windows 11 本机部署并连接“天机”MCP服务器，使支持 MCP 的客户端可用。
- 额外交付：在 `e:\User\GitHub\thinking_models_mcp\用户开发文件夹\Trae里安装mcp的代码格式.md` 生成 Trae 安装代码格式文档（Markdown）。

## 项目概览与代码参考
- 技术栈：TypeScript + Node.js + `@modelcontextprotocol/sdk`（stdio）。
- 启动入口与脚本：`package.json:7-13`；主程序 `src/thinking_models_server.ts:160-168, 3197-3231`。
- 数据与模型：`thinking_models_db/zh|en`；学习状态 `data/learning_state.json`。

## 前置条件
- Node.js ≥ 18（LTS 推荐），`npm/npx` 可用；Windows 读写权限正常。
- MCP 客户端（如 Claude Desktop/Code、Cursor、Trae）任选其一或多选。

## 权威文档
- TypeScript SDK（官方）: https://github.com/modelcontextprotocol/typescript-sdk
- 连接本地 MCP 服务器指南: https://modelcontextprotocol.io/docs/develop/connect-local-servers
- Python SDK（参考传输/概念）: https://github.com/modelcontextprotocol/python-sdk

## 部署方案
- 方案 A：源码本地
  - `npm install` → `npm run build` → `node build/thinking_models_server.js`。
- 方案 B：npx 远程包
  - 客户端以 `npx --no-cache @thinking-models/mcp-server` 启动（免源码）。

## 客户端集成（含 Trae）
- 通用 `stdio` 注册格式：`type: "stdio"` + `command` + `args`；路径使用 Windows 双反斜杠转义。
- Trae 安装代码文档将包含：
  - 本地构建方式 JSON 代码块（`node` + 构建文件路径）。
  - npx 方式 JSON 代码块（`npx --no-cache @thinking-models/mcp-server`）。
  - 可选 `env` 示例（如 `TZ`）。

## 验证与测试
- 在客户端列出工具并试调用：`get-server-version`、`list-models`、`recommend-models-for-problem`。
- 观察服务器日志与 `data/learning_state.json` 持久化。

## 故障排除
- 工具不可见：检查 `mcpServers` JSON、路径与 Node 版本。
- 模型未加载：检查 `thinking_models_db` JSON 与权限；参考 README_ZH.md。

## 交付与下一步
- 收到“确认”后：
  - 执行环境检查与所选部署方案；配置客户端；完成验证。
  - 生成并保存《项目部署手册.md》与《Debug测试报告.md》。
  - 生成并保存 `Trae里安装mcp的代码格式.md`，包含上述代码块与说明。

请您审阅此计划。若无误，请回复“确认”，我将按计划执行并交付全部文档与配置。