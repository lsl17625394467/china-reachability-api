# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T20:20:29.804Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 526 | 1014 | usable |
| gofrantic.com | 200 | 878 | 1127 | usable |
| thecolony.ai | 200 | 844 | 1393 | usable |
| make.fun | 200 | 1108 | 1308 | usable |
| github.com | 200 | 2001 | 2965 | usable |
| api.github.com | 200 | 338 | 338 | usable |
| npmjs.com | 301 | 474 | 474 | usable |
| huggingface.co | 200 | 2051 | 2729 | usable |
| x402.org | 200 | 749 | 909 | usable |
| agentic.market | 200 | 1447 | 1759 | usable |
| api.cdp.coinbase.com | 404 | 1862 | 1862 | usable |
| basescan.org | 403 | 720 | 723 | usable |
| mainnet.base.org | 405 | 227 | 227 | usable |
| solana.com | 429 | 1954 | 2119 | usable |
| stripe.com | 307 | 482 | 482 | usable |
| anthropic.com | 301 | 483 | 483 | usable |
| openai.com | 200 | 283 | 495 | usable |
| api.openai.com | 421 | 1803 | 1803 | usable |
| together.ai | 301 | 683 | 683 | usable |
| groq.com | 200 | 256 | 322 | usable |
| ollama.com | 200 | 536 | 779 | usable |
| cloudflare.com | 301 | 502 | 502 | usable |
| vercel.com | 200 | 154 | 326 | usable |
| linear.app | 200 | 1679 | 1954 | usable |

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
