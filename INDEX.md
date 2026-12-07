# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T04:31:38.093Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **20/24 usable**, 4 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 360 | 549 | usable |
| gofrantic.com | 200 | 639 | 919 | usable |
| thecolony.ai | 200 | 441 | 590 | usable |
| make.fun | 200 | 530 | 604 | usable |
| github.com | 200 | 407 | 582 | usable |
| api.github.com | 200 | 406 | 406 | usable |
| npmjs.com | 403 | 1392 | 1393 | usable |
| huggingface.co | 200 | 878 | 2554 | usable |
| x402.org | 200 | 3335 | 4476 | usable |
| agentic.market | 200 | 1678 | 2708 | usable |
| api.cdp.coinbase.com | 404 | 872 | 872 | usable |
| basescan.org | 403 | 1293 | 1330 | usable |
| mainnet.base.org | 405 | 358 | 358 | usable |
| solana.com | 429 | 435 | 594 | usable |
| stripe.com | fail | 4252 | 4252 | connection failed before HTTP |
| anthropic.com | fail | 4071 | 4071 | connection failed before HTTP |
| openai.com | fail | 5001 | 5001 | connection failed before HTTP |
| api.openai.com | fail | 4309 | 4309 | connection failed before HTTP |
| together.ai | 301 | 1041 | 1041 | usable |
| groq.com | 200 | 755 | 830 | usable |
| ollama.com | 200 | 858 | 895 | usable |
| cloudflare.com | 301 | 717 | 717 | usable |
| vercel.com | 200 | 656 | 841 | usable |
| linear.app | 200 | 1186 | 1403 | usable |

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
