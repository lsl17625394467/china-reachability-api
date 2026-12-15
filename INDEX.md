# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T09:32:52.991Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1674 | 4033 | usable |
| gofrantic.com | 200 | 2329 | 2884 | usable |
| thecolony.ai | 200 | 838 | 7648 | usable |
| make.fun | 200 | 2270 | 2984 | usable |
| github.com | 200 | 710 | 12008 | usable |
| api.github.com | 200 | 880 | 880 | usable |
| npmjs.com | 301 | 1436 | 1436 | usable |
| huggingface.co | 200 | 2999 | 4652 | usable |
| x402.org | 200 | 982 | 1452 | usable |
| agentic.market | 200 | 1364 | 1441 | usable |
| api.cdp.coinbase.com | 404 | 2340 | 2340 | usable |
| basescan.org | 403 | 540 | 750 | usable |
| mainnet.base.org | 405 | 363 | 363 | usable |
| solana.com | 429 | 3103 | 3103 | usable |
| stripe.com | 307 | 1031 | 1031 | usable |
| anthropic.com | 301 | 634 | 634 | usable |
| openai.com | 200 | 280 | 494 | usable |
| api.openai.com | 421 | 2571 | 2571 | usable |
| together.ai | 301 | 916 | 916 | usable |
| groq.com | 200 | 935 | 1329 | usable |
| ollama.com | 200 | 1011 | 1011 | usable |
| cloudflare.com | 301 | 468 | 1035 | usable |
| vercel.com | 200 | 662 | 12004 | usable |
| linear.app | 200 | 1610 | 1904 | usable |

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
