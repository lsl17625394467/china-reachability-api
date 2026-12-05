# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T04:31:22.021Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1230 | 1773 | usable |
| gofrantic.com | 200 | 1318 | 1830 | usable |
| thecolony.ai | 200 | 1368 | 1761 | usable |
| make.fun | 200 | 1530 | 2018 | usable |
| github.com | 200 | 1650 | 2458 | usable |
| api.github.com | 200 | 1982 | 1982 | usable |
| npmjs.com | 301 | 1210 | 1210 | usable |
| huggingface.co | 200 | 3263 | 3582 | usable |
| x402.org | 200 | 1140 | 1926 | usable |
| agentic.market | 200 | 2967 | 3317 | usable |
| api.cdp.coinbase.com | 404 | 1411 | 1411 | usable |
| basescan.org | 403 | 1227 | 1228 | usable |
| mainnet.base.org | 405 | 1105 | 1105 | usable |
| solana.com | 429 | 706 | 828 | usable |
| stripe.com | 307 | 1040 | 1040 | usable |
| anthropic.com | fail | 2223 | 2223 | connection failed before HTTP |
| openai.com | fail | 467 | 467 | connection failed before HTTP |
| api.openai.com | fail | 506 | 506 | connection failed before HTTP |
| together.ai | 200 | 2630 | 3741 | usable |
| groq.com | 200 | 1366 | 1656 | usable |
| ollama.com | 200 | 1542 | 1652 | usable |
| cloudflare.com | 200 | 1964 | 3882 | usable |
| vercel.com | 200 | 1565 | 2672 | usable |
| linear.app | 200 | 1438 | 3253 | usable |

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
