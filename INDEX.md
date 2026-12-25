# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T14:20:59.946Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 4160 | 7838 | usable |
| gofrantic.com | 200 | 1091 | 2997 | usable |
| thecolony.ai | 200 | 3259 | 5765 | usable |
| make.fun | 200 | 1358 | 1988 | usable |
| github.com | fail | 0 | 12014 | connection failed before HTTP |
| api.github.com | 200 | 4607 | 4744 | usable |
| npmjs.com | 301 | 889 | 889 | usable |
| huggingface.co | fail | 12004 | 12004 | connection failed before HTTP |
| x402.org | 200 | 1730 | 2558 | usable |
| agentic.market | 200 | 2547 | 2865 | usable |
| api.cdp.coinbase.com | 404 | 2804 | 2804 | usable |
| basescan.org | 403 | 1568 | 1729 | usable |
| mainnet.base.org | 405 | 238 | 238 | usable |
| solana.com | 429 | 2844 | 5405 | usable |
| stripe.com | 307 | 495 | 495 | usable |
| anthropic.com | 301 | 648 | 648 | usable |
| openai.com | 200 | 270 | 515 | usable |
| api.openai.com | 421 | 2864 | 2864 | usable |
| together.ai | 301 | 914 | 914 | usable |
| groq.com | 200 | 269 | 334 | usable |
| ollama.com | 200 | 595 | 1097 | usable |
| cloudflare.com | 301 | 653 | 653 | usable |
| vercel.com | 200 | 189 | 357 | usable |
| linear.app | 200 | 675 | 936 | usable |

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
