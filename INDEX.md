# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T22:31:31.183Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 549 | 3938 | usable |
| gofrantic.com | 200 | 838 | 2194 | usable |
| thecolony.ai | 200 | 661 | 3070 | usable |
| make.fun | 200 | 1012 | 1974 | usable |
| github.com | 200 | 550 | 4704 | usable |
| api.github.com | 200 | 504 | 504 | usable |
| npmjs.com | 301 | 305 | 305 | usable |
| huggingface.co | 200 | 377 | 807 | usable |
| x402.org | 200 | 612 | 1025 | usable |
| agentic.market | 200 | 1679 | 1972 | usable |
| api.cdp.coinbase.com | 404 | 5547 | 5547 | usable |
| basescan.org | 403 | 409 | 410 | usable |
| mainnet.base.org | 405 | 551 | 551 | usable |
| solana.com | 429 | 312 | 404 | usable |
| stripe.com | 307 | 660 | 660 | usable |
| anthropic.com | fail | 294 | 294 | connection failed before HTTP |
| openai.com | fail | 506 | 506 | connection failed before HTTP |
| api.openai.com | fail | 512 | 512 | connection failed before HTTP |
| together.ai | 200 | 920 | 2930 | usable |
| groq.com | 200 | 573 | 744 | usable |
| ollama.com | 200 | 509 | 532 | usable |
| cloudflare.com | 200 | 788 | 4460 | usable |
| vercel.com | 200 | 366 | 4164 | usable |
| linear.app | 200 | 700 | 10153 | usable |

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
