# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T09:20:36.377Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 536 | 2532 | usable |
| gofrantic.com | 200 | 845 | 1457 | usable |
| thecolony.ai | 200 | 647 | 1635 | usable |
| make.fun | 200 | 779 | 1454 | usable |
| github.com | fail | 12009 | 12009 | connection failed before HTTP |
| api.github.com | 200 | 849 | 849 | usable |
| npmjs.com | 301 | 1513 | 1514 | usable |
| huggingface.co | 200 | 3727 | 5042 | usable |
| x402.org | 200 | 842 | 1144 | usable |
| agentic.market | 200 | 1531 | 1848 | usable |
| api.cdp.coinbase.com | 404 | 2916 | 2916 | usable |
| basescan.org | 403 | 555 | 556 | usable |
| mainnet.base.org | 405 | 237 | 237 | usable |
| solana.com | 429 | 2589 | 4881 | usable |
| stripe.com | 307 | 1805 | 1805 | usable |
| anthropic.com | 301 | 674 | 674 | usable |
| openai.com | 200 | 372 | 581 | usable |
| api.openai.com | 421 | 2231 | 2231 | usable |
| together.ai | 301 | 706 | 1288 | usable |
| groq.com | 200 | 4179 | 10402 | usable |
| ollama.com | 200 | 561 | 860 | usable |
| cloudflare.com | 301 | 473 | 473 | usable |
| vercel.com | 200 | 973 | 12004 | usable |
| linear.app | 200 | 888 | 1165 | usable |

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
