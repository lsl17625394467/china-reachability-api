# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-12T14:47:03.900Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 867 | 4239 | usable |
| gofrantic.com | 200 | 1085 | 3383 | usable |
| thecolony.ai | 200 | 950 | 2930 | usable |
| make.fun | 200 | 2828 | 3366 | usable |
| github.com | 200 | 3049 | 3852 | usable |
| api.github.com | 200 | 423 | 423 | usable |
| npmjs.com | 301 | 505 | 506 | usable |
| huggingface.co | 200 | 1776 | 2155 | usable |
| x402.org | 200 | 670 | 2118 | usable |
| agentic.market | 200 | 2907 | 3136 | usable |
| api.cdp.coinbase.com | 404 | 1719 | 1719 | usable |
| basescan.org | 403 | 2640 | 2641 | usable |
| mainnet.base.org | 405 | 244 | 244 | usable |
| solana.com | 429 | 786 | 792 | usable |
| stripe.com | 307 | 438 | 438 | usable |
| anthropic.com | 301 | 653 | 653 | usable |
| openai.com | 200 | 308 | 516 | usable |
| api.openai.com | 421 | 525 | 525 | usable |
| together.ai | 200 | 3277 | 6697 | usable |
| groq.com | 200 | 1359 | 1423 | usable |
| ollama.com | 200 | 758 | 951 | usable |
| cloudflare.com | 301 | 670 | 670 | usable |
| vercel.com | 200 | 483 | 740 | usable |
| linear.app | 200 | 969 | 1267 | usable |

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
