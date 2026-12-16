# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T03:33:10.968Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 906 | 2495 | usable |
| gofrantic.com | 200 | 668 | 1284 | usable |
| thecolony.ai | 200 | 907 | 2043 | usable |
| make.fun | 200 | 951 | 1379 | usable |
| github.com | 200 | 463 | 7500 | usable |
| api.github.com | 200 | 561 | 562 | usable |
| npmjs.com | 301 | 559 | 559 | usable |
| huggingface.co | 200 | 2835 | 4751 | usable |
| x402.org | 200 | 906 | 1244 | usable |
| agentic.market | 200 | 1749 | 1840 | usable |
| api.cdp.coinbase.com | 404 | 4059 | 4060 | usable |
| basescan.org | 403 | 659 | 659 | usable |
| mainnet.base.org | 405 | 238 | 238 | usable |
| solana.com | 429 | 5536 | 6199 | usable |
| stripe.com | 307 | 1337 | 1337 | usable |
| anthropic.com | 301 | 539 | 540 | usable |
| openai.com | 200 | 538 | 768 | usable |
| api.openai.com | 421 | 3010 | 3010 | usable |
| together.ai | 200 | 5020 | 11826 | usable |
| groq.com | 200 | 1524 | 3135 | usable |
| ollama.com | 200 | 711 | 902 | usable |
| cloudflare.com | 301 | 471 | 471 | usable |
| vercel.com | 200 | 895 | 12007 | usable |
| linear.app | 200 | 639 | 884 | usable |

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
