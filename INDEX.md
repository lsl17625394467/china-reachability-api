# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T05:55:28.453Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 722 | 3877 | usable |
| gofrantic.com | 200 | 936 | 1469 | usable |
| thecolony.ai | 200 | 1232 | 2611 | usable |
| make.fun | 200 | 867 | 1357 | usable |
| github.com | 200 | 395 | 12012 | usable |
| api.github.com | 200 | 282 | 282 | usable |
| npmjs.com | 301 | 778 | 778 | usable |
| huggingface.co | fail | 12001 | 12001 | connection failed before HTTP |
| x402.org | 200 | 544 | 1103 | usable |
| agentic.market | 200 | 1092 | 1329 | usable |
| api.cdp.coinbase.com | fail | 12012 | 12012 | connection failed before HTTP |
| basescan.org | 403 | 1591 | 1593 | usable |
| mainnet.base.org | 405 | 234 | 234 | usable |
| solana.com | fail | 12010 | 12010 | connection failed before HTTP |
| stripe.com | 307 | 1250 | 1250 | usable |
| anthropic.com | 301 | 537 | 537 | usable |
| openai.com | 200 | 314 | 592 | usable |
| api.openai.com | fail | 12015 | 12015 | connection failed before HTTP |
| together.ai | fail | 300 | 300 | connection failed before HTTP |
| groq.com | 200 | 958 | 1790 | usable |
| ollama.com | 200 | 2561 | 2562 | usable |
| cloudflare.com | 301 | 1427 | 1427 | usable |
| vercel.com | 200 | 1084 | 12002 | usable |
| linear.app | 200 | 1070 | 1391 | usable |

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
