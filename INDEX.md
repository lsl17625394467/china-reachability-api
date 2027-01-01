# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2027-01-01T01:41:06.272Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 532 | 1017 | usable |
| gofrantic.com | 200 | 1016 | 1199 | usable |
| thecolony.ai | 200 | 649 | 1136 | usable |
| make.fun | 200 | 716 | 907 | usable |
| github.com | 200 | 290 | 12002 | usable |
| api.github.com | 200 | 389 | 389 | usable |
| npmjs.com | 301 | 479 | 479 | usable |
| huggingface.co | 200 | 715 | 889 | usable |
| x402.org | 200 | 733 | 910 | usable |
| agentic.market | 200 | 1528 | 1620 | usable |
| api.cdp.coinbase.com | fail | 12003 | 12003 | connection failed before HTTP |
| basescan.org | 403 | 542 | 542 | usable |
| mainnet.base.org | 405 | 262 | 262 | usable |
| solana.com | 429 | 1679 | 1733 | usable |
| stripe.com | 307 | 450 | 450 | usable |
| anthropic.com | 301 | 504 | 504 | usable |
| openai.com | 200 | 291 | 506 | usable |
| api.openai.com | fail | 12011 | 12011 | connection failed before HTTP |
| together.ai | 301 | 597 | 597 | usable |
| groq.com | 200 | 519 | 583 | usable |
| ollama.com | 200 | 552 | 801 | usable |
| cloudflare.com | 301 | 504 | 504 | usable |
| vercel.com | 200 | 213 | 378 | usable |
| linear.app | 200 | 883 | 1159 | usable |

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
