# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T23:20:25.958Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 526 | 1057 | usable |
| gofrantic.com | 200 | 762 | 1062 | usable |
| thecolony.ai | 200 | 639 | 1040 | usable |
| make.fun | 200 | 735 | 933 | usable |
| github.com | 200 | 230 | 541 | usable |
| api.github.com | 200 | 342 | 342 | usable |
| npmjs.com | 301 | 442 | 442 | usable |
| huggingface.co | 200 | 2453 | 2964 | usable |
| x402.org | 200 | 506 | 674 | usable |
| agentic.market | 200 | 1297 | 1627 | usable |
| api.cdp.coinbase.com | 404 | 2021 | 2021 | usable |
| basescan.org | 403 | 535 | 535 | usable |
| mainnet.base.org | 405 | 234 | 234 | usable |
| solana.com | 429 | 2123 | 2327 | usable |
| stripe.com | 307 | 439 | 439 | usable |
| anthropic.com | 301 | 453 | 453 | usable |
| openai.com | 200 | 423 | 633 | usable |
| api.openai.com | 421 | 2255 | 2255 | usable |
| together.ai | 301 | 617 | 617 | usable |
| groq.com | 200 | 284 | 348 | usable |
| ollama.com | 200 | 700 | 937 | usable |
| cloudflare.com | 301 | 477 | 477 | usable |
| vercel.com | 200 | 194 | 371 | usable |
| linear.app | 200 | 666 | 964 | usable |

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
