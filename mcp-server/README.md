# china-reach-mcp

An [MCP](https://modelcontextprotocol.io) server that lets an AI agent check **real mainland-China reachability** and **x402 endpoint compliance**. Zero dependencies; speaks JSON-RPC 2.0 over stdio.

## Tools

| Tool | Arguments | What it does |
| --- | --- | --- |
| `china_reachability` | `urls` (1-3 absolute http(s) URLs) | Loads each URL from a real residential CN IP: HTTP status, DNS/TCP/TLS/TTFB/total ms. |
| `x402_endpoint_check` | `url` | Requests a paid x402 endpoint without payment and validates its HTTP 402 challenge (scheme, network, amount, payTo, resource). |

## Add to Claude Desktop

Edit `claude_desktop_config.json` (macOS: `~/Library/Application Support/Claude/`, Windows: `%APPDATA%\Claude\`):

```json
{
  "mcpServers": {
    "china-reach": {
      "command": "npx",
      "args": ["-y", "china-reach-mcp"]
    }
  }
}
```

## Add to Cursor

`~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):

```json
{
  "mcpServers": {
    "china-reach": {
      "command": "npx",
      "args": ["-y", "china-reach-mcp"]
    }
  }
}
```

## Add to Claude Code

```bash
claude mcp add china-reach -- npx -y china-reach-mcp
```

## Configuration

Set `CHINA_REACH_BASE` to override the service base URL (defaults to the hosted endpoint). The server needs outbound HTTPS to reach it.

## Honesty note

Measurements come from a single real residential connection in mainland China, with no VPN in the path. They are one vantage point and can vary by ISP, province and time - useful evidence, not a guarantee for every user in China.

## License

MIT
