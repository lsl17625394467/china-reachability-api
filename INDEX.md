# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-29T10:41:33.567Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 522 | 2071 | usable |
| gofrantic.com | 200 | 1013 | 2329 | usable |
| thecolony.ai | 200 | 817 | 1861 | usable |
| make.fun | 200 | 856 | 1304 | usable |
| github.com | fail | 0 | 12005 | connection failed before HTTP |
| api.github.com | 200 | 2302 | 2302 | usable |
| npmjs.com | 301 | 493 | 493 | usable |
| huggingface.co | 200 | 3138 | 7486 | usable |
| x402.org | 200 | 707 | 1244 | usable |
| agentic.market | 200 | 1863 | 1951 | usable |
| api.cdp.coinbase.com | 404 | 3845 | 3845 | usable |
| basescan.org | 403 | 616 | 616 | usable |
| mainnet.base.org | 405 | 551 | 551 | usable |
| solana.com | 429 | 2191 | 3546 | usable |
| stripe.com | 307 | 1723 | 1723 | usable |
| anthropic.com | 301 | 662 | 662 | usable |
| openai.com | 200 | 605 | 795 | usable |
| api.openai.com | 421 | 1703 | 1703 | usable |
| together.ai | fail | 123 | 123 | connection failed before HTTP |
| groq.com | 200 | 1778 | 4354 | usable |
| ollama.com | 200 | 1579 | 1980 | usable |
| cloudflare.com | 301 | 1919 | 1919 | usable |
| vercel.com | 200 | 184 | 369 | usable |
| linear.app | 200 | 1762 | 2046 | usable |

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
