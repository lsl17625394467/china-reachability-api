# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T13:31:05.154Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1278 | 2156 | usable |
| gofrantic.com | 200 | 1730 | 2109 | usable |
| thecolony.ai | 200 | 1893 | 2402 | usable |
| make.fun | 200 | 1707 | 2006 | usable |
| github.com | 200 | 1646 | 2328 | usable |
| api.github.com | 200 | 1212 | 1213 | usable |
| npmjs.com | 301 | 2187 | 2187 | usable |
| huggingface.co | 200 | 1711 | 2058 | usable |
| x402.org | 200 | 1863 | 2277 | usable |
| agentic.market | 200 | 2260 | 2924 | usable |
| api.cdp.coinbase.com | 404 | 5580 | 5580 | usable |
| basescan.org | 403 | 956 | 963 | usable |
| mainnet.base.org | 405 | 1347 | 1347 | usable |
| solana.com | 429 | 2585 | 2727 | usable |
| stripe.com | 307 | 2055 | 2055 | usable |
| anthropic.com | fail | 926 | 926 | connection failed before HTTP |
| openai.com | fail | 807 | 807 | connection failed before HTTP |
| api.openai.com | fail | 978 | 978 | connection failed before HTTP |
| together.ai | 301 | 1904 | 1904 | usable |
| groq.com | 200 | 1641 | 1810 | usable |
| ollama.com | 200 | 2400 | 2418 | usable |
| cloudflare.com | 301 | 1487 | 1487 | usable |
| vercel.com | 200 | 865 | 2217 | usable |
| linear.app | 200 | 1381 | 3012 | usable |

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
