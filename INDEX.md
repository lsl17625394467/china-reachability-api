# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-22T12:20:25.576Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 512 | 2038 | usable |
| gofrantic.com | 200 | 878 | 1619 | usable |
| thecolony.ai | 200 | 821 | 1559 | usable |
| make.fun | 200 | 792 | 1325 | usable |
| github.com | 200 | 396 | 12010 | usable |
| api.github.com | 200 | 509 | 509 | usable |
| npmjs.com | 301 | 474 | 474 | usable |
| huggingface.co | 200 | 2866 | 3470 | usable |
| x402.org | 200 | 1238 | 1536 | usable |
| agentic.market | 200 | 1736 | 2058 | usable |
| api.cdp.coinbase.com | 404 | 2639 | 2639 | usable |
| basescan.org | 403 | 909 | 1182 | usable |
| mainnet.base.org | 405 | 241 | 241 | usable |
| solana.com | 429 | 1386 | 2308 | usable |
| stripe.com | 307 | 890 | 890 | usable |
| anthropic.com | 301 | 660 | 660 | usable |
| openai.com | 200 | 266 | 470 | usable |
| api.openai.com | 421 | 1552 | 1552 | usable |
| together.ai | 301 | 693 | 693 | usable |
| groq.com | 200 | 708 | 1399 | usable |
| ollama.com | 200 | 787 | 1089 | usable |
| cloudflare.com | 301 | 666 | 666 | usable |
| vercel.com | 200 | 730 | 12015 | usable |
| linear.app | 200 | 1782 | 2078 | usable |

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
