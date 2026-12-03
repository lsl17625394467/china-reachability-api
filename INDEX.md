# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T16:31:04.884Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1199 | 3460 | usable |
| gofrantic.com | 200 | 2501 | 3044 | usable |
| thecolony.ai | 200 | 1653 | 4433 | usable |
| make.fun | 200 | 1624 | 2374 | usable |
| github.com | 200 | 1134 | 2957 | usable |
| api.github.com | 200 | 2181 | 2181 | usable |
| npmjs.com | 301 | 1215 | 1215 | usable |
| huggingface.co | 200 | 1510 | 2360 | usable |
| x402.org | 200 | 1032 | 1545 | usable |
| agentic.market | 200 | 2064 | 3109 | usable |
| api.cdp.coinbase.com | 404 | 2014 | 2014 | usable |
| basescan.org | 403 | 2194 | 2212 | usable |
| mainnet.base.org | 405 | 1337 | 1337 | usable |
| solana.com | 429 | 1217 | 1217 | usable |
| stripe.com | 307 | 2531 | 2531 | usable |
| anthropic.com | fail | 1086 | 1086 | connection failed before HTTP |
| openai.com | fail | 1804 | 1804 | connection failed before HTTP |
| api.openai.com | fail | 3706 | 3706 | connection failed before HTTP |
| together.ai | 301 | 1808 | 1808 | usable |
| groq.com | 200 | 1019 | 1535 | usable |
| ollama.com | 200 | 3100 | 3105 | usable |
| cloudflare.com | 301 | 2605 | 2605 | usable |
| vercel.com | 200 | 1993 | 4075 | usable |
| linear.app | 200 | 1873 | 6068 | usable |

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
