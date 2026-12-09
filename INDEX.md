# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-09T02:31:26.647Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1767 | 12014 | usable |
| gofrantic.com | 200 | 4488 | 12009 | usable |
| thecolony.ai | 200 | 6898 | 12005 | usable |
| make.fun | 200 | 3619 | 12002 | usable |
| github.com | fail | 10770 | 10770 | connection failed before HTTP |
| api.github.com | 200 | 7815 | 7815 | usable |
| npmjs.com | 301 | 4476 | 4476 | usable |
| huggingface.co | 200 | 5011 | 12002 | usable |
| x402.org | 200 | 2396 | 10904 | usable |
| agentic.market | 200 | 1844 | 5728 | usable |
| api.cdp.coinbase.com | 404 | 1438 | 1438 | usable |
| basescan.org | 403 | 2325 | 2325 | usable |
| mainnet.base.org | 405 | 6567 | 6567 | usable |
| solana.com | 429 | 2808 | 2983 | usable |
| stripe.com | 307 | 4377 | 4377 | usable |
| anthropic.com | 301 | 3504 | 3504 | usable |
| openai.com | 200 | 1623 | 10962 | usable |
| api.openai.com | 421 | 2734 | 2734 | usable |
| together.ai | 301 | 1967 | 1967 | usable |
| groq.com | 200 | 1878 | 2331 | usable |
| ollama.com | 200 | 1113 | 1263 | usable |
| cloudflare.com | 301 | 858 | 858 | usable |
| vercel.com | 200 | 2152 | 10710 | usable |
| linear.app | 200 | 1442 | 12013 | usable |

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
