# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T12:33:06.869Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 509 | 2543 | usable |
| gofrantic.com | 200 | 1029 | 1815 | usable |
| thecolony.ai | 200 | 974 | 3654 | usable |
| make.fun | 200 | 846 | 1166 | usable |
| github.com | 200 | 413 | 12013 | usable |
| api.github.com | 200 | 1547 | 1547 | usable |
| npmjs.com | 301 | 1071 | 1071 | usable |
| huggingface.co | 200 | 3200 | 4673 | usable |
| x402.org | 200 | 610 | 1320 | usable |
| agentic.market | 200 | 2594 | 2670 | usable |
| api.cdp.coinbase.com | 404 | 3301 | 3301 | usable |
| basescan.org | 403 | 2070 | 2072 | usable |
| mainnet.base.org | 405 | 244 | 244 | usable |
| solana.com | 429 | 2240 | 3815 | usable |
| stripe.com | 307 | 1941 | 1941 | usable |
| anthropic.com | 301 | 637 | 1211 | usable |
| openai.com | 200 | 386 | 807 | usable |
| api.openai.com | 421 | 2011 | 2011 | usable |
| together.ai | 200 | 6856 | 12658 | usable |
| groq.com | 200 | 1988 | 2377 | usable |
| ollama.com | 200 | 1265 | 1322 | usable |
| cloudflare.com | 301 | 452 | 1004 | usable |
| vercel.com | 200 | 1479 | 12013 | usable |
| linear.app | 200 | 598 | 873 | usable |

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
