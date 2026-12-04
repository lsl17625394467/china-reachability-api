# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T20:31:06.723Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 719 | 991 | usable |
| gofrantic.com | 200 | 1049 | 1642 | usable |
| thecolony.ai | 200 | 1222 | 1667 | usable |
| make.fun | 200 | 1298 | 1463 | usable |
| github.com | 200 | 1182 | 1930 | usable |
| api.github.com | 200 | 1075 | 1075 | usable |
| npmjs.com | 301 | 1168 | 1168 | usable |
| huggingface.co | 200 | 1130 | 1297 | usable |
| x402.org | 200 | 786 | 920 | usable |
| agentic.market | 200 | 1935 | 2314 | usable |
| api.cdp.coinbase.com | 404 | 1373 | 1373 | usable |
| basescan.org | 403 | 1402 | 1408 | usable |
| mainnet.base.org | 405 | 744 | 744 | usable |
| solana.com | 429 | 811 | 861 | usable |
| stripe.com | 307 | 1692 | 1692 | usable |
| anthropic.com | fail | 851 | 851 | connection failed before HTTP |
| openai.com | fail | 566 | 566 | connection failed before HTTP |
| api.openai.com | fail | 805 | 805 | connection failed before HTTP |
| together.ai | 301 | 1105 | 1105 | usable |
| groq.com | 200 | 1094 | 1199 | usable |
| ollama.com | 200 | 1515 | 1589 | usable |
| cloudflare.com | 301 | 690 | 690 | usable |
| vercel.com | 200 | 1620 | 2501 | usable |
| linear.app | 200 | 2529 | 3208 | usable |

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
