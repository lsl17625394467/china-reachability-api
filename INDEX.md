# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-27T19:20:28.965Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 523 | 995 | usable |
| gofrantic.com | 200 | 750 | 1050 | usable |
| thecolony.ai | 200 | 689 | 1116 | usable |
| make.fun | 200 | 767 | 980 | usable |
| github.com | 200 | 237 | 544 | usable |
| api.github.com | 200 | 294 | 294 | usable |
| npmjs.com | 301 | 527 | 527 | usable |
| huggingface.co | 200 | 1241 | 1719 | usable |
| x402.org | 200 | 662 | 830 | usable |
| agentic.market | 200 | 1468 | 1799 | usable |
| api.cdp.coinbase.com | 404 | 904 | 904 | usable |
| basescan.org | 403 | 602 | 602 | usable |
| mainnet.base.org | 405 | 248 | 248 | usable |
| solana.com | 429 | 821 | 835 | usable |
| stripe.com | 307 | 447 | 447 | usable |
| anthropic.com | 301 | 477 | 477 | usable |
| openai.com | 200 | 281 | 497 | usable |
| api.openai.com | 421 | 1191 | 1191 | usable |
| together.ai | 200 | 2462 | 3533 | usable |
| groq.com | 200 | 275 | 340 | usable |
| ollama.com | 200 | 538 | 790 | usable |
| cloudflare.com | 301 | 461 | 462 | usable |
| vercel.com | 200 | 183 | 354 | usable |
| linear.app | 200 | 1015 | 1308 | usable |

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
