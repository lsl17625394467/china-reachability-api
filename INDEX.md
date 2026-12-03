# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T02:55:28.396Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 984 | 2891 | usable |
| gofrantic.com | 200 | 1284 | 3520 | usable |
| thecolony.ai | 200 | 769 | 1849 | usable |
| make.fun | 200 | 788 | 1840 | usable |
| github.com | fail | 0 | 12005 | connection failed before HTTP |
| api.github.com | 200 | 1432 | 1432 | usable |
| npmjs.com | 301 | 541 | 541 | usable |
| huggingface.co | fail | 12005 | 12005 | connection failed before HTTP |
| x402.org | 200 | 1294 | 1563 | usable |
| agentic.market | 200 | 1858 | 2012 | usable |
| api.cdp.coinbase.com | fail | 12014 | 12014 | connection failed before HTTP |
| basescan.org | 403 | 574 | 575 | usable |
| mainnet.base.org | 405 | 252 | 252 | usable |
| solana.com | fail | 12006 | 12006 | connection failed before HTTP |
| stripe.com | 307 | 462 | 462 | usable |
| anthropic.com | 301 | 886 | 886 | usable |
| openai.com | 200 | 337 | 661 | usable |
| api.openai.com | fail | 12011 | 12011 | connection failed before HTTP |
| together.ai | 301 | 656 | 656 | usable |
| groq.com | 200 | 382 | 447 | usable |
| ollama.com | 200 | 1188 | 1370 | usable |
| cloudflare.com | 301 | 672 | 672 | usable |
| vercel.com | 200 | 273 | 527 | usable |
| linear.app | 200 | 941 | 1258 | usable |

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
