# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T17:41:06.508Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 531 | 2358 | usable |
| gofrantic.com | 200 | 822 | 1540 | usable |
| thecolony.ai | 200 | 1482 | 2554 | usable |
| make.fun | 200 | 798 | 1440 | usable |
| github.com | 200 | 366 | 9776 | usable |
| api.github.com | 200 | 421 | 421 | usable |
| npmjs.com | 301 | 1525 | 1525 | usable |
| huggingface.co | 200 | 748 | 2031 | usable |
| x402.org | 200 | 1022 | 1575 | usable |
| agentic.market | 200 | 1737 | 1873 | usable |
| api.cdp.coinbase.com | 404 | 927 | 927 | usable |
| basescan.org | 403 | 898 | 1110 | usable |
| mainnet.base.org | 405 | 224 | 224 | usable |
| solana.com | 429 | 1036 | 1036 | usable |
| stripe.com | 307 | 452 | 452 | usable |
| anthropic.com | 301 | 486 | 486 | usable |
| openai.com | 200 | 302 | 521 | usable |
| api.openai.com | fail | 12002 | 12002 | connection failed before HTTP |
| together.ai | 200 | 2649 | 3914 | usable |
| groq.com | 200 | 284 | 347 | usable |
| ollama.com | 200 | 864 | 1255 | usable |
| cloudflare.com | 301 | 477 | 477 | usable |
| vercel.com | 200 | 331 | 499 | usable |
| linear.app | 200 | 885 | 1181 | usable |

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
