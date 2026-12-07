# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T13:31:07.034Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1597 | 2755 | usable |
| gofrantic.com | 200 | 1261 | 1937 | usable |
| thecolony.ai | 200 | 1836 | 2404 | usable |
| make.fun | 200 | 2108 | 2478 | usable |
| github.com | 200 | 1254 | 3236 | usable |
| api.github.com | 200 | 1884 | 1884 | usable |
| npmjs.com | 301 | 2015 | 2015 | usable |
| huggingface.co | 200 | 1256 | 1947 | usable |
| x402.org | 200 | 1702 | 2311 | usable |
| agentic.market | 200 | 2329 | 3091 | usable |
| api.cdp.coinbase.com | 404 | 1944 | 1944 | usable |
| basescan.org | 403 | 1608 | 1609 | usable |
| mainnet.base.org | 405 | 843 | 843 | usable |
| solana.com | 429 | 1387 | 1832 | usable |
| stripe.com | 307 | 1712 | 1712 | usable |
| anthropic.com | 301 | 1004 | 1004 | usable |
| openai.com | 200 | 1130 | 2524 | usable |
| api.openai.com | 421 | 1332 | 1332 | usable |
| together.ai | 301 | 2043 | 2043 | usable |
| groq.com | 200 | 3172 | 3354 | usable |
| ollama.com | 200 | 1319 | 1319 | usable |
| cloudflare.com | 301 | 1193 | 1193 | usable |
| vercel.com | 200 | 2303 | 3710 | usable |
| linear.app | 200 | 1641 | 6393 | usable |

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
