# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T16:31:20.741Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 595 | 744 | usable |
| gofrantic.com | 200 | 4627 | 4799 | usable |
| thecolony.ai | 200 | 1628 | 2121 | usable |
| make.fun | 200 | 584 | 735 | usable |
| github.com | 200 | 4329 | 4505 | usable |
| api.github.com | 200 | 4148 | 4148 | usable |
| npmjs.com | 301 | 578 | 578 | usable |
| huggingface.co | 200 | 344 | 422 | usable |
| x402.org | 200 | 331 | 407 | usable |
| agentic.market | 200 | 2095 | 2532 | usable |
| api.cdp.coinbase.com | 404 | 1041 | 1041 | usable |
| basescan.org | 403 | 318 | 319 | usable |
| mainnet.base.org | 405 | 1421 | 1421 | usable |
| solana.com | 429 | 3555 | 3738 | usable |
| stripe.com | 200 | 721 | 2380 | usable |
| anthropic.com | fail | 4770 | 4770 | connection failed before HTTP |
| openai.com | fail | 3216 | 3216 | connection failed before HTTP |
| api.openai.com | fail | 4692 | 4692 | connection failed before HTTP |
| together.ai | 301 | 3895 | 3895 | usable |
| groq.com | 200 | 340 | 451 | usable |
| ollama.com | 200 | 4802 | 4836 | usable |
| cloudflare.com | 200 | 1170 | 2904 | usable |
| vercel.com | 200 | 2947 | 3227 | usable |
| linear.app | 200 | 4237 | 4461 | usable |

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
