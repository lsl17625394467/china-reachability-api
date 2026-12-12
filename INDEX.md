# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-12T12:47:24.147Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 990 | 3053 | usable |
| gofrantic.com | 200 | 1082 | 2974 | usable |
| thecolony.ai | 200 | 526 | 1583 | usable |
| make.fun | 200 | 765 | 1201 | usable |
| github.com | 200 | 1540 | 12005 | usable |
| api.github.com | 200 | 324 | 324 | usable |
| npmjs.com | 301 | 1418 | 1418 | usable |
| huggingface.co | 200 | 5541 | 6250 | usable |
| x402.org | 200 | 1022 | 1602 | usable |
| agentic.market | 200 | 1208 | 1462 | usable |
| api.cdp.coinbase.com | 404 | 1889 | 1889 | usable |
| basescan.org | 403 | 616 | 618 | usable |
| mainnet.base.org | 405 | 335 | 335 | usable |
| solana.com | fail | 12014 | 12014 | connection failed before HTTP |
| stripe.com | 307 | 461 | 461 | usable |
| anthropic.com | 301 | 1095 | 1095 | usable |
| openai.com | 200 | 377 | 621 | usable |
| api.openai.com | fail | 12008 | 12008 | connection failed before HTTP |
| together.ai | 200 | 7038 | 14398 | usable |
| groq.com | 200 | 690 | 753 | usable |
| ollama.com | 200 | 3515 | 3515 | usable |
| cloudflare.com | 301 | 667 | 667 | usable |
| vercel.com | 200 | 262 | 515 | usable |
| linear.app | 200 | 640 | 946 | usable |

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
