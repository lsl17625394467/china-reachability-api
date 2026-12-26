# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-26T03:20:34.371Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 528 | 1312 | usable |
| gofrantic.com | 200 | 844 | 1495 | usable |
| thecolony.ai | 200 | 1000 | 1397 | usable |
| make.fun | 200 | 796 | 1256 | usable |
| github.com | 200 | 447 | 7189 | usable |
| api.github.com | 200 | 688 | 689 | usable |
| npmjs.com | 301 | 656 | 656 | usable |
| huggingface.co | 200 | 2675 | 7989 | usable |
| x402.org | 200 | 756 | 1074 | usable |
| agentic.market | 200 | 1644 | 1777 | usable |
| api.cdp.coinbase.com | 404 | 1921 | 1921 | usable |
| basescan.org | 403 | 559 | 561 | usable |
| mainnet.base.org | 405 | 234 | 234 | usable |
| solana.com | 429 | 2112 | 2318 | usable |
| stripe.com | 307 | 439 | 439 | usable |
| anthropic.com | 301 | 456 | 456 | usable |
| openai.com | 200 | 289 | 499 | usable |
| api.openai.com | 421 | 2817 | 2818 | usable |
| together.ai | 301 | 678 | 678 | usable |
| groq.com | 200 | 280 | 343 | usable |
| ollama.com | 200 | 718 | 999 | usable |
| cloudflare.com | 301 | 448 | 448 | usable |
| vercel.com | 200 | 184 | 359 | usable |
| linear.app | 200 | 641 | 923 | usable |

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
