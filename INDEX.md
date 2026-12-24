# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T11:20:38.949Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 530 | 2062 | usable |
| gofrantic.com | 200 | 1032 | 1488 | usable |
| thecolony.ai | 200 | 532 | 1184 | usable |
| make.fun | 200 | 785 | 1082 | usable |
| github.com | 200 | 2729 | 8864 | usable |
| api.github.com | 200 | 343 | 344 | usable |
| npmjs.com | 301 | 569 | 569 | usable |
| huggingface.co | 200 | 2025 | 2808 | usable |
| x402.org | 200 | 510 | 970 | usable |
| agentic.market | 200 | 1688 | 1786 | usable |
| api.cdp.coinbase.com | 404 | 3907 | 3907 | usable |
| basescan.org | 403 | 699 | 1966 | usable |
| mainnet.base.org | 405 | 256 | 257 | usable |
| solana.com | 429 | 2017 | 2017 | usable |
| stripe.com | 307 | 455 | 455 | usable |
| anthropic.com | 301 | 644 | 644 | usable |
| openai.com | 200 | 290 | 532 | usable |
| api.openai.com | 421 | 3518 | 3518 | usable |
| together.ai | 301 | 624 | 624 | usable |
| groq.com | 200 | 645 | 711 | usable |
| ollama.com | 200 | 571 | 937 | usable |
| cloudflare.com | 301 | 1490 | 1490 | usable |
| vercel.com | 200 | 214 | 393 | usable |
| linear.app | 200 | 752 | 1047 | usable |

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
