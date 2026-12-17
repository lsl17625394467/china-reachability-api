# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-17T09:32:55.266Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1160 | 3276 | usable |
| gofrantic.com | 200 | 1115 | 1662 | usable |
| thecolony.ai | 200 | 1449 | 2433 | usable |
| make.fun | 200 | 1170 | 1450 | usable |
| github.com | 200 | 2161 | 3967 | usable |
| api.github.com | 200 | 1636 | 1636 | usable |
| npmjs.com | 301 | 1028 | 1028 | usable |
| huggingface.co | 200 | 959 | 2453 | usable |
| x402.org | 200 | 907 | 1975 | usable |
| agentic.market | 200 | 2587 | 2682 | usable |
| api.cdp.coinbase.com | 404 | 1075 | 1075 | usable |
| basescan.org | 403 | 786 | 786 | usable |
| mainnet.base.org | 405 | 234 | 234 | usable |
| solana.com | 429 | 1457 | 2217 | usable |
| stripe.com | 307 | 863 | 863 | usable |
| anthropic.com | 301 | 816 | 816 | usable |
| openai.com | 200 | 277 | 500 | usable |
| api.openai.com | 421 | 1915 | 1915 | usable |
| together.ai | 301 | 793 | 794 | usable |
| groq.com | 200 | 711 | 1926 | usable |
| ollama.com | 200 | 952 | 1149 | usable |
| cloudflare.com | 301 | 640 | 640 | usable |
| vercel.com | 200 | 1705 | 12009 | usable |
| linear.app | 200 | 668 | 926 | usable |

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
