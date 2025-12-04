import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js"

async function run() {
  const transport = new StdioClientTransport({
    command: "node",
    args: [
      "e:\\User\\GitHub\\thinking_models_mcp\\node_modules\\@thinking-models\\mcp-server\\build\\thinking_models_server.js"
    ],
    env: { TZ: "Asia/Shanghai" }
  })

  const client = new Client({ name: "release_test", version: "0.0.1" }, { capabilities: { tools: {} } })

  await client.connect(transport)

  const tools = await client.listTools({})
  console.log("TOOLS", JSON.stringify(tools, null, 2))

  const v = await client.callTool({ name: "get_server_version", arguments: {} })
  console.log("VERSION", JSON.stringify(v, null, 2))

  const cats = await client.callTool({ name: "get_categories", arguments: { lang: "zh" } })
  console.log("CATEGORIES", JSON.stringify(cats, null, 2))

  const list = await client.callTool({ name: "list_models", arguments: { lang: "zh", limit: 5 } })
  console.log("LIST", JSON.stringify(list, null, 2))

  await transport.close()
}

run().catch(err => { console.error("TEST_ERROR", err); process.exit(1) })
