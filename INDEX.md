# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T22:31:06.030Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1455 | 1847 | usable |
| gofrantic.com | 200 | 1216 | 1594 | usable |
| thecolony.ai | 200 | 729 | 946 | usable |
| make.fun | 200 | 899 | 1020 | usable |
| github.com | 200 | 1166 | 1566 | usable |
| api.github.com | 200 | 1154 | 1154 | usable |
| npmjs.com | 301 | 1176 | 1176 | usable |
| huggingface.co | 200 | 1103 | 1310 | usable |
| x402.org | 200 | 1348 | 1522 | usable |
| agentic.market | 200 | 1567 | 1727 | usable |
| api.cdp.coinbase.com | 404 | 823 | 823 | usable |
| basescan.org | 403 | 1074 | 1081 | usable |
| mainnet.base.org | 405 | 1422 | 1422 | usable |
| solana.com | 429 | 1659 | 1716 | usable |
| stripe.com | 307 | 1003 | 1003 | usable |
| anthropic.com | fail | 535 | 535 | connection failed before HTTP |
| openai.com | fail | 875 | 875 | connection failed before HTTP |
| api.openai.com | fail | 886 | 886 | connection failed before HTTP |
| together.ai | 301 | 1664 | 1665 | usable |
| groq.com | 200 | 1662 | 1800 | usable |
| ollama.com | 200 | 959 | 978 | usable |
| cloudflare.com | 301 | 1697 | 1697 | usable |
| vercel.com | 200 | 750 | 1082 | usable |
| linear.app | 200 | 2793 | 3345 | usable |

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
