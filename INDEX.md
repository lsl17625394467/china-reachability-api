# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T09:41:14.870Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 529 | 1726 | usable |
| gofrantic.com | 200 | 792 | 1559 | usable |
| thecolony.ai | 200 | 1012 | 2080 | usable |
| make.fun | 200 | 982 | 1363 | usable |
| github.com | 200 | 346 | 12006 | usable |
| api.github.com | 200 | 345 | 345 | usable |
| npmjs.com | 301 | 1049 | 1049 | usable |
| huggingface.co | 200 | 3344 | 4506 | usable |
| x402.org | 200 | 767 | 1572 | usable |
| agentic.market | 200 | 1640 | 1959 | usable |
| api.cdp.coinbase.com | 404 | 3682 | 3682 | usable |
| basescan.org | 403 | 651 | 651 | usable |
| mainnet.base.org | 405 | 231 | 231 | usable |
| solana.com | 429 | 1452 | 1468 | usable |
| stripe.com | 307 | 1890 | 1890 | usable |
| anthropic.com | 301 | 462 | 1069 | usable |
| openai.com | 200 | 276 | 519 | usable |
| api.openai.com | 421 | 1129 | 1129 | usable |
| together.ai | 200 | 3149 | 7875 | usable |
| groq.com | 200 | 969 | 3730 | usable |
| ollama.com | 200 | 782 | 1287 | usable |
| cloudflare.com | 301 | 519 | 519 | usable |
| vercel.com | 200 | 211 | 396 | usable |
| linear.app | 200 | 642 | 939 | usable |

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
