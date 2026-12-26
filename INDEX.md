# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-26T05:20:56.158Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 526 | 2431 | usable |
| gofrantic.com | 200 | 846 | 1387 | usable |
| thecolony.ai | 200 | 877 | 1808 | usable |
| make.fun | 200 | 969 | 1646 | usable |
| github.com | 200 | 709 | 12015 | usable |
| api.github.com | 200 | 448 | 449 | usable |
| npmjs.com | 301 | 1089 | 1089 | usable |
| huggingface.co | 200 | 2873 | 13235 | usable |
| x402.org | 200 | 497 | 1039 | usable |
| agentic.market | 200 | 1486 | 1583 | usable |
| api.cdp.coinbase.com | 404 | 4367 | 4367 | usable |
| basescan.org | 403 | 843 | 843 | usable |
| mainnet.base.org | 405 | 246 | 246 | usable |
| solana.com | 429 | 1783 | 1966 | usable |
| stripe.com | 307 | 1324 | 1324 | usable |
| anthropic.com | 301 | 474 | 474 | usable |
| openai.com | 200 | 290 | 528 | usable |
| api.openai.com | 421 | 1793 | 1793 | usable |
| together.ai | fail | 30 | 30 | connection failed before HTTP |
| groq.com | 200 | 688 | 2086 | usable |
| ollama.com | 200 | 606 | 1141 | usable |
| cloudflare.com | 301 | 505 | 505 | usable |
| vercel.com | 200 | 189 | 361 | usable |
| linear.app | 200 | 668 | 969 | usable |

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
