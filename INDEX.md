# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T17:31:08.345Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 462 | 734 | usable |
| gofrantic.com | 200 | 620 | 824 | usable |
| thecolony.ai | 200 | 1777 | 2054 | usable |
| make.fun | 200 | 1585 | 1722 | usable |
| github.com | 200 | 5322 | 5466 | usable |
| api.github.com | 200 | 1436 | 1436 | usable |
| npmjs.com | 301 | 380 | 381 | usable |
| huggingface.co | 200 | 479 | 589 | usable |
| x402.org | 200 | 525 | 732 | usable |
| agentic.market | 200 | 1230 | 1384 | usable |
| api.cdp.coinbase.com | 404 | 570 | 570 | usable |
| basescan.org | 403 | 394 | 395 | usable |
| mainnet.base.org | 405 | 405 | 405 | usable |
| solana.com | 429 | 341 | 395 | usable |
| stripe.com | 307 | 549 | 549 | usable |
| anthropic.com | 301 | 320 | 320 | usable |
| openai.com | 200 | 509 | 846 | usable |
| api.openai.com | 421 | 344 | 344 | usable |
| together.ai | 301 | 588 | 588 | usable |
| groq.com | 200 | 689 | 837 | usable |
| ollama.com | 200 | 956 | 992 | usable |
| cloudflare.com | 301 | 486 | 486 | usable |
| vercel.com | 200 | 464 | 813 | usable |
| linear.app | 200 | 888 | 1202 | usable |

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
