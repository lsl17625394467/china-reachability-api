# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T04:55:28.422Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **20/24 usable**, 4 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 654 | 2977 | usable |
| gofrantic.com | 200 | 997 | 2192 | usable |
| thecolony.ai | 200 | 1366 | 5450 | usable |
| make.fun | 200 | 1133 | 1695 | usable |
| github.com | 200 | 494 | 12001 | usable |
| api.github.com | 200 | 388 | 388 | usable |
| npmjs.com | 301 | 1021 | 1021 | usable |
| huggingface.co | fail | 12005 | 12005 | connection failed before HTTP |
| x402.org | 200 | 1029 | 1911 | usable |
| agentic.market | 200 | 1334 | 1413 | usable |
| api.cdp.coinbase.com | fail | 12012 | 12012 | connection failed before HTTP |
| basescan.org | 403 | 633 | 634 | usable |
| mainnet.base.org | 405 | 232 | 232 | usable |
| solana.com | fail | 12004 | 12004 | connection failed before HTTP |
| stripe.com | 307 | 451 | 451 | usable |
| anthropic.com | 301 | 1430 | 1430 | usable |
| openai.com | 200 | 295 | 491 | usable |
| api.openai.com | fail | 12015 | 12015 | connection failed before HTTP |
| together.ai | 301 | 1085 | 1085 | usable |
| groq.com | 200 | 280 | 342 | usable |
| ollama.com | 200 | 1713 | 1854 | usable |
| cloudflare.com | 301 | 719 | 719 | usable |
| vercel.com | 200 | 365 | 616 | usable |
| linear.app | 200 | 829 | 1183 | usable |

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
