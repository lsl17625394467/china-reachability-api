# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-28T19:41:27.259Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 532 | 1025 | usable |
| gofrantic.com | 200 | 663 | 922 | usable |
| thecolony.ai | 200 | 777 | 1268 | usable |
| make.fun | 200 | 701 | 882 | usable |
| github.com | fail | 18 | 18 | connection failed before HTTP |
| api.github.com | 200 | 311 | 311 | usable |
| npmjs.com | 301 | 477 | 477 | usable |
| huggingface.co | 200 | 3502 | 4551 | usable |
| x402.org | 200 | 564 | 725 | usable |
| agentic.market | 200 | 1814 | 1909 | usable |
| api.cdp.coinbase.com | 404 | 3099 | 3099 | usable |
| basescan.org | 403 | 718 | 718 | usable |
| mainnet.base.org | 405 | 256 | 256 | usable |
| solana.com | fail | 12007 | 12007 | connection failed before HTTP |
| stripe.com | 307 | 458 | 458 | usable |
| anthropic.com | 301 | 467 | 467 | usable |
| openai.com | 200 | 298 | 507 | usable |
| api.openai.com | fail | 12015 | 12015 | connection failed before HTTP |
| together.ai | 301 | 626 | 626 | usable |
| groq.com | 200 | 254 | 318 | usable |
| ollama.com | 200 | 550 | 800 | usable |
| cloudflare.com | 301 | 466 | 466 | usable |
| vercel.com | 200 | 189 | 365 | usable |
| linear.app | 200 | 1706 | 1962 | usable |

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
