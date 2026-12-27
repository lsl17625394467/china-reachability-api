# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-27T21:20:30.177Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 570 | 1149 | usable |
| gofrantic.com | 200 | 823 | 1129 | usable |
| thecolony.ai | 200 | 1376 | 1785 | usable |
| make.fun | 200 | 976 | 1174 | usable |
| github.com | 200 | 2857 | 3773 | usable |
| api.github.com | 200 | 296 | 296 | usable |
| npmjs.com | 301 | 461 | 462 | usable |
| huggingface.co | 200 | 1344 | 1838 | usable |
| x402.org | 200 | 516 | 694 | usable |
| agentic.market | 200 | 1740 | 1835 | usable |
| api.cdp.coinbase.com | 404 | 1269 | 1269 | usable |
| basescan.org | 403 | 728 | 729 | usable |
| mainnet.base.org | 405 | 246 | 246 | usable |
| solana.com | 429 | 1233 | 1394 | usable |
| stripe.com | 307 | 493 | 493 | usable |
| anthropic.com | 301 | 470 | 470 | usable |
| openai.com | 200 | 274 | 485 | usable |
| api.openai.com | 421 | 1037 | 1038 | usable |
| together.ai | 301 | 1797 | 1797 | usable |
| groq.com | 200 | 286 | 351 | usable |
| ollama.com | 200 | 765 | 1040 | usable |
| cloudflare.com | 301 | 507 | 507 | usable |
| vercel.com | 200 | 178 | 348 | usable |
| linear.app | 200 | 989 | 1295 | usable |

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
