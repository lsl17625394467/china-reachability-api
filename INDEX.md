# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T08:31:04.719Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1683 | 2909 | usable |
| gofrantic.com | 200 | 4129 | 4747 | usable |
| thecolony.ai | 200 | 1960 | 2289 | usable |
| make.fun | 200 | 1220 | 1415 | usable |
| github.com | 200 | 926 | 1915 | usable |
| api.github.com | 200 | 832 | 832 | usable |
| npmjs.com | 301 | 876 | 876 | usable |
| huggingface.co | 200 | 1043 | 1326 | usable |
| x402.org | 200 | 899 | 1131 | usable |
| agentic.market | 200 | 2613 | 2998 | usable |
| api.cdp.coinbase.com | 404 | 1107 | 1107 | usable |
| basescan.org | 403 | 859 | 865 | usable |
| mainnet.base.org | 405 | 1062 | 1062 | usable |
| solana.com | 429 | 1155 | 1215 | usable |
| stripe.com | 307 | 1144 | 1144 | usable |
| anthropic.com | fail | 713 | 713 | connection failed before HTTP |
| openai.com | fail | 602 | 602 | connection failed before HTTP |
| api.openai.com | fail | 1340 | 1340 | connection failed before HTTP |
| together.ai | 301 | 1359 | 1359 | usable |
| groq.com | 200 | 1110 | 1225 | usable |
| ollama.com | 200 | 1317 | 1406 | usable |
| cloudflare.com | 301 | 1405 | 1405 | usable |
| vercel.com | 200 | 681 | 1799 | usable |
| linear.app | 200 | 1306 | 2582 | usable |

## What this means for agent infrastructure

- Endpoints that resolve to non-CN IPs and are not firewalled tend to connect in 0.2–1.5 s; the ones listed as `fail` never completed DNS/TCP/TLS from China.
- A site "working in the US" says nothing about China: the same host can be 300 ms from Frankfurt and unreachable from Shenzhen.

## Need your own endpoint checked?

- Free (status code only): `GET https://china-reach-audit.2390098382-380.workers.dev/audit?url=<url>`
- Paid, full timings, x402 on Base, $0.10–$0.50: `GET /audit-plus-basic-1`, `/audit-plus-pro-3`, `/audit-plus-max-5` (USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`, payTo `0x826119ae07FE1a2230c922AAcB1489E6828Df7dB`).
- Manual: send USDC (Base) and call `/order?tx=<hash>&url=...`.
- MCP: `POST https://china-reach-audit.2390098382-380.workers.dev/mcp` (tools: `china_reachability`, `x402_endpoint_check`).

## Reproduce

```bash
npx @agentcash/discovery china-reach-audit.2390098382-380.workers.dev -v
curl -s "https://china-reach-audit.2390098382-380.workers.dev/audit?url=https://openrouter.ai"
```
