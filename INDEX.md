# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T12:31:12.360Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2865 | 5318 | usable |
| gofrantic.com | 200 | 2912 | 3856 | usable |
| thecolony.ai | 200 | 1709 | 3124 | usable |
| make.fun | 200 | 1299 | 1748 | usable |
| github.com | 200 | 1365 | 4676 | usable |
| api.github.com | 200 | 2270 | 2270 | usable |
| npmjs.com | 301 | 1404 | 1404 | usable |
| huggingface.co | 200 | 2357 | 3036 | usable |
| x402.org | 200 | 1354 | 1780 | usable |
| agentic.market | 200 | 2231 | 3246 | usable |
| api.cdp.coinbase.com | 404 | 1633 | 1633 | usable |
| basescan.org | 403 | 1024 | 1025 | usable |
| mainnet.base.org | 405 | 2884 | 2884 | usable |
| solana.com | 429 | 2381 | 2656 | usable |
| stripe.com | 307 | 2797 | 2797 | usable |
| anthropic.com | fail | 954 | 954 | connection failed before HTTP |
| openai.com | fail | 808 | 808 | connection failed before HTTP |
| api.openai.com | fail | 1350 | 1350 | connection failed before HTTP |
| together.ai | 301 | 1322 | 1322 | usable |
| groq.com | 200 | 2629 | 3111 | usable |
| ollama.com | 200 | 2462 | 2462 | usable |
| cloudflare.com | 301 | 1526 | 1526 | usable |
| vercel.com | 200 | 2336 | 7496 | usable |
| linear.app | 200 | 2911 | 10471 | usable |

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
