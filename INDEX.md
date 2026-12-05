# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T00:31:06.437Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1060 | 1774 | usable |
| gofrantic.com | 200 | 1149 | 1506 | usable |
| thecolony.ai | 200 | 856 | 1084 | usable |
| make.fun | 200 | 892 | 1080 | usable |
| github.com | 200 | 745 | 1079 | usable |
| api.github.com | 200 | 968 | 968 | usable |
| npmjs.com | 301 | 1389 | 1389 | usable |
| huggingface.co | 200 | 918 | 1110 | usable |
| x402.org | 200 | 1176 | 1518 | usable |
| agentic.market | 200 | 2264 | 2511 | usable |
| api.cdp.coinbase.com | 404 | 1477 | 1477 | usable |
| basescan.org | 403 | 1548 | 1554 | usable |
| mainnet.base.org | 405 | 711 | 711 | usable |
| solana.com | 429 | 1138 | 1202 | usable |
| stripe.com | 307 | 1101 | 1101 | usable |
| anthropic.com | fail | 990 | 990 | connection failed before HTTP |
| openai.com | fail | 400 | 400 | connection failed before HTTP |
| api.openai.com | fail | 1368 | 1368 | connection failed before HTTP |
| together.ai | 301 | 983 | 983 | usable |
| groq.com | 200 | 1856 | 1968 | usable |
| ollama.com | 200 | 1296 | 1312 | usable |
| cloudflare.com | 301 | 1124 | 1124 | usable |
| vercel.com | 200 | 1257 | 2077 | usable |
| linear.app | 200 | 2798 | 3621 | usable |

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
