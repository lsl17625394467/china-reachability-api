# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-22T13:20:30.159Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 671 | 2291 | usable |
| gofrantic.com | 200 | 784 | 2541 | usable |
| thecolony.ai | 200 | 641 | 2672 | usable |
| make.fun | 200 | 777 | 1668 | usable |
| github.com | 200 | 1641 | 12011 | usable |
| api.github.com | 200 | 371 | 372 | usable |
| npmjs.com | 301 | 498 | 498 | usable |
| huggingface.co | 200 | 1694 | 2791 | usable |
| x402.org | 200 | 767 | 1252 | usable |
| agentic.market | 200 | 1742 | 1880 | usable |
| api.cdp.coinbase.com | 404 | 1283 | 1283 | usable |
| basescan.org | 403 | 1799 | 1802 | usable |
| mainnet.base.org | 405 | 248 | 248 | usable |
| solana.com | 429 | 2126 | 2492 | usable |
| stripe.com | 307 | 3696 | 3696 | usable |
| anthropic.com | 301 | 758 | 758 | usable |
| openai.com | 200 | 293 | 505 | usable |
| api.openai.com | 421 | 1633 | 1633 | usable |
| together.ai | 200 | 3265 | 6341 | usable |
| groq.com | 200 | 1674 | 2142 | usable |
| ollama.com | 200 | 916 | 963 | usable |
| cloudflare.com | 301 | 691 | 691 | usable |
| vercel.com | 200 | 654 | 12009 | usable |
| linear.app | 200 | 882 | 1183 | usable |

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
