# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T09:33:04.015Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 680 | 3310 | usable |
| gofrantic.com | 200 | 2204 | 3151 | usable |
| thecolony.ai | 200 | 1299 | 2706 | usable |
| make.fun | 200 | 809 | 1451 | usable |
| github.com | 200 | 2541 | 5014 | usable |
| api.github.com | 200 | 2886 | 2895 | usable |
| npmjs.com | 301 | 686 | 686 | usable |
| huggingface.co | 200 | 3188 | 4021 | usable |
| x402.org | 200 | 1219 | 1548 | usable |
| agentic.market | 200 | 1729 | 1863 | usable |
| api.cdp.coinbase.com | 404 | 2364 | 2364 | usable |
| basescan.org | 403 | 670 | 1426 | usable |
| mainnet.base.org | 405 | 320 | 320 | usable |
| solana.com | 429 | 2068 | 2482 | usable |
| stripe.com | 307 | 1058 | 1058 | usable |
| anthropic.com | 301 | 879 | 1027 | usable |
| openai.com | 200 | 384 | 763 | usable |
| api.openai.com | 421 | 3536 | 3537 | usable |
| together.ai | 200 | 3348 | 9957 | usable |
| groq.com | 200 | 1292 | 2114 | usable |
| ollama.com | 200 | 551 | 963 | usable |
| cloudflare.com | 301 | 691 | 691 | usable |
| vercel.com | 200 | 847 | 12005 | usable |
| linear.app | 200 | 940 | 1262 | usable |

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
