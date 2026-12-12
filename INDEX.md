# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-12T17:46:53.295Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 533 | 3346 | usable |
| gofrantic.com | 200 | 734 | 1974 | usable |
| thecolony.ai | 200 | 804 | 1645 | usable |
| make.fun | 200 | 1087 | 1260 | usable |
| github.com | 200 | 490 | 12008 | usable |
| api.github.com | 200 | 402 | 402 | usable |
| npmjs.com | 301 | 1546 | 1546 | usable |
| huggingface.co | 200 | 2245 | 2470 | usable |
| x402.org | 200 | 784 | 2052 | usable |
| agentic.market | 200 | 1529 | 1785 | usable |
| api.cdp.coinbase.com | 404 | 884 | 884 | usable |
| basescan.org | 403 | 1027 | 1028 | usable |
| mainnet.base.org | 405 | 227 | 227 | usable |
| solana.com | 429 | 812 | 812 | usable |
| stripe.com | 307 | 441 | 441 | usable |
| anthropic.com | 301 | 475 | 655 | usable |
| openai.com | 200 | 392 | 711 | usable |
| api.openai.com | 421 | 898 | 898 | usable |
| together.ai | 301 | 728 | 728 | usable |
| groq.com | 200 | 283 | 347 | usable |
| ollama.com | 200 | 701 | 710 | usable |
| cloudflare.com | 301 | 467 | 467 | usable |
| vercel.com | 200 | 273 | 524 | usable |
| linear.app | 200 | 862 | 1155 | usable |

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
