# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T20:31:08.375Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1453 | 1734 | usable |
| gofrantic.com | 200 | 629 | 1188 | usable |
| thecolony.ai | 200 | 575 | 740 | usable |
| make.fun | 200 | 518 | 626 | usable |
| github.com | 200 | 361 | 620 | usable |
| api.github.com | 200 | 431 | 431 | usable |
| npmjs.com | 301 | 436 | 436 | usable |
| huggingface.co | 200 | 422 | 531 | usable |
| x402.org | 200 | 515 | 624 | usable |
| agentic.market | 200 | 1106 | 1258 | usable |
| api.cdp.coinbase.com | 404 | 680 | 680 | usable |
| basescan.org | 403 | 431 | 432 | usable |
| mainnet.base.org | 405 | 334 | 334 | usable |
| solana.com | 429 | 269 | 315 | usable |
| stripe.com | 307 | 573 | 573 | usable |
| anthropic.com | 301 | 477 | 477 | usable |
| openai.com | 200 | 383 | 669 | usable |
| api.openai.com | 421 | 352 | 352 | usable |
| together.ai | 301 | 529 | 529 | usable |
| groq.com | 200 | 580 | 685 | usable |
| ollama.com | 200 | 638 | 709 | usable |
| cloudflare.com | 301 | 326 | 326 | usable |
| vercel.com | 200 | 507 | 872 | usable |
| linear.app | 200 | 830 | 1135 | usable |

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
