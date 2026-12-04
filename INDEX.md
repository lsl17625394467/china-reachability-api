# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T21:31:06.036Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1041 | 1500 | usable |
| gofrantic.com | 200 | 1463 | 1871 | usable |
| thecolony.ai | 200 | 991 | 1213 | usable |
| make.fun | 200 | 1420 | 1571 | usable |
| github.com | 200 | 999 | 1296 | usable |
| api.github.com | 200 | 1231 | 1232 | usable |
| npmjs.com | 301 | 3059 | 3059 | usable |
| huggingface.co | 200 | 1241 | 1472 | usable |
| x402.org | 200 | 1546 | 1753 | usable |
| agentic.market | 200 | 2087 | 2255 | usable |
| api.cdp.coinbase.com | 404 | 1689 | 1689 | usable |
| basescan.org | 403 | 877 | 890 | usable |
| mainnet.base.org | 405 | 959 | 959 | usable |
| solana.com | 429 | 762 | 814 | usable |
| stripe.com | 307 | 982 | 982 | usable |
| anthropic.com | fail | 1228 | 1228 | connection failed before HTTP |
| openai.com | fail | 750 | 750 | connection failed before HTTP |
| api.openai.com | fail | 844 | 844 | connection failed before HTTP |
| together.ai | 301 | 1026 | 1026 | usable |
| groq.com | 200 | 1133 | 1255 | usable |
| ollama.com | 200 | 2133 | 2145 | usable |
| cloudflare.com | 301 | 1368 | 1368 | usable |
| vercel.com | 200 | 1934 | 2234 | usable |
| linear.app | 200 | 1343 | 1856 | usable |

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
