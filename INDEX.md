# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T18:31:08.381Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 522 | 867 | usable |
| gofrantic.com | 200 | 736 | 1058 | usable |
| thecolony.ai | 200 | 533 | 680 | usable |
| make.fun | 200 | 582 | 723 | usable |
| github.com | 200 | 431 | 781 | usable |
| api.github.com | 200 | 484 | 484 | usable |
| npmjs.com | 301 | 335 | 335 | usable |
| huggingface.co | 200 | 413 | 624 | usable |
| x402.org | 200 | 480 | 806 | usable |
| agentic.market | 200 | 999 | 1188 | usable |
| api.cdp.coinbase.com | 404 | 569 | 569 | usable |
| basescan.org | 403 | 351 | 352 | usable |
| mainnet.base.org | 405 | 5465 | 5465 | usable |
| solana.com | 429 | 5421 | 5491 | usable |
| stripe.com | 307 | 796 | 796 | usable |
| anthropic.com | 301 | 394 | 394 | usable |
| openai.com | 200 | 387 | 651 | usable |
| api.openai.com | 421 | 635 | 635 | usable |
| together.ai | 301 | 626 | 626 | usable |
| groq.com | 200 | 602 | 708 | usable |
| ollama.com | 200 | 720 | 790 | usable |
| cloudflare.com | 301 | 278 | 279 | usable |
| vercel.com | 200 | 471 | 831 | usable |
| linear.app | 200 | 885 | 1200 | usable |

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
