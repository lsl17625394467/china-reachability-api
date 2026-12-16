# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T01:33:03.233Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 574 | 1211 | usable |
| gofrantic.com | 200 | 686 | 918 | usable |
| thecolony.ai | 200 | 634 | 1270 | usable |
| make.fun | 200 | 811 | 1253 | usable |
| github.com | 200 | 226 | 537 | usable |
| api.github.com | 200 | 312 | 312 | usable |
| npmjs.com | 301 | 510 | 511 | usable |
| huggingface.co | 200 | 2738 | 4195 | usable |
| x402.org | 200 | 765 | 1079 | usable |
| agentic.market | 200 | 1792 | 1881 | usable |
| api.cdp.coinbase.com | 404 | 3956 | 3956 | usable |
| basescan.org | 403 | 620 | 620 | usable |
| mainnet.base.org | 405 | 242 | 242 | usable |
| solana.com | 429 | 4591 | 4600 | usable |
| stripe.com | 307 | 440 | 440 | usable |
| anthropic.com | 301 | 470 | 470 | usable |
| openai.com | 200 | 290 | 509 | usable |
| api.openai.com | 421 | 2177 | 2177 | usable |
| together.ai | 200 | 4566 | 7275 | usable |
| groq.com | 200 | 264 | 327 | usable |
| ollama.com | 200 | 573 | 613 | usable |
| cloudflare.com | 301 | 665 | 665 | usable |
| vercel.com | 200 | 271 | 525 | usable |
| linear.app | 200 | 899 | 1183 | usable |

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
