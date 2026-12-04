# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T15:31:06.809Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2792 | 3576 | usable |
| gofrantic.com | 200 | 1538 | 2540 | usable |
| thecolony.ai | 200 | 1214 | 1711 | usable |
| make.fun | 200 | 1333 | 1680 | usable |
| github.com | 200 | 1074 | 2392 | usable |
| api.github.com | 200 | 2036 | 2036 | usable |
| npmjs.com | 301 | 920 | 920 | usable |
| huggingface.co | 200 | 3212 | 3829 | usable |
| x402.org | 200 | 2657 | 2981 | usable |
| agentic.market | 200 | 2069 | 2305 | usable |
| api.cdp.coinbase.com | 404 | 1616 | 1616 | usable |
| basescan.org | 403 | 1083 | 1085 | usable |
| mainnet.base.org | 405 | 975 | 975 | usable |
| solana.com | 429 | 1178 | 1184 | usable |
| stripe.com | 307 | 2300 | 2300 | usable |
| anthropic.com | fail | 1192 | 1192 | connection failed before HTTP |
| openai.com | fail | 2108 | 2108 | connection failed before HTTP |
| api.openai.com | fail | 1081 | 1081 | connection failed before HTTP |
| together.ai | 301 | 1564 | 1564 | usable |
| groq.com | 200 | 3393 | 3656 | usable |
| ollama.com | 200 | 1671 | 1752 | usable |
| cloudflare.com | 301 | 2958 | 2958 | usable |
| vercel.com | 200 | 2959 | 4614 | usable |
| linear.app | 200 | 2705 | 4239 | usable |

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
