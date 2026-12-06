# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T07:31:11.115Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 3773 | 6016 | usable |
| gofrantic.com | 200 | 2072 | 3291 | usable |
| thecolony.ai | 200 | 1351 | 3133 | usable |
| make.fun | 200 | 1842 | 2345 | usable |
| github.com | 200 | 2549 | 4684 | usable |
| api.github.com | 200 | 2060 | 2060 | usable |
| npmjs.com | 301 | 1371 | 1371 | usable |
| huggingface.co | 200 | 1651 | 3286 | usable |
| x402.org | 200 | 2141 | 2867 | usable |
| agentic.market | 200 | 3128 | 4235 | usable |
| api.cdp.coinbase.com | 404 | 2207 | 2207 | usable |
| basescan.org | 403 | 4646 | 4842 | usable |
| mainnet.base.org | 405 | 2527 | 2527 | usable |
| solana.com | 429 | 1493 | 1785 | usable |
| stripe.com | 307 | 2582 | 2582 | usable |
| anthropic.com | fail | 1253 | 1253 | connection failed before HTTP |
| openai.com | fail | 1016 | 1016 | connection failed before HTTP |
| api.openai.com | fail | 1998 | 1998 | connection failed before HTTP |
| together.ai | 301 | 1526 | 1526 | usable |
| groq.com | 200 | 3336 | 4439 | usable |
| ollama.com | 200 | 1528 | 1989 | usable |
| cloudflare.com | 301 | 1298 | 1298 | usable |
| vercel.com | 200 | 1303 | 4129 | usable |
| linear.app | 200 | 1666 | 9282 | usable |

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
