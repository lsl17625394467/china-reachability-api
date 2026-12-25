# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T12:21:10.821Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1197 | 11384 | usable |
| gofrantic.com | 200 | 1029 | 1939 | usable |
| thecolony.ai | 200 | 1194 | 3286 | usable |
| make.fun | 200 | 1144 | 1963 | usable |
| github.com | fail | 22 | 22 | connection failed before HTTP |
| api.github.com | 200 | 324 | 324 | usable |
| npmjs.com | 301 | 514 | 514 | usable |
| huggingface.co | fail | 12008 | 12008 | connection failed before HTTP |
| x402.org | 200 | 934 | 1272 | usable |
| agentic.market | 200 | 1527 | 1626 | usable |
| api.cdp.coinbase.com | 404 | 2836 | 2837 | usable |
| basescan.org | 403 | 1438 | 1685 | usable |
| mainnet.base.org | 405 | 239 | 239 | usable |
| solana.com | 429 | 2064 | 2238 | usable |
| stripe.com | 307 | 442 | 442 | usable |
| anthropic.com | 301 | 476 | 476 | usable |
| openai.com | 200 | 304 | 517 | usable |
| api.openai.com | 421 | 1938 | 1938 | usable |
| together.ai | 301 | 727 | 727 | usable |
| groq.com | 200 | 304 | 368 | usable |
| ollama.com | 200 | 609 | 1011 | usable |
| cloudflare.com | 301 | 669 | 669 | usable |
| vercel.com | fail | 12014 | 12014 | connection failed before HTTP |
| linear.app | 200 | 958 | 1245 | usable |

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
