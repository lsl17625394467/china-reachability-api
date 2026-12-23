# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T15:20:31.819Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 509 | 2659 | usable |
| gofrantic.com | 200 | 1148 | 3246 | usable |
| thecolony.ai | 200 | 1569 | 2432 | usable |
| make.fun | 200 | 764 | 1760 | usable |
| github.com | 200 | 411 | 12001 | usable |
| api.github.com | 200 | 353 | 353 | usable |
| npmjs.com | 301 | 784 | 784 | usable |
| huggingface.co | 200 | 2750 | 4556 | usable |
| x402.org | 200 | 1137 | 1839 | usable |
| agentic.market | 200 | 1461 | 1811 | usable |
| api.cdp.coinbase.com | 404 | 4171 | 4171 | usable |
| basescan.org | 403 | 727 | 727 | usable |
| mainnet.base.org | 405 | 253 | 253 | usable |
| solana.com | 429 | 2340 | 3650 | usable |
| stripe.com | 307 | 6297 | 6297 | usable |
| anthropic.com | 301 | 1344 | 1344 | usable |
| openai.com | 200 | 534 | 884 | usable |
| api.openai.com | 421 | 3110 | 3110 | usable |
| together.ai | 301 | 932 | 932 | usable |
| groq.com | 200 | 1645 | 7360 | usable |
| ollama.com | 200 | 1294 | 1294 | usable |
| cloudflare.com | 301 | 704 | 704 | usable |
| vercel.com | 200 | 1238 | 12002 | usable |
| linear.app | 200 | 978 | 1355 | usable |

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
