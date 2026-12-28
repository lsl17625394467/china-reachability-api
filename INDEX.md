# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-28T03:20:29.808Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 546 | 1483 | usable |
| gofrantic.com | 200 | 641 | 1016 | usable |
| thecolony.ai | 200 | 998 | 1815 | usable |
| make.fun | 200 | 735 | 937 | usable |
| github.com | 200 | 343 | 4312 | usable |
| api.github.com | 200 | 289 | 290 | usable |
| npmjs.com | 301 | 507 | 508 | usable |
| huggingface.co | 200 | 1696 | 2568 | usable |
| x402.org | 200 | 765 | 1111 | usable |
| agentic.market | 200 | 1742 | 2058 | usable |
| api.cdp.coinbase.com | 404 | 1498 | 1498 | usable |
| basescan.org | 403 | 826 | 826 | usable |
| mainnet.base.org | 405 | 258 | 258 | usable |
| solana.com | 429 | 2322 | 2472 | usable |
| stripe.com | 307 | 1270 | 1270 | usable |
| anthropic.com | 301 | 479 | 479 | usable |
| openai.com | 200 | 291 | 505 | usable |
| api.openai.com | 421 | 2215 | 2215 | usable |
| together.ai | 301 | 659 | 659 | usable |
| groq.com | 200 | 1313 | 2946 | usable |
| ollama.com | 200 | 584 | 857 | usable |
| cloudflare.com | 301 | 497 | 497 | usable |
| vercel.com | 200 | 177 | 348 | usable |
| linear.app | 200 | 579 | 871 | usable |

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
