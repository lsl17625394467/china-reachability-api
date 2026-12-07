# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T07:31:07.766Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1224 | 12001 | usable |
| gofrantic.com | 200 | 1187 | 6577 | usable |
| thecolony.ai | 200 | 1383 | 11823 | usable |
| make.fun | 200 | 2834 | 4772 | usable |
| github.com | 200 | 1550 | 12014 | usable |
| api.github.com | 200 | 1743 | 1744 | usable |
| npmjs.com | 301 | 946 | 946 | usable |
| huggingface.co | 200 | 1977 | 8521 | usable |
| x402.org | 200 | 1209 | 5752 | usable |
| agentic.market | 200 | 3115 | 6963 | usable |
| api.cdp.coinbase.com | 404 | 3251 | 3251 | usable |
| basescan.org | 403 | 898 | 898 | usable |
| mainnet.base.org | 405 | 864 | 864 | usable |
| solana.com | 429 | 1039 | 1067 | usable |
| stripe.com | 307 | 1003 | 1003 | usable |
| anthropic.com | fail | 523 | 523 | connection failed before HTTP |
| openai.com | fail | 5001 | 5001 | connection failed before HTTP |
| api.openai.com | fail | 5001 | 5001 | connection failed before HTTP |
| together.ai | 301 | 2678 | 2678 | usable |
| groq.com | 200 | 3090 | 5823 | usable |
| ollama.com | 200 | 6204 | 6716 | usable |
| cloudflare.com | 301 | 1711 | 1711 | usable |
| vercel.com | 200 | 3109 | 12005 | usable |
| linear.app | 200 | 2743 | 12001 | usable |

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
