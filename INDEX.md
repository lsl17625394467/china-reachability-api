# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T14:31:12.258Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2652 | 4360 | usable |
| gofrantic.com | 200 | 1607 | 2474 | usable |
| thecolony.ai | 200 | 4505 | 6400 | usable |
| make.fun | 200 | 2544 | 2763 | usable |
| github.com | 200 | 4701 | 7640 | usable |
| api.github.com | 200 | 1299 | 1300 | usable |
| npmjs.com | 403 | 5106 | 5107 | usable |
| huggingface.co | 200 | 4534 | 5635 | usable |
| x402.org | 200 | 1647 | 2330 | usable |
| agentic.market | 200 | 2546 | 3187 | usable |
| api.cdp.coinbase.com | 404 | 1274 | 1274 | usable |
| basescan.org | 403 | 1258 | 1259 | usable |
| mainnet.base.org | 405 | 2018 | 2018 | usable |
| solana.com | 429 | 1442 | 1564 | usable |
| stripe.com | 307 | 2876 | 2876 | usable |
| anthropic.com | fail | 1056 | 1056 | connection failed before HTTP |
| openai.com | fail | 823 | 823 | connection failed before HTTP |
| api.openai.com | fail | 3681 | 3681 | connection failed before HTTP |
| together.ai | 301 | 1518 | 1518 | usable |
| groq.com | 200 | 1854 | 2030 | usable |
| ollama.com | 200 | 2118 | 2118 | usable |
| cloudflare.com | 301 | 1989 | 1989 | usable |
| vercel.com | 200 | 1560 | 4086 | usable |
| linear.app | 200 | 2679 | 6303 | usable |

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
