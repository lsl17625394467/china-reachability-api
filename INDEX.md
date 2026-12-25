# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T04:20:30.218Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1133 | 3038 | usable |
| gofrantic.com | 200 | 826 | 1613 | usable |
| thecolony.ai | 200 | 903 | 2125 | usable |
| make.fun | 200 | 828 | 1287 | usable |
| github.com | 200 | 386 | 5691 | usable |
| api.github.com | 200 | 308 | 308 | usable |
| npmjs.com | 301 | 531 | 531 | usable |
| huggingface.co | 200 | 3450 | 4037 | usable |
| x402.org | 200 | 578 | 934 | usable |
| agentic.market | 200 | 1598 | 1804 | usable |
| api.cdp.coinbase.com | 404 | 3046 | 3047 | usable |
| basescan.org | 403 | 723 | 723 | usable |
| mainnet.base.org | 405 | 225 | 225 | usable |
| solana.com | 429 | 2492 | 2760 | usable |
| stripe.com | 307 | 897 | 897 | usable |
| anthropic.com | 301 | 452 | 452 | usable |
| openai.com | 200 | 277 | 518 | usable |
| api.openai.com | 421 | 2005 | 2005 | usable |
| together.ai | 301 | 599 | 599 | usable |
| groq.com | 200 | 2216 | 3847 | usable |
| ollama.com | 200 | 529 | 915 | usable |
| cloudflare.com | 301 | 1036 | 1036 | usable |
| vercel.com | 200 | 155 | 319 | usable |
| linear.app | 200 | 635 | 937 | usable |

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
