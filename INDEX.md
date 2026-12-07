# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T20:31:08.415Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 302 | 2512 | usable |
| gofrantic.com | 200 | 745 | 1624 | usable |
| thecolony.ai | 200 | 599 | 2135 | usable |
| make.fun | 200 | 506 | 1052 | usable |
| github.com | 200 | 446 | 3459 | usable |
| api.github.com | 200 | 733 | 733 | usable |
| npmjs.com | 301 | 307 | 307 | usable |
| huggingface.co | 200 | 417 | 893 | usable |
| x402.org | 200 | 552 | 872 | usable |
| agentic.market | 200 | 1367 | 1541 | usable |
| api.cdp.coinbase.com | 404 | 559 | 559 | usable |
| basescan.org | 403 | 360 | 360 | usable |
| mainnet.base.org | 405 | 254 | 254 | usable |
| solana.com | 429 | 277 | 310 | usable |
| stripe.com | 307 | 607 | 607 | usable |
| anthropic.com | fail | 223 | 223 | connection failed before HTTP |
| openai.com | fail | 229 | 229 | connection failed before HTTP |
| api.openai.com | fail | 232 | 232 | connection failed before HTTP |
| together.ai | 301 | 648 | 648 | usable |
| groq.com | 200 | 640 | 976 | usable |
| ollama.com | 200 | 1260 | 1328 | usable |
| cloudflare.com | 301 | 354 | 354 | usable |
| vercel.com | 200 | 436 | 2693 | usable |
| linear.app | 200 | 789 | 4881 | usable |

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
