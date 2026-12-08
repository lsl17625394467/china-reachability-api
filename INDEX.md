# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T01:31:10.726Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 4149 | 12013 | usable |
| gofrantic.com | 200 | 4667 | 10633 | usable |
| thecolony.ai | 200 | 5639 | 12008 | usable |
| make.fun | 200 | 5752 | 10097 | usable |
| github.com | 200 | 5053 | 12003 | usable |
| api.github.com | 200 | 4379 | 4379 | usable |
| npmjs.com | 301 | 849 | 849 | usable |
| huggingface.co | 200 | 2043 | 5354 | usable |
| x402.org | 200 | 1260 | 3233 | usable |
| agentic.market | 200 | 1917 | 4284 | usable |
| api.cdp.coinbase.com | 404 | 1613 | 1613 | usable |
| basescan.org | 403 | 1414 | 1414 | usable |
| mainnet.base.org | 405 | 792 | 792 | usable |
| solana.com | 429 | 1694 | 2242 | usable |
| stripe.com | 307 | 1129 | 1129 | usable |
| anthropic.com | fail | 496 | 496 | connection failed before HTTP |
| openai.com | fail | 491 | 491 | connection failed before HTTP |
| api.openai.com | fail | 490 | 490 | connection failed before HTTP |
| together.ai | 301 | 1160 | 1160 | usable |
| groq.com | 200 | 1400 | 3301 | usable |
| ollama.com | 200 | 2369 | 2784 | usable |
| cloudflare.com | 301 | 885 | 885 | usable |
| vercel.com | 200 | 1493 | 12004 | usable |
| linear.app | 200 | 1543 | 12001 | usable |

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
