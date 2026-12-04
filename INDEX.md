# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T16:31:06.696Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 6201 | 8195 | usable |
| gofrantic.com | 200 | 1480 | 1836 | usable |
| thecolony.ai | 200 | 1220 | 1652 | usable |
| make.fun | 200 | 1293 | 1552 | usable |
| github.com | 200 | 1276 | 2090 | usable |
| api.github.com | 200 | 1849 | 1849 | usable |
| npmjs.com | 301 | 1531 | 1531 | usable |
| huggingface.co | 200 | 1326 | 2009 | usable |
| x402.org | 200 | 783 | 1052 | usable |
| agentic.market | 200 | 2287 | 2673 | usable |
| api.cdp.coinbase.com | 404 | 1255 | 1255 | usable |
| basescan.org | 403 | 1147 | 1154 | usable |
| mainnet.base.org | 405 | 757 | 758 | usable |
| solana.com | 429 | 1284 | 1341 | usable |
| stripe.com | 307 | 1087 | 1087 | usable |
| anthropic.com | fail | 708 | 708 | connection failed before HTTP |
| openai.com | fail | 639 | 639 | connection failed before HTTP |
| api.openai.com | fail | 2760 | 2760 | connection failed before HTTP |
| together.ai | 301 | 1768 | 1768 | usable |
| groq.com | 200 | 819 | 1021 | usable |
| ollama.com | 200 | 2702 | 2803 | usable |
| cloudflare.com | 301 | 792 | 793 | usable |
| vercel.com | 200 | 2238 | 3141 | usable |
| linear.app | 200 | 1862 | 3573 | usable |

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
