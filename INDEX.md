# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T14:20:37.654Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1744 | 4736 | usable |
| gofrantic.com | 200 | 1175 | 2496 | usable |
| thecolony.ai | 200 | 1367 | 2578 | usable |
| make.fun | 200 | 1355 | 2051 | usable |
| github.com | 200 | 4028 | 7307 | usable |
| api.github.com | 200 | 301 | 301 | usable |
| npmjs.com | 301 | 508 | 508 | usable |
| huggingface.co | 200 | 2551 | 4602 | usable |
| x402.org | 200 | 624 | 1145 | usable |
| agentic.market | 200 | 1996 | 2092 | usable |
| api.cdp.coinbase.com | 404 | 2792 | 2792 | usable |
| basescan.org | 403 | 615 | 616 | usable |
| mainnet.base.org | 405 | 233 | 233 | usable |
| solana.com | 429 | 3260 | 3260 | usable |
| stripe.com | 307 | 2914 | 2914 | usable |
| anthropic.com | 301 | 1187 | 1187 | usable |
| openai.com | 200 | 277 | 515 | usable |
| api.openai.com | 421 | 3350 | 3350 | usable |
| together.ai | 301 | 612 | 1211 | usable |
| groq.com | 200 | 1705 | 2673 | usable |
| ollama.com | 200 | 1871 | 12016 | usable |
| cloudflare.com | 301 | 1423 | 1423 | usable |
| vercel.com | 200 | 1338 | 12012 | usable |
| linear.app | 200 | 642 | 947 | usable |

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
