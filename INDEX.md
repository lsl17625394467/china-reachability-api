# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T13:31:07.891Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1755 | 4488 | usable |
| gofrantic.com | 200 | 1757 | 2730 | usable |
| thecolony.ai | 200 | 2640 | 4218 | usable |
| make.fun | 200 | 3940 | 4631 | usable |
| github.com | 200 | 1782 | 4262 | usable |
| api.github.com | 200 | 1518 | 1518 | usable |
| npmjs.com | 301 | 1029 | 1029 | usable |
| huggingface.co | 200 | 2376 | 3776 | usable |
| x402.org | 200 | 4470 | 4887 | usable |
| agentic.market | 200 | 3458 | 4864 | usable |
| api.cdp.coinbase.com | 404 | 2283 | 2283 | usable |
| basescan.org | 403 | 967 | 967 | usable |
| mainnet.base.org | 405 | 2745 | 2745 | usable |
| solana.com | 429 | 1943 | 2103 | usable |
| stripe.com | 307 | 2884 | 2884 | usable |
| anthropic.com | fail | 1998 | 1998 | connection failed before HTTP |
| openai.com | fail | 1343 | 1343 | connection failed before HTTP |
| api.openai.com | fail | 783 | 783 | connection failed before HTTP |
| together.ai | 301 | 3058 | 3058 | usable |
| groq.com | 200 | 2437 | 2837 | usable |
| ollama.com | 200 | 1472 | 1614 | usable |
| cloudflare.com | 301 | 2787 | 2787 | usable |
| vercel.com | 200 | 1251 | 6663 | usable |
| linear.app | 200 | 2702 | 12006 | usable |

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
