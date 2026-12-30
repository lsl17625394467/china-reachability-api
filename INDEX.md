# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T04:41:43.069Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 521 | 1252 | usable |
| gofrantic.com | 200 | 877 | 1348 | usable |
| thecolony.ai | 200 | 1517 | 2430 | usable |
| make.fun | 200 | 783 | 993 | usable |
| github.com | fail | 27 | 27 | connection failed before HTTP |
| api.github.com | 200 | 427 | 427 | usable |
| npmjs.com | 301 | 538 | 538 | usable |
| huggingface.co | 200 | 2204 | 9014 | usable |
| x402.org | 200 | 992 | 1154 | usable |
| agentic.market | 200 | 1486 | 1576 | usable |
| api.cdp.coinbase.com | 404 | 1969 | 1969 | usable |
| basescan.org | 403 | 579 | 580 | usable |
| mainnet.base.org | 405 | 251 | 251 | usable |
| solana.com | 429 | 1907 | 2083 | usable |
| stripe.com | 307 | 450 | 450 | usable |
| anthropic.com | 301 | 1069 | 1069 | usable |
| openai.com | 200 | 291 | 499 | usable |
| api.openai.com | 421 | 3968 | 3968 | usable |
| together.ai | fail | 13 | 13 | connection failed before HTTP |
| groq.com | 200 | 276 | 341 | usable |
| ollama.com | 200 | 553 | 948 | usable |
| cloudflare.com | 301 | 471 | 471 | usable |
| vercel.com | 200 | 162 | 335 | usable |
| linear.app | 200 | 626 | 906 | usable |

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
