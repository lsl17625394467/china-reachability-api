# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T19:32:49.225Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 504 | 1118 | usable |
| gofrantic.com | 200 | 969 | 1197 | usable |
| thecolony.ai | 200 | 674 | 1320 | usable |
| make.fun | 200 | 688 | 865 | usable |
| github.com | 200 | 356 | 1075 | usable |
| api.github.com | 200 | 320 | 320 | usable |
| npmjs.com | 301 | 450 | 450 | usable |
| huggingface.co | 200 | 1459 | 1955 | usable |
| x402.org | 200 | 773 | 945 | usable |
| agentic.market | 200 | 1961 | 2055 | usable |
| api.cdp.coinbase.com | 404 | 1521 | 1522 | usable |
| basescan.org | 403 | 979 | 981 | usable |
| mainnet.base.org | 405 | 235 | 235 | usable |
| solana.com | 429 | 1528 | 1560 | usable |
| stripe.com | 307 | 460 | 460 | usable |
| anthropic.com | 301 | 464 | 464 | usable |
| openai.com | 200 | 294 | 519 | usable |
| api.openai.com | 421 | 1471 | 1471 | usable |
| together.ai | 301 | 651 | 651 | usable |
| groq.com | 200 | 265 | 329 | usable |
| ollama.com | 200 | 603 | 872 | usable |
| cloudflare.com | 301 | 482 | 482 | usable |
| vercel.com | 200 | 318 | 584 | usable |
| linear.app | 200 | 660 | 925 | usable |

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
