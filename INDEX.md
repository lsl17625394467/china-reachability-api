# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T09:41:06.383Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 822 | 3011 | usable |
| gofrantic.com | 200 | 801 | 1333 | usable |
| thecolony.ai | 200 | 1487 | 2454 | usable |
| make.fun | 200 | 1051 | 1494 | usable |
| github.com | 200 | 321 | 6914 | usable |
| api.github.com | 200 | 3488 | 3568 | usable |
| npmjs.com | 301 | 693 | 693 | usable |
| huggingface.co | 200 | 1047 | 1401 | usable |
| x402.org | 200 | 523 | 1076 | usable |
| agentic.market | 200 | 1731 | 1825 | usable |
| api.cdp.coinbase.com | 404 | 1030 | 1030 | usable |
| basescan.org | 403 | 651 | 652 | usable |
| mainnet.base.org | 405 | 241 | 241 | usable |
| solana.com | 429 | 5332 | 5484 | usable |
| stripe.com | 307 | 893 | 893 | usable |
| anthropic.com | 301 | 709 | 709 | usable |
| openai.com | 200 | 302 | 543 | usable |
| api.openai.com | fail | 12002 | 12002 | connection failed before HTTP |
| together.ai | 301 | 727 | 1273 | usable |
| groq.com | 200 | 2232 | 2635 | usable |
| ollama.com | 200 | 1495 | 3484 | usable |
| cloudflare.com | 301 | 477 | 477 | usable |
| vercel.com | 200 | 183 | 360 | usable |
| linear.app | 200 | 907 | 1157 | usable |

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
