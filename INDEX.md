# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T17:31:08.492Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 514 | 9938 | usable |
| gofrantic.com | 200 | 1996 | 4115 | usable |
| thecolony.ai | 200 | 1251 | 7112 | usable |
| make.fun | 200 | 1340 | 3240 | usable |
| github.com | 200 | 1570 | 11352 | usable |
| api.github.com | 200 | 702 | 702 | usable |
| npmjs.com | 301 | 420 | 420 | usable |
| huggingface.co | 200 | 613 | 2800 | usable |
| x402.org | 200 | 665 | 2048 | usable |
| agentic.market | 200 | 1488 | 2749 | usable |
| api.cdp.coinbase.com | 404 | 919 | 919 | usable |
| basescan.org | 403 | 2024 | 2025 | usable |
| mainnet.base.org | 405 | 339 | 339 | usable |
| solana.com | 429 | 1724 | 1779 | usable |
| stripe.com | 307 | 651 | 651 | usable |
| anthropic.com | fail | 287 | 287 | connection failed before HTTP |
| openai.com | fail | 266 | 266 | connection failed before HTTP |
| api.openai.com | fail | 519 | 519 | connection failed before HTTP |
| together.ai | 301 | 620 | 620 | usable |
| groq.com | 200 | 931 | 1265 | usable |
| ollama.com | 200 | 1838 | 1892 | usable |
| cloudflare.com | 301 | 748 | 748 | usable |
| vercel.com | 200 | 367 | 3481 | usable |
| linear.app | 200 | 1274 | 5821 | usable |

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
