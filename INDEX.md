# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-17T04:33:04.659Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 740 | 2683 | usable |
| gofrantic.com | 200 | 658 | 1068 | usable |
| thecolony.ai | 200 | 708 | 1567 | usable |
| make.fun | 200 | 2172 | 2427 | usable |
| github.com | 200 | 313 | 11599 | usable |
| api.github.com | 200 | 406 | 407 | usable |
| npmjs.com | 301 | 498 | 498 | usable |
| huggingface.co | 200 | 2504 | 12464 | usable |
| x402.org | 200 | 1341 | 1886 | usable |
| agentic.market | 200 | 1736 | 1831 | usable |
| api.cdp.coinbase.com | 404 | 2919 | 2919 | usable |
| basescan.org | 403 | 581 | 753 | usable |
| mainnet.base.org | 405 | 235 | 235 | usable |
| solana.com | 429 | 3463 | 4976 | usable |
| stripe.com | 307 | 933 | 933 | usable |
| anthropic.com | 301 | 468 | 468 | usable |
| openai.com | 200 | 295 | 518 | usable |
| api.openai.com | 421 | 2098 | 2098 | usable |
| together.ai | 301 | 637 | 637 | usable |
| groq.com | 200 | 1567 | 4157 | usable |
| ollama.com | 200 | 554 | 957 | usable |
| cloudflare.com | 301 | 517 | 518 | usable |
| vercel.com | 200 | 711 | 12004 | usable |
| linear.app | 200 | 886 | 1156 | usable |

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
