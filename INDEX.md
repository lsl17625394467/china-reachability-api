# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T05:33:03.251Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 711 | 2604 | usable |
| gofrantic.com | 200 | 1143 | 2884 | usable |
| thecolony.ai | 200 | 2408 | 5206 | usable |
| make.fun | 200 | 1299 | 2691 | usable |
| github.com | 200 | 1175 | 2638 | usable |
| api.github.com | 200 | 1390 | 1390 | usable |
| npmjs.com | 301 | 476 | 476 | usable |
| huggingface.co | 200 | 790 | 1952 | usable |
| x402.org | 200 | 796 | 2503 | usable |
| agentic.market | 200 | 1301 | 1628 | usable |
| api.cdp.coinbase.com | 404 | 1854 | 1854 | usable |
| basescan.org | 403 | 966 | 967 | usable |
| mainnet.base.org | 405 | 248 | 248 | usable |
| solana.com | 429 | 1436 | 1611 | usable |
| stripe.com | 307 | 436 | 436 | usable |
| anthropic.com | 301 | 1081 | 1081 | usable |
| openai.com | 200 | 284 | 522 | usable |
| api.openai.com | 421 | 1007 | 1007 | usable |
| together.ai | 200 | 4589 | 10095 | usable |
| groq.com | 200 | 266 | 330 | usable |
| ollama.com | 200 | 916 | 1472 | usable |
| cloudflare.com | 301 | 696 | 696 | usable |
| vercel.com | 200 | 462 | 717 | usable |
| linear.app | 200 | 799 | 1092 | usable |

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
