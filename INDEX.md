# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T13:41:19.583Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 651 | 3369 | usable |
| gofrantic.com | 200 | 1110 | 2524 | usable |
| thecolony.ai | 200 | 691 | 3329 | usable |
| make.fun | 200 | 1183 | 2686 | usable |
| github.com | 200 | 2618 | 4313 | usable |
| api.github.com | 200 | 367 | 367 | usable |
| npmjs.com | 301 | 1450 | 1450 | usable |
| huggingface.co | 200 | 6255 | 7557 | usable |
| x402.org | 200 | 761 | 1198 | usable |
| agentic.market | 200 | 1685 | 1994 | usable |
| api.cdp.coinbase.com | 404 | 3097 | 3097 | usable |
| basescan.org | 403 | 1155 | 1997 | usable |
| mainnet.base.org | 405 | 221 | 222 | usable |
| solana.com | 429 | 3782 | 3946 | usable |
| stripe.com | 307 | 431 | 431 | usable |
| anthropic.com | 301 | 484 | 484 | usable |
| openai.com | 200 | 283 | 494 | usable |
| api.openai.com | 421 | 3993 | 3993 | usable |
| together.ai | 301 | 610 | 610 | usable |
| groq.com | 200 | 259 | 324 | usable |
| ollama.com | 200 | 733 | 1095 | usable |
| cloudflare.com | 301 | 674 | 674 | usable |
| vercel.com | 200 | 156 | 333 | usable |
| linear.app | 200 | 1625 | 1929 | usable |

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
