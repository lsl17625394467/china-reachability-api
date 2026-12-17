# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-17T22:32:46.652Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 649 | 1098 | usable |
| gofrantic.com | 200 | 641 | 842 | usable |
| thecolony.ai | 200 | 613 | 1008 | usable |
| make.fun | 200 | 925 | 1103 | usable |
| github.com | 200 | 285 | 699 | usable |
| api.github.com | 200 | 349 | 349 | usable |
| npmjs.com | 301 | 454 | 454 | usable |
| huggingface.co | 200 | 796 | 1057 | usable |
| x402.org | 200 | 533 | 694 | usable |
| agentic.market | 200 | 1249 | 1567 | usable |
| api.cdp.coinbase.com | 404 | 1099 | 1099 | usable |
| basescan.org | 403 | 714 | 715 | usable |
| mainnet.base.org | 405 | 222 | 222 | usable |
| solana.com | 429 | 1027 | 1044 | usable |
| stripe.com | 307 | 437 | 437 | usable |
| anthropic.com | 301 | 476 | 476 | usable |
| openai.com | 200 | 267 | 494 | usable |
| api.openai.com | 421 | 886 | 886 | usable |
| together.ai | 301 | 595 | 595 | usable |
| groq.com | 200 | 273 | 337 | usable |
| ollama.com | 200 | 543 | 783 | usable |
| cloudflare.com | 301 | 472 | 472 | usable |
| vercel.com | 200 | 266 | 521 | usable |
| linear.app | 200 | 1746 | 2008 | usable |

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
