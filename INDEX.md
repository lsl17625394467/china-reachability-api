# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-28T01:20:26.488Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 527 | 1060 | usable |
| gofrantic.com | 200 | 926 | 1221 | usable |
| thecolony.ai | 200 | 2764 | 3110 | usable |
| make.fun | 200 | 769 | 974 | usable |
| github.com | 200 | 312 | 947 | usable |
| api.github.com | 200 | 366 | 367 | usable |
| npmjs.com | 301 | 468 | 468 | usable |
| huggingface.co | 200 | 1314 | 1579 | usable |
| x402.org | 200 | 506 | 667 | usable |
| agentic.market | 200 | 1523 | 1849 | usable |
| api.cdp.coinbase.com | 404 | 1226 | 1226 | usable |
| basescan.org | 403 | 641 | 642 | usable |
| mainnet.base.org | 405 | 251 | 251 | usable |
| solana.com | 429 | 1445 | 1607 | usable |
| stripe.com | 307 | 451 | 451 | usable |
| anthropic.com | 301 | 509 | 510 | usable |
| openai.com | 200 | 278 | 519 | usable |
| api.openai.com | 421 | 1072 | 1072 | usable |
| together.ai | 301 | 651 | 651 | usable |
| groq.com | 200 | 352 | 416 | usable |
| ollama.com | 200 | 539 | 782 | usable |
| cloudflare.com | 301 | 471 | 471 | usable |
| vercel.com | 200 | 175 | 349 | usable |
| linear.app | 200 | 624 | 920 | usable |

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
