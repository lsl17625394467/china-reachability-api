# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T02:31:03.977Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1793 | 3080 | usable |
| gofrantic.com | 200 | 1399 | 2108 | usable |
| thecolony.ai | 200 | 1741 | 2955 | usable |
| make.fun | 200 | 3230 | 3538 | usable |
| github.com | 200 | 2443 | 4109 | usable |
| api.github.com | 200 | 1404 | 1404 | usable |
| npmjs.com | 301 | 931 | 931 | usable |
| huggingface.co | 200 | 1375 | 2281 | usable |
| x402.org | 200 | 2376 | 2739 | usable |
| agentic.market | 200 | 2019 | 2656 | usable |
| api.cdp.coinbase.com | 404 | 1157 | 1157 | usable |
| basescan.org | 403 | 1229 | 1255 | usable |
| mainnet.base.org | 405 | 941 | 941 | usable |
| solana.com | 429 | 1320 | 1518 | usable |
| stripe.com | 307 | 1519 | 1519 | usable |
| anthropic.com | fail | 1037 | 1037 | connection failed before HTTP |
| openai.com | fail | 760 | 760 | connection failed before HTTP |
| api.openai.com | fail | 797 | 797 | connection failed before HTTP |
| together.ai | 301 | 1311 | 1311 | usable |
| groq.com | 200 | 1122 | 1402 | usable |
| ollama.com | 200 | 1263 | 1275 | usable |
| cloudflare.com | 301 | 2191 | 2191 | usable |
| vercel.com | 200 | 1071 | 2553 | usable |
| linear.app | 200 | 1757 | 5718 | usable |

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
