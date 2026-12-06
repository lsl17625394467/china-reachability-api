# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T19:31:09.852Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2519 | 11147 | usable |
| gofrantic.com | 200 | 2695 | 11274 | usable |
| thecolony.ai | 200 | 3514 | 10608 | usable |
| make.fun | 200 | 3659 | 5708 | usable |
| github.com | 200 | 10298 | 11003 | usable |
| api.github.com | 200 | 2396 | 2396 | usable |
| npmjs.com | 301 | 291 | 291 | usable |
| huggingface.co | 200 | 316 | 410 | usable |
| x402.org | 200 | 794 | 882 | usable |
| agentic.market | 200 | 1684 | 1801 | usable |
| api.cdp.coinbase.com | 404 | 513 | 513 | usable |
| basescan.org | 403 | 556 | 595 | usable |
| mainnet.base.org | 405 | 269 | 269 | usable |
| solana.com | 429 | 294 | 326 | usable |
| stripe.com | 307 | 915 | 915 | usable |
| anthropic.com | fail | 211 | 211 | connection failed before HTTP |
| openai.com | fail | 230 | 230 | connection failed before HTTP |
| api.openai.com | fail | 212 | 212 | connection failed before HTTP |
| together.ai | 301 | 538 | 538 | usable |
| groq.com | 200 | 534 | 611 | usable |
| ollama.com | 200 | 506 | 526 | usable |
| cloudflare.com | 301 | 264 | 264 | usable |
| vercel.com | 200 | 315 | 510 | usable |
| linear.app | 200 | 955 | 1262 | usable |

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
