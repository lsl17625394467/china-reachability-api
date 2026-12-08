# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T10:31:10.051Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 646 | 1698 | usable |
| gofrantic.com | 200 | 700 | 1190 | usable |
| thecolony.ai | 200 | 957 | 1311 | usable |
| make.fun | 200 | 1158 | 1286 | usable |
| github.com | 200 | 1005 | 3778 | usable |
| api.github.com | 200 | 645 | 645 | usable |
| npmjs.com | 301 | 1009 | 1009 | usable |
| huggingface.co | 200 | 2273 | 2891 | usable |
| x402.org | 200 | 1274 | 1490 | usable |
| agentic.market | 200 | 1314 | 1913 | usable |
| api.cdp.coinbase.com | 404 | 1604 | 1604 | usable |
| basescan.org | 403 | 2436 | 2437 | usable |
| mainnet.base.org | 405 | 2412 | 2413 | usable |
| solana.com | 429 | 1941 | 2004 | usable |
| stripe.com | 307 | 2877 | 2877 | usable |
| anthropic.com | 301 | 2555 | 2555 | usable |
| openai.com | 200 | 2132 | 3249 | usable |
| api.openai.com | 421 | 3160 | 3160 | usable |
| together.ai | 301 | 1141 | 1141 | usable |
| groq.com | 200 | 1039 | 1099 | usable |
| ollama.com | 200 | 1350 | 1373 | usable |
| cloudflare.com | 301 | 1061 | 1061 | usable |
| vercel.com | 200 | 659 | 1881 | usable |
| linear.app | 200 | 1744 | 2815 | usable |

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
