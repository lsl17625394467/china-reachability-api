# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2027-01-01T09:41:40.330Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 572 | 4801 | usable |
| gofrantic.com | 200 | 910 | 1604 | usable |
| thecolony.ai | 200 | 574 | 2413 | usable |
| make.fun | 200 | 1009 | 1840 | usable |
| github.com | fail | 0 | 12004 | connection failed before HTTP |
| api.github.com | 200 | 2602 | 2602 | usable |
| npmjs.com | 301 | 505 | 505 | usable |
| huggingface.co | fail | 12001 | 12001 | connection failed before HTTP |
| x402.org | 200 | 1130 | 1636 | usable |
| agentic.market | 200 | 1732 | 1824 | usable |
| api.cdp.coinbase.com | 404 | 3133 | 3133 | usable |
| basescan.org | 403 | 1295 | 2349 | usable |
| mainnet.base.org | 405 | 238 | 238 | usable |
| solana.com | 429 | 2593 | 2969 | usable |
| stripe.com | 307 | 435 | 435 | usable |
| anthropic.com | 301 | 495 | 495 | usable |
| openai.com | 200 | 284 | 476 | usable |
| api.openai.com | fail | 12003 | 12003 | connection failed before HTTP |
| together.ai | 301 | 1696 | 1696 | usable |
| groq.com | 200 | 266 | 331 | usable |
| ollama.com | 200 | 626 | 1228 | usable |
| cloudflare.com | 301 | 1205 | 1205 | usable |
| vercel.com | 200 | 185 | 364 | usable |
| linear.app | 200 | 640 | 933 | usable |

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
