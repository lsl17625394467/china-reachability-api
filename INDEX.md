# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T10:31:03.895Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 898 | 2293 | usable |
| gofrantic.com | 200 | 1115 | 1526 | usable |
| thecolony.ai | 200 | 1575 | 2724 | usable |
| make.fun | 200 | 1078 | 1696 | usable |
| github.com | 200 | 869 | 1393 | usable |
| api.github.com | 200 | 3289 | 3289 | usable |
| npmjs.com | 301 | 947 | 947 | usable |
| huggingface.co | 200 | 1134 | 1735 | usable |
| x402.org | 200 | 1034 | 1247 | usable |
| agentic.market | 200 | 1714 | 1973 | usable |
| api.cdp.coinbase.com | 404 | 930 | 930 | usable |
| basescan.org | 403 | 816 | 822 | usable |
| mainnet.base.org | 405 | 900 | 900 | usable |
| solana.com | 429 | 2091 | 2168 | usable |
| stripe.com | 307 | 1292 | 1292 | usable |
| anthropic.com | fail | 815 | 815 | connection failed before HTTP |
| openai.com | fail | 812 | 812 | connection failed before HTTP |
| api.openai.com | fail | 908 | 908 | connection failed before HTTP |
| together.ai | 301 | 2099 | 2099 | usable |
| groq.com | 200 | 1124 | 1327 | usable |
| ollama.com | 200 | 1780 | 1890 | usable |
| cloudflare.com | 301 | 789 | 789 | usable |
| vercel.com | 200 | 1031 | 2142 | usable |
| linear.app | 200 | 1403 | 2569 | usable |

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
