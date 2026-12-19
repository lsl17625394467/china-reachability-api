# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-19T10:33:08.703Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 765 | 2160 | usable |
| gofrantic.com | 200 | 951 | 1913 | usable |
| thecolony.ai | 200 | 537 | 1449 | usable |
| make.fun | 200 | 2422 | 3096 | usable |
| github.com | 200 | 702 | 12008 | usable |
| api.github.com | 200 | 2464 | 2465 | usable |
| npmjs.com | 301 | 508 | 508 | usable |
| huggingface.co | 200 | 2904 | 4856 | usable |
| x402.org | 200 | 519 | 1023 | usable |
| agentic.market | 200 | 1816 | 1911 | usable |
| api.cdp.coinbase.com | 404 | 2659 | 2659 | usable |
| basescan.org | 403 | 899 | 899 | usable |
| mainnet.base.org | 405 | 255 | 255 | usable |
| solana.com | 429 | 2444 | 2768 | usable |
| stripe.com | 307 | 452 | 452 | usable |
| anthropic.com | 301 | 644 | 644 | usable |
| openai.com | 200 | 300 | 511 | usable |
| api.openai.com | 421 | 1436 | 1436 | usable |
| together.ai | 200 | 5835 | 12585 | usable |
| groq.com | 200 | 265 | 329 | usable |
| ollama.com | 200 | 554 | 1684 | usable |
| cloudflare.com | 301 | 474 | 474 | usable |
| vercel.com | 200 | 273 | 529 | usable |
| linear.app | 200 | 991 | 1295 | usable |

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
