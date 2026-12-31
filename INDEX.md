# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T04:41:05.495Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 602 | 1265 | usable |
| gofrantic.com | 200 | 857 | 1267 | usable |
| thecolony.ai | 200 | 625 | 1271 | usable |
| make.fun | 200 | 778 | 980 | usable |
| github.com | 200 | 320 | 8625 | usable |
| api.github.com | 200 | 365 | 365 | usable |
| npmjs.com | 301 | 1362 | 1362 | usable |
| huggingface.co | 200 | 869 | 1631 | usable |
| x402.org | 200 | 651 | 1012 | usable |
| agentic.market | 200 | 2213 | 2348 | usable |
| api.cdp.coinbase.com | 404 | 1909 | 1909 | usable |
| basescan.org | 403 | 555 | 556 | usable |
| mainnet.base.org | 405 | 248 | 248 | usable |
| solana.com | 429 | 999 | 1086 | usable |
| stripe.com | 307 | 1128 | 1128 | usable |
| anthropic.com | 301 | 486 | 486 | usable |
| openai.com | 200 | 277 | 494 | usable |
| api.openai.com | fail | 12014 | 12014 | connection failed before HTTP |
| together.ai | 200 | 1929 | 2874 | usable |
| groq.com | 200 | 810 | 1409 | usable |
| ollama.com | 200 | 599 | 1016 | usable |
| cloudflare.com | 301 | 461 | 461 | usable |
| vercel.com | 200 | 201 | 375 | usable |
| linear.app | 200 | 809 | 1105 | usable |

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
