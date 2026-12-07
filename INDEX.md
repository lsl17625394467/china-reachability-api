# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T18:31:08.300Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 633 | 12006 | usable |
| gofrantic.com | 200 | 972 | 4735 | usable |
| thecolony.ai | 200 | 1621 | 8078 | usable |
| make.fun | 200 | 1714 | 4577 | usable |
| github.com | 200 | 1556 | 12015 | usable |
| api.github.com | 200 | 1030 | 1031 | usable |
| npmjs.com | 301 | 563 | 563 | usable |
| huggingface.co | 200 | 2408 | 6196 | usable |
| x402.org | 200 | 1263 | 3856 | usable |
| agentic.market | 200 | 1944 | 4633 | usable |
| api.cdp.coinbase.com | 404 | 876 | 876 | usable |
| basescan.org | 403 | 751 | 751 | usable |
| mainnet.base.org | 405 | 773 | 773 | usable |
| solana.com | 429 | 982 | 1130 | usable |
| stripe.com | 307 | 1355 | 1355 | usable |
| anthropic.com | fail | 612 | 612 | connection failed before HTTP |
| openai.com | fail | 465 | 465 | connection failed before HTTP |
| api.openai.com | fail | 400 | 400 | connection failed before HTTP |
| together.ai | 301 | 827 | 827 | usable |
| groq.com | 200 | 968 | 2662 | usable |
| ollama.com | 200 | 2114 | 2250 | usable |
| cloudflare.com | 301 | 557 | 557 | usable |
| vercel.com | 200 | 921 | 12009 | usable |
| linear.app | 200 | 1255 | 12007 | usable |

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
