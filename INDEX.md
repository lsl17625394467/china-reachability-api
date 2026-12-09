# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-09T05:31:12.184Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2106 | 12014 | usable |
| gofrantic.com | 200 | 1601 | 5471 | usable |
| thecolony.ai | 200 | 4203 | 12009 | usable |
| make.fun | 200 | 1508 | 4741 | usable |
| github.com | 200 | 1864 | 12003 | usable |
| api.github.com | 200 | 795 | 795 | usable |
| npmjs.com | 301 | 1965 | 1965 | usable |
| huggingface.co | 200 | 3391 | 12011 | usable |
| x402.org | 200 | 2874 | 3934 | usable |
| agentic.market | 200 | 1773 | 6935 | usable |
| api.cdp.coinbase.com | 404 | 1333 | 1333 | usable |
| basescan.org | 403 | 1534 | 1692 | usable |
| mainnet.base.org | 405 | 876 | 876 | usable |
| solana.com | 429 | 1164 | 1457 | usable |
| stripe.com | 307 | 1055 | 1055 | usable |
| anthropic.com | 301 | 1379 | 1379 | usable |
| openai.com | 200 | 9093 | 12012 | usable |
| api.openai.com | 421 | 1648 | 1648 | usable |
| together.ai | 301 | 3281 | 3281 | usable |
| groq.com | 200 | 1738 | 6731 | usable |
| ollama.com | 200 | 1177 | 1355 | usable |
| cloudflare.com | 301 | 4367 | 4367 | usable |
| vercel.com | 200 | 2104 | 12004 | usable |
| linear.app | 200 | 2299 | 12002 | usable |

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
