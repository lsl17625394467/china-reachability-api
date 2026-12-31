# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T03:41:05.758Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1506 | 2421 | usable |
| gofrantic.com | 200 | 895 | 1309 | usable |
| thecolony.ai | 200 | 667 | 1313 | usable |
| make.fun | 200 | 1006 | 1211 | usable |
| github.com | 200 | 649 | 11855 | usable |
| api.github.com | 200 | 383 | 384 | usable |
| npmjs.com | 301 | 472 | 472 | usable |
| huggingface.co | 200 | 733 | 1021 | usable |
| x402.org | 200 | 1039 | 1370 | usable |
| agentic.market | 200 | 1547 | 1866 | usable |
| api.cdp.coinbase.com | 404 | 894 | 894 | usable |
| basescan.org | 403 | 666 | 666 | usable |
| mainnet.base.org | 405 | 241 | 241 | usable |
| solana.com | 429 | 962 | 1003 | usable |
| stripe.com | 307 | 439 | 439 | usable |
| anthropic.com | 301 | 489 | 489 | usable |
| openai.com | 200 | 309 | 523 | usable |
| api.openai.com | fail | 12015 | 12015 | connection failed before HTTP |
| together.ai | 200 | 1766 | 3712 | usable |
| groq.com | 200 | 276 | 341 | usable |
| ollama.com | 200 | 659 | 1089 | usable |
| cloudflare.com | 301 | 491 | 492 | usable |
| vercel.com | 200 | 195 | 362 | usable |
| linear.app | 200 | 1700 | 1996 | usable |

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
