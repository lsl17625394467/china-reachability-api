# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-19T17:32:56.480Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 732 | 3585 | usable |
| gofrantic.com | 200 | 872 | 2614 | usable |
| thecolony.ai | 200 | 702 | 1750 | usable |
| make.fun | 200 | 1451 | 1848 | usable |
| github.com | 200 | 5792 | 12013 | usable |
| api.github.com | 200 | 5579 | 5664 | usable |
| npmjs.com | 301 | 500 | 500 | usable |
| huggingface.co | 200 | 4343 | 6131 | usable |
| x402.org | 200 | 985 | 1541 | usable |
| agentic.market | 200 | 2114 | 2218 | usable |
| api.cdp.coinbase.com | 404 | 1629 | 1629 | usable |
| basescan.org | 403 | 670 | 671 | usable |
| mainnet.base.org | 405 | 259 | 259 | usable |
| solana.com | 429 | 1952 | 2220 | usable |
| stripe.com | 307 | 941 | 941 | usable |
| anthropic.com | 301 | 1359 | 1359 | usable |
| openai.com | 200 | 839 | 1301 | usable |
| api.openai.com | 421 | 1711 | 1711 | usable |
| together.ai | 301 | 706 | 706 | usable |
| groq.com | 200 | 1046 | 1729 | usable |
| ollama.com | 200 | 742 | 1301 | usable |
| cloudflare.com | 301 | 1316 | 1316 | usable |
| vercel.com | 200 | 899 | 12013 | usable |
| linear.app | 200 | 1685 | 2021 | usable |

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
