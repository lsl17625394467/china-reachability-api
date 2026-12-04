# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T06:31:04.444Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1787 | 4162 | usable |
| gofrantic.com | 200 | 1392 | 2151 | usable |
| thecolony.ai | 200 | 2222 | 3330 | usable |
| make.fun | 200 | 2220 | 2873 | usable |
| github.com | 200 | 2399 | 4813 | usable |
| api.github.com | 200 | 2050 | 2050 | usable |
| npmjs.com | 301 | 1174 | 1174 | usable |
| huggingface.co | 200 | 1425 | 2241 | usable |
| x402.org | 200 | 1611 | 2281 | usable |
| agentic.market | 200 | 3082 | 5061 | usable |
| api.cdp.coinbase.com | 404 | 1186 | 1186 | usable |
| basescan.org | 403 | 968 | 1595 | usable |
| mainnet.base.org | 405 | 991 | 991 | usable |
| solana.com | 429 | 1010 | 1323 | usable |
| stripe.com | 307 | 2608 | 2608 | usable |
| anthropic.com | fail | 778 | 778 | connection failed before HTTP |
| openai.com | fail | 1210 | 1210 | connection failed before HTTP |
| api.openai.com | fail | 757 | 757 | connection failed before HTTP |
| together.ai | 301 | 2479 | 2479 | usable |
| groq.com | 200 | 1426 | 1978 | usable |
| ollama.com | 200 | 1969 | 2051 | usable |
| cloudflare.com | 301 | 1972 | 1972 | usable |
| vercel.com | 200 | 1495 | 3896 | usable |
| linear.app | 200 | 2728 | 8871 | usable |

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
