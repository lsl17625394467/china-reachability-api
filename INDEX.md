# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T21:31:03.840Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 958 | 1768 | usable |
| gofrantic.com | 200 | 1311 | 1842 | usable |
| thecolony.ai | 200 | 1189 | 1802 | usable |
| make.fun | 200 | 1134 | 1490 | usable |
| github.com | 200 | 1398 | 2198 | usable |
| api.github.com | 200 | 1061 | 1061 | usable |
| npmjs.com | 301 | 928 | 928 | usable |
| huggingface.co | 200 | 1010 | 1519 | usable |
| x402.org | 200 | 1026 | 1432 | usable |
| agentic.market | 200 | 1919 | 2364 | usable |
| api.cdp.coinbase.com | 404 | 1911 | 1911 | usable |
| basescan.org | 403 | 1017 | 1018 | usable |
| mainnet.base.org | 405 | 917 | 917 | usable |
| solana.com | 429 | 1241 | 1439 | usable |
| stripe.com | 307 | 1241 | 1241 | usable |
| anthropic.com | fail | 738 | 738 | connection failed before HTTP |
| openai.com | fail | 735 | 735 | connection failed before HTTP |
| api.openai.com | fail | 753 | 753 | connection failed before HTTP |
| together.ai | 301 | 1228 | 1228 | usable |
| groq.com | 200 | 1206 | 1538 | usable |
| ollama.com | 200 | 1810 | 1857 | usable |
| cloudflare.com | 301 | 1201 | 1201 | usable |
| vercel.com | 200 | 1007 | 1888 | usable |
| linear.app | 200 | 1319 | 2356 | usable |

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
