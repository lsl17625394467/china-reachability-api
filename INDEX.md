# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T02:20:35.999Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 662 | 1501 | usable |
| gofrantic.com | 200 | 833 | 1075 | usable |
| thecolony.ai | 200 | 537 | 1127 | usable |
| make.fun | 200 | 672 | 847 | usable |
| github.com | 200 | 2801 | 5522 | usable |
| api.github.com | 200 | 295 | 295 | usable |
| npmjs.com | 301 | 557 | 557 | usable |
| huggingface.co | 200 | 2083 | 4098 | usable |
| x402.org | 200 | 782 | 973 | usable |
| agentic.market | 200 | 1475 | 1785 | usable |
| api.cdp.coinbase.com | 404 | 4050 | 4050 | usable |
| basescan.org | 403 | 641 | 641 | usable |
| mainnet.base.org | 405 | 232 | 232 | usable |
| solana.com | 429 | 1932 | 2228 | usable |
| stripe.com | 307 | 432 | 432 | usable |
| anthropic.com | 301 | 498 | 498 | usable |
| openai.com | 200 | 274 | 488 | usable |
| api.openai.com | 421 | 1794 | 1794 | usable |
| together.ai | 301 | 2162 | 2162 | usable |
| groq.com | 200 | 285 | 350 | usable |
| ollama.com | 200 | 999 | 1237 | usable |
| cloudflare.com | 301 | 473 | 473 | usable |
| vercel.com | 200 | 188 | 362 | usable |
| linear.app | 200 | 674 | 973 | usable |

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
