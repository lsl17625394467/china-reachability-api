# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-19T09:32:58.780Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 849 | 2366 | usable |
| gofrantic.com | 200 | 1544 | 2720 | usable |
| thecolony.ai | 200 | 781 | 2894 | usable |
| make.fun | 200 | 920 | 1318 | usable |
| github.com | 200 | 1026 | 12015 | usable |
| api.github.com | 200 | 330 | 330 | usable |
| npmjs.com | 301 | 546 | 546 | usable |
| huggingface.co | 200 | 5504 | 6637 | usable |
| x402.org | 200 | 1126 | 1751 | usable |
| agentic.market | 200 | 1457 | 1599 | usable |
| api.cdp.coinbase.com | 404 | 3482 | 3482 | usable |
| basescan.org | 403 | 990 | 992 | usable |
| mainnet.base.org | 405 | 237 | 237 | usable |
| solana.com | 429 | 2594 | 2897 | usable |
| stripe.com | 307 | 448 | 448 | usable |
| anthropic.com | 301 | 1333 | 1333 | usable |
| openai.com | 200 | 276 | 490 | usable |
| api.openai.com | 421 | 1389 | 1389 | usable |
| together.ai | 301 | 1885 | 1886 | usable |
| groq.com | 200 | 263 | 327 | usable |
| ollama.com | 200 | 612 | 1217 | usable |
| cloudflare.com | 301 | 718 | 718 | usable |
| vercel.com | 200 | 281 | 536 | usable |
| linear.app | 200 | 578 | 825 | usable |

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
