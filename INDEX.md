# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-17T13:32:51.886Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 507 | 2424 | usable |
| gofrantic.com | 200 | 941 | 1806 | usable |
| thecolony.ai | 200 | 593 | 2669 | usable |
| make.fun | 200 | 1131 | 1732 | usable |
| github.com | 200 | 416 | 12009 | usable |
| api.github.com | 200 | 1468 | 1557 | usable |
| npmjs.com | 301 | 462 | 462 | usable |
| huggingface.co | fail | 12014 | 12014 | connection failed before HTTP |
| x402.org | 200 | 833 | 1379 | usable |
| agentic.market | 200 | 2667 | 2762 | usable |
| api.cdp.coinbase.com | 404 | 1889 | 1889 | usable |
| basescan.org | 403 | 668 | 669 | usable |
| mainnet.base.org | 405 | 230 | 230 | usable |
| solana.com | 429 | 1493 | 1494 | usable |
| stripe.com | 307 | 424 | 424 | usable |
| anthropic.com | 301 | 1223 | 3102 | usable |
| openai.com | 200 | 301 | 533 | usable |
| api.openai.com | 421 | 984 | 984 | usable |
| together.ai | 301 | 1066 | 1066 | usable |
| groq.com | 200 | 263 | 327 | usable |
| ollama.com | 200 | 605 | 1044 | usable |
| cloudflare.com | 301 | 1259 | 1259 | usable |
| vercel.com | 200 | 261 | 507 | usable |
| linear.app | 200 | 889 | 1148 | usable |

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
