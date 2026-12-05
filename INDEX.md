# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T13:31:07.775Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1114 | 2423 | usable |
| gofrantic.com | 200 | 2157 | 2410 | usable |
| thecolony.ai | 200 | 2027 | 2847 | usable |
| make.fun | 200 | 1435 | 1665 | usable |
| github.com | 200 | 937 | 1790 | usable |
| api.github.com | 200 | 1453 | 1453 | usable |
| npmjs.com | 301 | 1559 | 1559 | usable |
| huggingface.co | 200 | 2650 | 3933 | usable |
| x402.org | 200 | 4951 | 5415 | usable |
| agentic.market | 200 | 2354 | 2954 | usable |
| api.cdp.coinbase.com | 404 | 1989 | 1990 | usable |
| basescan.org | 403 | 2126 | 2126 | usable |
| mainnet.base.org | 405 | 1079 | 1079 | usable |
| solana.com | 429 | 1763 | 1891 | usable |
| stripe.com | 307 | 1961 | 1961 | usable |
| anthropic.com | fail | 1285 | 1285 | connection failed before HTTP |
| openai.com | fail | 1036 | 1036 | connection failed before HTTP |
| api.openai.com | fail | 1935 | 1935 | connection failed before HTTP |
| together.ai | 301 | 3277 | 3277 | usable |
| groq.com | 200 | 819 | 1258 | usable |
| ollama.com | 200 | 3195 | 3276 | usable |
| cloudflare.com | 301 | 1430 | 1430 | usable |
| vercel.com | 200 | 2658 | 5193 | usable |
| linear.app | 200 | 3202 | 6288 | usable |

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
