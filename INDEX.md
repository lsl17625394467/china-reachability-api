# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T22:41:03.340Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 520 | 1043 | usable |
| gofrantic.com | 200 | 868 | 1210 | usable |
| thecolony.ai | 200 | 573 | 983 | usable |
| make.fun | 200 | 770 | 976 | usable |
| github.com | 200 | 759 | 1038 | usable |
| api.github.com | 200 | 364 | 365 | usable |
| npmjs.com | 301 | 488 | 489 | usable |
| huggingface.co | 200 | 700 | 1114 | usable |
| x402.org | 200 | 731 | 899 | usable |
| agentic.market | 200 | 1527 | 1662 | usable |
| api.cdp.coinbase.com | 404 | 865 | 865 | usable |
| basescan.org | 403 | 776 | 777 | usable |
| mainnet.base.org | 405 | 243 | 243 | usable |
| solana.com | 429 | 565 | 573 | usable |
| stripe.com | 307 | 444 | 444 | usable |
| anthropic.com | 301 | 478 | 478 | usable |
| openai.com | 200 | 282 | 495 | usable |
| api.openai.com | fail | 12015 | 12015 | connection failed before HTTP |
| together.ai | 200 | 1693 | 2173 | usable |
| groq.com | 200 | 263 | 329 | usable |
| ollama.com | 200 | 573 | 839 | usable |
| cloudflare.com | 301 | 485 | 485 | usable |
| vercel.com | 200 | 193 | 361 | usable |
| linear.app | 200 | 1790 | 2073 | usable |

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
