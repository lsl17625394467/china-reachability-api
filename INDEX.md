# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T19:33:06.857Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 557 | 1076 | usable |
| gofrantic.com | 200 | 953 | 1376 | usable |
| thecolony.ai | 200 | 653 | 1139 | usable |
| make.fun | 200 | 939 | 1111 | usable |
| github.com | 200 | 4560 | 8562 | usable |
| api.github.com | 200 | 333 | 334 | usable |
| npmjs.com | 301 | 490 | 490 | usable |
| huggingface.co | 200 | 3664 | 5101 | usable |
| x402.org | 200 | 791 | 950 | usable |
| agentic.market | 200 | 2333 | 2643 | usable |
| api.cdp.coinbase.com | 404 | 3945 | 3945 | usable |
| basescan.org | 403 | 728 | 729 | usable |
| mainnet.base.org | 405 | 232 | 232 | usable |
| solana.com | 429 | 4440 | 5134 | usable |
| stripe.com | 307 | 813 | 813 | usable |
| anthropic.com | 301 | 461 | 461 | usable |
| openai.com | 200 | 269 | 521 | usable |
| api.openai.com | 421 | 3294 | 3294 | usable |
| together.ai | 301 | 687 | 687 | usable |
| groq.com | 200 | 653 | 850 | usable |
| ollama.com | 200 | 557 | 593 | usable |
| cloudflare.com | 301 | 467 | 467 | usable |
| vercel.com | 200 | 654 | 1413 | usable |
| linear.app | 200 | 972 | 1236 | usable |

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
