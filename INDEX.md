# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T04:31:10.454Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 8903 | 12012 | usable |
| gofrantic.com | 200 | 1666 | 11285 | usable |
| thecolony.ai | 200 | 1602 | 12008 | usable |
| make.fun | 200 | 7058 | 12005 | usable |
| github.com | 200 | 3694 | 12001 | usable |
| api.github.com | 200 | 1653 | 1653 | usable |
| npmjs.com | 301 | 744 | 744 | usable |
| huggingface.co | 200 | 7978 | 12004 | usable |
| x402.org | 200 | 1291 | 5659 | usable |
| agentic.market | 200 | 8244 | 10860 | usable |
| api.cdp.coinbase.com | 404 | 1834 | 1834 | usable |
| basescan.org | 403 | 1314 | 1315 | usable |
| mainnet.base.org | 405 | 730 | 730 | usable |
| solana.com | 429 | 6837 | 12005 | usable |
| stripe.com | 307 | 1450 | 1451 | usable |
| anthropic.com | fail | 805 | 805 | connection failed before HTTP |
| openai.com | fail | 600 | 600 | connection failed before HTTP |
| api.openai.com | fail | 5478 | 5478 | connection failed before HTTP |
| together.ai | 301 | 940 | 940 | usable |
| groq.com | 200 | 7139 | 10600 | usable |
| ollama.com | 200 | 7139 | 9327 | usable |
| cloudflare.com | 301 | 1131 | 1131 | usable |
| vercel.com | 200 | 1527 | 12009 | usable |
| linear.app | 200 | 2179 | 12006 | usable |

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
