# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T15:31:04.629Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 3279 | 7089 | usable |
| gofrantic.com | 200 | 2183 | 3163 | usable |
| thecolony.ai | 200 | 3527 | 6161 | usable |
| make.fun | 200 | 2836 | 3192 | usable |
| github.com | 200 | 1719 | 4033 | usable |
| api.github.com | 200 | 1122 | 1122 | usable |
| npmjs.com | 301 | 1777 | 1777 | usable |
| huggingface.co | 200 | 1865 | 2648 | usable |
| x402.org | 200 | 2924 | 3926 | usable |
| agentic.market | 200 | 2794 | 3704 | usable |
| api.cdp.coinbase.com | 404 | 2202 | 2202 | usable |
| basescan.org | 403 | 1881 | 2052 | usable |
| mainnet.base.org | 405 | 5520 | 5520 | usable |
| solana.com | 429 | 2293 | 2295 | usable |
| stripe.com | 307 | 1743 | 1743 | usable |
| anthropic.com | fail | 778 | 778 | connection failed before HTTP |
| openai.com | fail | 2380 | 2380 | connection failed before HTTP |
| api.openai.com | fail | 783 | 783 | connection failed before HTTP |
| together.ai | 301 | 1518 | 1518 | usable |
| groq.com | 200 | 3831 | 4587 | usable |
| ollama.com | 200 | 2771 | 2960 | usable |
| cloudflare.com | 301 | 1261 | 1261 | usable |
| vercel.com | 200 | 1921 | 5788 | usable |
| linear.app | 200 | 3428 | 8152 | usable |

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
