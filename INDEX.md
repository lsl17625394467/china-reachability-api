# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T03:33:03.170Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 751 | 3010 | usable |
| gofrantic.com | 200 | 965 | 1419 | usable |
| thecolony.ai | 200 | 1047 | 2478 | usable |
| make.fun | 200 | 772 | 1018 | usable |
| github.com | 200 | 2746 | 4888 | usable |
| api.github.com | 200 | 349 | 349 | usable |
| npmjs.com | 301 | 1202 | 1202 | usable |
| huggingface.co | 200 | 2189 | 5504 | usable |
| x402.org | 200 | 1141 | 1489 | usable |
| agentic.market | 200 | 1047 | 1312 | usable |
| api.cdp.coinbase.com | 404 | 1376 | 1376 | usable |
| basescan.org | 403 | 1200 | 1201 | usable |
| mainnet.base.org | 405 | 219 | 219 | usable |
| solana.com | 429 | 2257 | 2443 | usable |
| stripe.com | 307 | 1369 | 1369 | usable |
| anthropic.com | 301 | 1478 | 1479 | usable |
| openai.com | 200 | 292 | 516 | usable |
| api.openai.com | 421 | 2113 | 2113 | usable |
| together.ai | 200 | 5371 | 6756 | usable |
| groq.com | 200 | 729 | 1196 | usable |
| ollama.com | 200 | 706 | 746 | usable |
| cloudflare.com | 301 | 510 | 510 | usable |
| vercel.com | 200 | 857 | 12005 | usable |
| linear.app | 200 | 929 | 1213 | usable |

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
