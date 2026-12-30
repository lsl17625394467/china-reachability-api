# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T19:41:04.773Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 512 | 981 | usable |
| gofrantic.com | 200 | 658 | 920 | usable |
| thecolony.ai | 200 | 562 | 907 | usable |
| make.fun | 200 | 773 | 977 | usable |
| github.com | 200 | 1127 | 1878 | usable |
| api.github.com | 200 | 273 | 274 | usable |
| npmjs.com | 301 | 466 | 466 | usable |
| huggingface.co | 200 | 990 | 1206 | usable |
| x402.org | 200 | 506 | 667 | usable |
| agentic.market | 200 | 1758 | 1890 | usable |
| api.cdp.coinbase.com | 404 | 1210 | 1210 | usable |
| basescan.org | 403 | 541 | 542 | usable |
| mainnet.base.org | 405 | 226 | 226 | usable |
| solana.com | 429 | 499 | 505 | usable |
| stripe.com | 307 | 438 | 438 | usable |
| anthropic.com | 301 | 465 | 465 | usable |
| openai.com | 200 | 264 | 472 | usable |
| api.openai.com | fail | 12014 | 12014 | connection failed before HTTP |
| together.ai | 200 | 1969 | 2335 | usable |
| groq.com | 200 | 521 | 585 | usable |
| ollama.com | 200 | 552 | 807 | usable |
| cloudflare.com | 301 | 459 | 459 | usable |
| vercel.com | 200 | 182 | 355 | usable |
| linear.app | 200 | 632 | 906 | usable |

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
