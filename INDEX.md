# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-27T12:20:35.440Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 531 | 2653 | usable |
| gofrantic.com | 200 | 905 | 2051 | usable |
| thecolony.ai | 200 | 2106 | 3153 | usable |
| make.fun | 200 | 742 | 1524 | usable |
| github.com | 200 | 821 | 12010 | usable |
| api.github.com | 200 | 346 | 346 | usable |
| npmjs.com | 301 | 493 | 493 | usable |
| huggingface.co | 200 | 2066 | 2695 | usable |
| x402.org | 200 | 681 | 1007 | usable |
| agentic.market | 200 | 3053 | 3191 | usable |
| api.cdp.coinbase.com | 404 | 6383 | 6384 | usable |
| basescan.org | 403 | 661 | 1865 | usable |
| mainnet.base.org | 405 | 239 | 239 | usable |
| solana.com | 429 | 2736 | 3294 | usable |
| stripe.com | 307 | 439 | 439 | usable |
| anthropic.com | 301 | 484 | 1469 | usable |
| openai.com | 200 | 281 | 494 | usable |
| api.openai.com | 421 | 2525 | 2525 | usable |
| together.ai | 301 | 1614 | 2215 | usable |
| groq.com | 200 | 272 | 337 | usable |
| ollama.com | 200 | 3955 | 4607 | usable |
| cloudflare.com | 301 | 491 | 491 | usable |
| vercel.com | 200 | 172 | 353 | usable |
| linear.app | 200 | 979 | 1252 | usable |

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
