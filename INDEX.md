# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T17:31:05.908Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1151 | 1930 | usable |
| gofrantic.com | 200 | 810 | 1070 | usable |
| thecolony.ai | 200 | 2338 | 2876 | usable |
| make.fun | 200 | 1316 | 1908 | usable |
| github.com | 200 | 622 | 1268 | usable |
| api.github.com | 403 | 917 | 917 | usable |
| npmjs.com | 301 | 1842 | 1842 | usable |
| huggingface.co | 200 | 1274 | 1559 | usable |
| x402.org | 200 | 967 | 1185 | usable |
| agentic.market | 200 | 2190 | 2354 | usable |
| api.cdp.coinbase.com | 404 | 834 | 834 | usable |
| basescan.org | 403 | 1056 | 1063 | usable |
| mainnet.base.org | 405 | 1150 | 1150 | usable |
| solana.com | 429 | 1220 | 1329 | usable |
| stripe.com | 307 | 1163 | 1163 | usable |
| anthropic.com | fail | 1003 | 1003 | connection failed before HTTP |
| openai.com | fail | 559 | 559 | connection failed before HTTP |
| api.openai.com | fail | 818 | 818 | connection failed before HTTP |
| together.ai | 301 | 1475 | 1475 | usable |
| groq.com | 200 | 2423 | 2701 | usable |
| ollama.com | 200 | 2171 | 2189 | usable |
| cloudflare.com | 301 | 727 | 727 | usable |
| vercel.com | 200 | 1474 | 2203 | usable |
| linear.app | 200 | 1400 | 2039 | usable |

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
