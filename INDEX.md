# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-19T01:32:48.786Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 516 | 1096 | usable |
| gofrantic.com | 200 | 887 | 1274 | usable |
| thecolony.ai | 200 | 644 | 1050 | usable |
| make.fun | 200 | 686 | 854 | usable |
| github.com | 200 | 247 | 666 | usable |
| api.github.com | 200 | 305 | 305 | usable |
| npmjs.com | 301 | 499 | 499 | usable |
| huggingface.co | 200 | 591 | 1148 | usable |
| x402.org | 200 | 605 | 765 | usable |
| agentic.market | 200 | 1253 | 1572 | usable |
| api.cdp.coinbase.com | 404 | 958 | 958 | usable |
| basescan.org | 403 | 790 | 790 | usable |
| mainnet.base.org | 405 | 244 | 244 | usable |
| solana.com | 429 | 1863 | 1980 | usable |
| stripe.com | 307 | 446 | 446 | usable |
| anthropic.com | 301 | 468 | 468 | usable |
| openai.com | 200 | 286 | 530 | usable |
| api.openai.com | 421 | 784 | 784 | usable |
| together.ai | 301 | 624 | 624 | usable |
| groq.com | 200 | 272 | 335 | usable |
| ollama.com | 200 | 741 | 995 | usable |
| cloudflare.com | 301 | 469 | 470 | usable |
| vercel.com | 200 | 257 | 514 | usable |
| linear.app | 200 | 842 | 1136 | usable |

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
