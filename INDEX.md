# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T13:20:45.860Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 581 | 3285 | usable |
| gofrantic.com | 200 | 1108 | 2169 | usable |
| thecolony.ai | 200 | 750 | 2621 | usable |
| make.fun | 200 | 943 | 1145 | usable |
| github.com | 200 | 701 | 12022 | usable |
| api.github.com | 200 | 451 | 452 | usable |
| npmjs.com | 301 | 1054 | 1054 | usable |
| huggingface.co | 200 | 4648 | 6157 | usable |
| x402.org | 200 | 718 | 1442 | usable |
| agentic.market | 200 | 1846 | 1986 | usable |
| api.cdp.coinbase.com | 404 | 2901 | 2901 | usable |
| basescan.org | 403 | 753 | 1623 | usable |
| mainnet.base.org | 405 | 239 | 239 | usable |
| solana.com | fail | 12012 | 12012 | connection failed before HTTP |
| stripe.com | 307 | 429 | 429 | usable |
| anthropic.com | 301 | 473 | 473 | usable |
| openai.com | 200 | 275 | 487 | usable |
| api.openai.com | fail | 12001 | 12001 | connection failed before HTTP |
| together.ai | 200 | 4636 | 8848 | usable |
| groq.com | 200 | 568 | 634 | usable |
| ollama.com | 200 | 783 | 1835 | usable |
| cloudflare.com | 301 | 482 | 482 | usable |
| vercel.com | 200 | 191 | 360 | usable |
| linear.app | 200 | 798 | 1093 | usable |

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
