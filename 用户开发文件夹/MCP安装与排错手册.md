# MCP 安装与排错保姆级手册（Windows 11 + Trae）

## 一、环境准备
- Node.js ≥ 18（建议 20+）：`node -v`
- Git ≥ 2.5：`git --version`
- 可选代理（若需外网安装依赖）：PowerShell 设置 `http_proxy`、`https_proxy`
- 路径与转义：Windows 路径在 JSON 中使用双反斜杠，例如 `e:\\User\\GitHub\\thinking_models_mcp\\...`

## 二、工作区结构（清理后的标准）
- `package.json`：本地依赖与入口说明
- `node_modules/`：依赖目录（含 `@thinking-models/mcp-server`、`@modelcontextprotocol/sdk`、`zod`）
- `用户开发文件夹/Trae发布包入口配置.json`：Trae 的 MCP 启动配置（发布包入口）
- `scripts/mcp_release_test.js`：自动化本地验证脚本
- `models/`：你的自定义模型 JSON（长期维护）
- 其余文档可选；不保留本地构建与最小入口以避免混淆

## 三、安装步骤
- 初始化依赖（已在当前工作区完成）
  - `npm i @thinking-models/mcp-server@2.2.2 --save-exact`
  - `npm i @modelcontextprotocol/sdk@1.2.0 zod@3.22.4 --save-exact`
- Trae 启动配置（发布包入口）
  - 文件：`用户开发文件夹/Trae发布包入口配置.json`
  - 内容：
    ```json
    {
      "mcpServers": {
        "tianji_release": {
          "type": "stdio",
          "command": "node",
          "args": [
            "e:\\User\\GitHub\\thinking_models_mcp\\node_modules\\@thinking-models\\mcp-server\\build\\thinking_models_server.js"
          ],
          "env": {
            "TZ": "Asia/Shanghai"
          }
        }
      }
    }
    ```
- 在 Trae 中加载上述 JSON 配置，并确保只启用一个 MCP 条目（`tianji_release`）
- 完整退出并重启 Trae，使配置生效

## 四、使用与调用规范
- 工具名全部为下划线：例如 `get_server_version`、`get_categories`、`list_models`
- 参数必须是 JSON 对象：即使为空也要 `{}`
  - 正确示例：
    - `get_server_version {}`
    - `get_categories {"lang":"zh"}`
    - `list_models {"lang":"zh","limit":5}`
- 常用工具示例：
  - `search_models {"query":"决策","limit":5}`
  - `get_model_info {"model_id":"decision_tree","fields":["all"]}`
  - `recommend_models_for_problem {"problem_keywords":["新增","质量","风险"],"limit":5}`

## 五、自动化自检（无需手动在 Trae 验证）
- 运行脚本：`node scripts/mcp_release_test.js`
- 期望输出：
  - TOOLS 列表为下划线工具名
  - VERSION 返回版本与模型统计
  - CATEGORIES 返回主分类字典
  - LIST 返回 5 条模型摘要

## 六、常见错误与排查
- 提示“argument schema 与 - 不兼容”
  - 现象：工具调用报 schema 不兼容
  - 根因：参数未使用标准 JSON 对象（缺少 `{}`），或客户端加载了含连字符工具名的旧入口
  - 解决：
    - 调用时使用“工具名 + 空格 + JSON 对象参数”格式，例如 `get_server_version {}`
    - 在 MCP 服务器列表里只保留 `tianji_release` 一个条目，删除或禁用其他入口；重启 Trae
- 工具列表仍出现连字符
  - 现象：`get-categories` 等连字符工具仍可见
  - 解决：说明仍在加载旧入口；只启用发布包入口；重启 Trae；必要时删除工作区内其他 MCP 配置文件
- Windows 路径或权限问题
  - 现象：无法启动或找不到入口文件
  - 解决：路径使用双反斜杠；确认 `node` 在 PATH 中；以管理员身份运行或检查杀毒软件拦截
- 代理/网络问题（安装依赖失败）
  - 解决：在 PowerShell 设置临时代理：
    ```powershell
    $Env:http_proxy="http://127.0.0.1:7890";$Env:https_proxy="http://127.0.0.1:7890"
    ```

## 七、模型长期存储与安全
- 存放路径：`e:\\User\\GitHub\\thinking_models_mcp\\models\\`
- 版本管理：用 Git 私有仓库；加密归档（7-Zip AES-256 或磁盘加密）
- 敏感数据隔离：模型 JSON 不存放密钥与隐私数据；动态参数置于 `.env`（忽略提交）
- 恢复：如需重新导入，使用 `create_thinking_model` 按 JSON 字段导入；用 `get_model_info` 验证一致性

## 八、一次性检查清单
- 只启用 `tianji_release`；无其他 MCP 条目
- 工具名显示全部为下划线
- 调用格式为“工具名 + JSON 对象”
- `scripts/mcp_release_test.js` 运行通过
- 自定义模型存放于 `models/`，版本与备份正常

## 九、附录：手动验证命令示例
- 版本：`get_server_version {}`
- 分类：`get_categories {"lang":"zh"}`
- 列表：`list_models {"lang":"zh","limit":5}`
