# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T06:31:08.053Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1791 | 2574 | usable |
| gofrantic.com | 200 | 1697 | 2387 | usable |
| thecolony.ai | 200 | 1101 | 1808 | usable |
| make.fun | 200 | 948 | 1212 | usable |
| github.com | 200 | 1949 | 3348 | usable |
| api.github.com | 200 | 1194 | 1194 | usable |
| npmjs.com | 301 | 1151 | 1151 | usable |
| huggingface.co | 200 | 1668 | 2039 | usable |
| x402.org | 200 | 1201 | 1541 | usable |
| agentic.market | 200 | 2995 | 3761 | usable |
| api.cdp.coinbase.com | 404 | 1370 | 1370 | usable |
| basescan.org | 403 | 857 | 862 | usable |
| mainnet.base.org | 405 | 1118 | 1118 | usable |
| solana.com | 429 | 688 | 777 | usable |
| stripe.com | 307 | 1335 | 1335 | usable |
| anthropic.com | fail | 1538 | 1538 | connection failed before HTTP |
| openai.com | fail | 638 | 638 | connection failed before HTTP |
| api.openai.com | fail | 1525 | 1525 | connection failed before HTTP |
| together.ai | 301 | 1217 | 1217 | usable |
| groq.com | 200 | 1587 | 1705 | usable |
| ollama.com | 200 | 2374 | 2706 | usable |
| cloudflare.com | 301 | 1790 | 1790 | usable |
| vercel.com | 200 | 1145 | 2287 | usable |
| linear.app | 200 | 3630 | 5268 | usable |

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
