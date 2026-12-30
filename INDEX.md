# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T01:41:14.811Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 553 | 1276 | usable |
| gofrantic.com | 200 | 858 | 1165 | usable |
| thecolony.ai | 200 | 655 | 1299 | usable |
| make.fun | 200 | 1028 | 1226 | usable |
| github.com | 200 | 257 | 584 | usable |
| api.github.com | 200 | 337 | 337 | usable |
| npmjs.com | 301 | 491 | 491 | usable |
| huggingface.co | 200 | 2257 | 4616 | usable |
| x402.org | 200 | 728 | 892 | usable |
| agentic.market | 200 | 1748 | 1877 | usable |
| api.cdp.coinbase.com | 404 | 2209 | 2210 | usable |
| basescan.org | 403 | 544 | 545 | usable |
| mainnet.base.org | 405 | 246 | 246 | usable |
| solana.com | 429 | 3388 | 4700 | usable |
| stripe.com | 307 | 450 | 450 | usable |
| anthropic.com | 301 | 512 | 512 | usable |
| openai.com | 200 | 291 | 502 | usable |
| api.openai.com | 421 | 1897 | 1898 | usable |
| together.ai | 200 | 4116 | 5541 | usable |
| groq.com | 200 | 274 | 339 | usable |
| ollama.com | 200 | 709 | 839 | usable |
| cloudflare.com | 301 | 471 | 472 | usable |
| vercel.com | 200 | 180 | 350 | usable |
| linear.app | 200 | 901 | 1202 | usable |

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
