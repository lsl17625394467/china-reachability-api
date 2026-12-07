# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T19:31:08.358Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 301 | 2862 | usable |
| gofrantic.com | 200 | 768 | 1890 | usable |
| thecolony.ai | 200 | 635 | 2459 | usable |
| make.fun | 200 | 903 | 1609 | usable |
| github.com | 200 | 485 | 3972 | usable |
| api.github.com | 200 | 462 | 462 | usable |
| npmjs.com | 301 | 622 | 622 | usable |
| huggingface.co | 200 | 405 | 990 | usable |
| x402.org | 200 | 563 | 981 | usable |
| agentic.market | 200 | 1368 | 1655 | usable |
| api.cdp.coinbase.com | 404 | 544 | 544 | usable |
| basescan.org | 403 | 358 | 379 | usable |
| mainnet.base.org | 405 | 262 | 262 | usable |
| solana.com | 429 | 340 | 367 | usable |
| stripe.com | 307 | 611 | 611 | usable |
| anthropic.com | fail | 242 | 242 | connection failed before HTTP |
| openai.com | fail | 241 | 241 | connection failed before HTTP |
| api.openai.com | fail | 234 | 234 | connection failed before HTTP |
| together.ai | 301 | 662 | 662 | usable |
| groq.com | 200 | 597 | 1030 | usable |
| ollama.com | 200 | 1180 | 1255 | usable |
| cloudflare.com | 301 | 314 | 315 | usable |
| vercel.com | 200 | 366 | 2626 | usable |
| linear.app | 200 | 913 | 5124 | usable |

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
