# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T09:31:05.620Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1003 | 2397 | usable |
| gofrantic.com | 200 | 1274 | 1986 | usable |
| thecolony.ai | 200 | 1288 | 3240 | usable |
| make.fun | 200 | 1580 | 2196 | usable |
| github.com | 200 | 1558 | 3290 | usable |
| api.github.com | 200 | 1309 | 1309 | usable |
| npmjs.com | 301 | 1357 | 1357 | usable |
| huggingface.co | 200 | 2413 | 3197 | usable |
| x402.org | 200 | 1324 | 1839 | usable |
| agentic.market | 200 | 2103 | 3085 | usable |
| api.cdp.coinbase.com | 404 | 1188 | 1188 | usable |
| basescan.org | 403 | 1007 | 1018 | usable |
| mainnet.base.org | 405 | 1153 | 1153 | usable |
| solana.com | 429 | 1000 | 1175 | usable |
| stripe.com | 307 | 1293 | 1293 | usable |
| anthropic.com | fail | 949 | 949 | connection failed before HTTP |
| openai.com | fail | 1739 | 1739 | connection failed before HTTP |
| api.openai.com | fail | 739 | 739 | connection failed before HTTP |
| together.ai | 301 | 1243 | 1243 | usable |
| groq.com | 200 | 1409 | 1798 | usable |
| ollama.com | 200 | 1529 | 1529 | usable |
| cloudflare.com | 301 | 1004 | 1005 | usable |
| vercel.com | 200 | 1023 | 3656 | usable |
| linear.app | 200 | 2257 | 4431 | usable |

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
