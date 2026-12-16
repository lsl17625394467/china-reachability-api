# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T17:32:54.127Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 514 | 2138 | usable |
| gofrantic.com | 200 | 1012 | 1833 | usable |
| thecolony.ai | 200 | 670 | 2045 | usable |
| make.fun | 200 | 2335 | 3022 | usable |
| github.com | 200 | 309 | 9500 | usable |
| api.github.com | 200 | 430 | 430 | usable |
| npmjs.com | 301 | 1383 | 1383 | usable |
| huggingface.co | 200 | 2664 | 5600 | usable |
| x402.org | 200 | 599 | 1639 | usable |
| agentic.market | 200 | 1741 | 1835 | usable |
| api.cdp.coinbase.com | 404 | 2135 | 2135 | usable |
| basescan.org | 403 | 745 | 746 | usable |
| mainnet.base.org | 405 | 248 | 248 | usable |
| solana.com | 429 | 2281 | 2531 | usable |
| stripe.com | 307 | 1131 | 1131 | usable |
| anthropic.com | 301 | 771 | 955 | usable |
| openai.com | 200 | 300 | 510 | usable |
| api.openai.com | 421 | 2182 | 2182 | usable |
| together.ai | 301 | 709 | 709 | usable |
| groq.com | 200 | 682 | 1145 | usable |
| ollama.com | 200 | 2175 | 3379 | usable |
| cloudflare.com | 301 | 466 | 466 | usable |
| vercel.com | 200 | 952 | 12011 | usable |
| linear.app | 200 | 795 | 1079 | usable |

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
