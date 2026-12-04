# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T19:31:07.255Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1046 | 1473 | usable |
| gofrantic.com | 200 | 1357 | 1573 | usable |
| thecolony.ai | 200 | 1086 | 1394 | usable |
| make.fun | 200 | 1377 | 1537 | usable |
| github.com | 200 | 1458 | 2099 | usable |
| api.github.com | 200 | 1635 | 1635 | usable |
| npmjs.com | 301 | 925 | 925 | usable |
| huggingface.co | 200 | 1200 | 1500 | usable |
| x402.org | 200 | 1369 | 1574 | usable |
| agentic.market | 200 | 2512 | 2764 | usable |
| api.cdp.coinbase.com | 404 | 2380 | 2380 | usable |
| basescan.org | 403 | 1061 | 1068 | usable |
| mainnet.base.org | 405 | 1468 | 1468 | usable |
| solana.com | 429 | 1100 | 1159 | usable |
| stripe.com | 307 | 1311 | 1311 | usable |
| anthropic.com | fail | 945 | 945 | connection failed before HTTP |
| openai.com | fail | 1255 | 1255 | connection failed before HTTP |
| api.openai.com | fail | 831 | 831 | connection failed before HTTP |
| together.ai | 301 | 1257 | 1257 | usable |
| groq.com | 200 | 1362 | 1550 | usable |
| ollama.com | 200 | 2892 | 2912 | usable |
| cloudflare.com | 301 | 1474 | 1474 | usable |
| vercel.com | 200 | 1022 | 1577 | usable |
| linear.app | 200 | 2392 | 3086 | usable |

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
