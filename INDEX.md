# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T08:32:46.895Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1757 | 4189 | usable |
| gofrantic.com | 200 | 1409 | 2297 | usable |
| thecolony.ai | 200 | 720 | 1493 | usable |
| make.fun | 200 | 738 | 1271 | usable |
| github.com | 200 | 297 | 12011 | usable |
| api.github.com | 200 | 1494 | 1494 | usable |
| npmjs.com | 301 | 483 | 484 | usable |
| huggingface.co | 200 | 1605 | 2722 | usable |
| x402.org | 200 | 938 | 1428 | usable |
| agentic.market | 200 | 1338 | 1574 | usable |
| api.cdp.coinbase.com | 404 | 1668 | 1668 | usable |
| basescan.org | 403 | 792 | 982 | usable |
| mainnet.base.org | 405 | 230 | 230 | usable |
| solana.com | 429 | 1264 | 1594 | usable |
| stripe.com | 307 | 1391 | 1391 | usable |
| anthropic.com | 301 | 1082 | 1082 | usable |
| openai.com | 200 | 290 | 497 | usable |
| api.openai.com | 421 | 2331 | 2331 | usable |
| together.ai | 301 | 704 | 704 | usable |
| groq.com | 200 | 666 | 1276 | usable |
| ollama.com | 200 | 609 | 801 | usable |
| cloudflare.com | 301 | 463 | 463 | usable |
| vercel.com | 200 | 6600 | 12002 | usable |
| linear.app | 200 | 996 | 1295 | usable |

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
