# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T01:31:18.612Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1304 | 1661 | usable |
| gofrantic.com | 200 | 1368 | 1697 | usable |
| thecolony.ai | 200 | 1554 | 1814 | usable |
| make.fun | 200 | 3439 | 3594 | usable |
| github.com | 200 | 1396 | 1959 | usable |
| api.github.com | 200 | 722 | 722 | usable |
| npmjs.com | 301 | 1212 | 1212 | usable |
| huggingface.co | 200 | 959 | 1636 | usable |
| x402.org | 200 | 929 | 1068 | usable |
| agentic.market | 200 | 2160 | 2384 | usable |
| api.cdp.coinbase.com | 404 | 1097 | 1097 | usable |
| basescan.org | 403 | 2511 | 2518 | usable |
| mainnet.base.org | 405 | 882 | 882 | usable |
| solana.com | 429 | 1204 | 1699 | usable |
| stripe.com | 307 | 1054 | 1055 | usable |
| anthropic.com | fail | 604 | 604 | connection failed before HTTP |
| openai.com | fail | 2352 | 2352 | connection failed before HTTP |
| api.openai.com | fail | 621 | 621 | connection failed before HTTP |
| together.ai | 200 | 2414 | 2792 | usable |
| groq.com | 200 | 651 | 716 | usable |
| ollama.com | 200 | 1326 | 1342 | usable |
| cloudflare.com | 200 | 1691 | 2259 | usable |
| vercel.com | 200 | 722 | 1027 | usable |
| linear.app | 200 | 1421 | 1962 | usable |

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
