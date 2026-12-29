# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-29T17:41:09.182Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 598 | 3105 | usable |
| gofrantic.com | 200 | 823 | 1326 | usable |
| thecolony.ai | 200 | 850 | 2037 | usable |
| make.fun | 200 | 1025 | 1650 | usable |
| github.com | 200 | 438 | 12001 | usable |
| api.github.com | 200 | 468 | 468 | usable |
| npmjs.com | 301 | 483 | 483 | usable |
| huggingface.co | 200 | 2921 | 4975 | usable |
| x402.org | 200 | 566 | 1176 | usable |
| agentic.market | 200 | 1562 | 1869 | usable |
| api.cdp.coinbase.com | 404 | 4282 | 4282 | usable |
| basescan.org | 403 | 975 | 976 | usable |
| mainnet.base.org | 405 | 235 | 235 | usable |
| solana.com | 429 | 1600 | 1804 | usable |
| stripe.com | 307 | 450 | 450 | usable |
| anthropic.com | 301 | 508 | 508 | usable |
| openai.com | 200 | 308 | 521 | usable |
| api.openai.com | 421 | 2475 | 2475 | usable |
| together.ai | 301 | 839 | 839 | usable |
| groq.com | 200 | 300 | 366 | usable |
| ollama.com | 200 | 815 | 1336 | usable |
| cloudflare.com | 301 | 470 | 470 | usable |
| vercel.com | 200 | 174 | 335 | usable |
| linear.app | 200 | 922 | 1202 | usable |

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
