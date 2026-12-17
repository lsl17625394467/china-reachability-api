# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-17T14:32:56.798Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 679 | 2412 | usable |
| gofrantic.com | 200 | 1140 | 2009 | usable |
| thecolony.ai | 200 | 748 | 1738 | usable |
| make.fun | 200 | 11823 | 12011 | usable |
| github.com | 200 | 326 | 12008 | usable |
| api.github.com | 200 | 303 | 303 | usable |
| npmjs.com | 301 | 493 | 494 | usable |
| huggingface.co | 200 | 1432 | 2686 | usable |
| x402.org | 200 | 743 | 1502 | usable |
| agentic.market | 200 | 3631 | 5428 | usable |
| api.cdp.coinbase.com | 404 | 1205 | 1205 | usable |
| basescan.org | 403 | 1940 | 2217 | usable |
| mainnet.base.org | 405 | 803 | 803 | usable |
| solana.com | 429 | 1725 | 2204 | usable |
| stripe.com | 307 | 436 | 436 | usable |
| anthropic.com | 301 | 1228 | 1408 | usable |
| openai.com | 200 | 723 | 1500 | usable |
| api.openai.com | 421 | 3009 | 3009 | usable |
| together.ai | 200 | 2658 | 5132 | usable |
| groq.com | 200 | 265 | 329 | usable |
| ollama.com | 200 | 2982 | 3332 | usable |
| cloudflare.com | 301 | 485 | 485 | usable |
| vercel.com | 200 | 303 | 558 | usable |
| linear.app | 200 | 1256 | 1846 | usable |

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
