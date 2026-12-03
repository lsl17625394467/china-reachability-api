# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T03:55:28.405Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **20/24 usable**, 4 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 684 | 4152 | usable |
| gofrantic.com | 200 | 773 | 1576 | usable |
| thecolony.ai | 200 | 1663 | 2406 | usable |
| make.fun | 200 | 679 | 1274 | usable |
| github.com | 200 | 1739 | 12008 | usable |
| api.github.com | 200 | 555 | 555 | usable |
| npmjs.com | 301 | 707 | 707 | usable |
| huggingface.co | fail | 12015 | 12015 | connection failed before HTTP |
| x402.org | 200 | 995 | 1920 | usable |
| agentic.market | 200 | 2104 | 2353 | usable |
| api.cdp.coinbase.com | fail | 12009 | 12009 | connection failed before HTTP |
| basescan.org | 403 | 616 | 616 | usable |
| mainnet.base.org | 405 | 760 | 760 | usable |
| solana.com | fail | 12004 | 12004 | connection failed before HTTP |
| stripe.com | 307 | 849 | 849 | usable |
| anthropic.com | 301 | 711 | 711 | usable |
| openai.com | 200 | 846 | 3546 | usable |
| api.openai.com | fail | 12013 | 12013 | connection failed before HTTP |
| together.ai | 301 | 2705 | 2705 | usable |
| groq.com | 200 | 668 | 1254 | usable |
| ollama.com | 200 | 1268 | 1326 | usable |
| cloudflare.com | 301 | 699 | 699 | usable |
| vercel.com | 200 | 762 | 11413 | usable |
| linear.app | 200 | 1092 | 1848 | usable |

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
