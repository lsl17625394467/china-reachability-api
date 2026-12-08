# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T16:31:21.647Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 484 | 834 | usable |
| gofrantic.com | 200 | 553 | 678 | usable |
| thecolony.ai | 200 | 1143 | 1355 | usable |
| make.fun | 200 | 625 | 766 | usable |
| github.com | 200 | 513 | 853 | usable |
| api.github.com | 200 | 468 | 468 | usable |
| npmjs.com | 301 | 384 | 384 | usable |
| huggingface.co | 200 | 529 | 672 | usable |
| x402.org | 200 | 327 | 438 | usable |
| agentic.market | 200 | 991 | 1127 | usable |
| api.cdp.coinbase.com | 404 | 630 | 630 | usable |
| basescan.org | 403 | 524 | 524 | usable |
| mainnet.base.org | 405 | 393 | 393 | usable |
| solana.com | 429 | 501 | 571 | usable |
| stripe.com | 307 | 406 | 406 | usable |
| anthropic.com | 301 | 398 | 398 | usable |
| openai.com | 200 | 303 | 488 | usable |
| api.openai.com | 421 | 251 | 251 | usable |
| together.ai | 200 | 6573 | 6918 | usable |
| groq.com | 200 | 608 | 742 | usable |
| ollama.com | 200 | 551 | 603 | usable |
| cloudflare.com | 200 | 983 | 1601 | usable |
| vercel.com | 200 | 460 | 1015 | usable |
| linear.app | 200 | 1924 | 2343 | usable |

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
