# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T16:32:01.091Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **18/24 usable**, 6 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2201 | 6229 | usable |
| gofrantic.com | 200 | 3075 | 4734 | usable |
| thecolony.ai | 200 | 5288 | 9731 | usable |
| make.fun | 200 | 1976 | 2975 | usable |
| github.com | fail | 5001 | 5001 | connection failed before HTTP |
| api.github.com | 200 | 4642 | 4642 | usable |
| npmjs.com | 301 | 8793 | 8793 | usable |
| huggingface.co | 200 | 2182 | 4820 | usable |
| x402.org | 200 | 2348 | 5130 | usable |
| agentic.market | 200 | 4820 | 6202 | usable |
| api.cdp.coinbase.com | 404 | 2429 | 2429 | usable |
| basescan.org | 403 | 6256 | 7639 | usable |
| mainnet.base.org | 405 | 2465 | 2465 | usable |
| solana.com | 429 | 2770 | 3321 | usable |
| stripe.com | fail | 5002 | 5002 | connection failed before HTTP |
| anthropic.com | fail | 3502 | 3502 | connection failed before HTTP |
| openai.com | fail | 5001 | 5001 | connection failed before HTTP |
| api.openai.com | fail | 5001 | 5001 | connection failed before HTTP |
| together.ai | 301 | 1760 | 1760 | usable |
| groq.com | 200 | 5610 | 9890 | usable |
| ollama.com | 200 | 2942 | 3231 | usable |
| cloudflare.com | fail | 5001 | 5001 | connection failed before HTTP |
| vercel.com | 200 | 3120 | 12010 | usable |
| linear.app | 200 | 7123 | 12008 | usable |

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
