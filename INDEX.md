# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T21:41:00.592Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 636 | 1121 | usable |
| gofrantic.com | 200 | 765 | 1011 | usable |
| thecolony.ai | 200 | 841 | 1411 | usable |
| make.fun | 200 | 759 | 965 | usable |
| github.com | 200 | 337 | 845 | usable |
| api.github.com | 200 | 288 | 289 | usable |
| npmjs.com | 301 | 598 | 599 | usable |
| huggingface.co | 200 | 673 | 846 | usable |
| x402.org | 200 | 505 | 667 | usable |
| agentic.market | 200 | 1481 | 1573 | usable |
| api.cdp.coinbase.com | 404 | 884 | 884 | usable |
| basescan.org | 403 | 583 | 584 | usable |
| mainnet.base.org | 405 | 227 | 227 | usable |
| solana.com | 429 | 891 | 943 | usable |
| stripe.com | 307 | 477 | 477 | usable |
| anthropic.com | 301 | 466 | 466 | usable |
| openai.com | 200 | 292 | 500 | usable |
| api.openai.com | fail | 12016 | 12016 | connection failed before HTTP |
| together.ai | 301 | 607 | 608 | usable |
| groq.com | 200 | 262 | 326 | usable |
| ollama.com | 200 | 562 | 812 | usable |
| cloudflare.com | 301 | 512 | 512 | usable |
| vercel.com | 200 | 187 | 374 | usable |
| linear.app | 200 | 718 | 993 | usable |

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
