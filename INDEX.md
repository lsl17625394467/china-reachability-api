# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T08:31:07.240Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1106 | 2549 | usable |
| gofrantic.com | 200 | 1680 | 2760 | usable |
| thecolony.ai | 200 | 1667 | 2755 | usable |
| make.fun | 200 | 1471 | 1763 | usable |
| github.com | 200 | 1197 | 4590 | usable |
| api.github.com | 200 | 1092 | 1092 | usable |
| npmjs.com | 301 | 2395 | 2395 | usable |
| huggingface.co | 200 | 2058 | 2636 | usable |
| x402.org | 200 | 1476 | 2042 | usable |
| agentic.market | 200 | 2251 | 2873 | usable |
| api.cdp.coinbase.com | 404 | 1471 | 1471 | usable |
| basescan.org | 403 | 3233 | 3234 | usable |
| mainnet.base.org | 405 | 977 | 977 | usable |
| solana.com | 429 | 1763 | 1763 | usable |
| stripe.com | 307 | 1665 | 1665 | usable |
| anthropic.com | fail | 785 | 785 | connection failed before HTTP |
| openai.com | fail | 778 | 778 | connection failed before HTTP |
| api.openai.com | fail | 1676 | 1676 | connection failed before HTTP |
| together.ai | 301 | 1841 | 1841 | usable |
| groq.com | 200 | 1854 | 2695 | usable |
| ollama.com | 200 | 1912 | 2094 | usable |
| cloudflare.com | 301 | 1778 | 1778 | usable |
| vercel.com | 200 | 1077 | 5495 | usable |
| linear.app | 200 | 2615 | 5239 | usable |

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
