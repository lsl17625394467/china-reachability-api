# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T21:20:33.053Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 525 | 1017 | usable |
| gofrantic.com | 200 | 751 | 989 | usable |
| thecolony.ai | 200 | 856 | 1350 | usable |
| make.fun | 200 | 887 | 1050 | usable |
| github.com | 200 | 341 | 850 | usable |
| api.github.com | 200 | 2185 | 2185 | usable |
| npmjs.com | 301 | 493 | 493 | usable |
| huggingface.co | 200 | 1794 | 2329 | usable |
| x402.org | 200 | 496 | 668 | usable |
| agentic.market | 200 | 1402 | 1705 | usable |
| api.cdp.coinbase.com | 404 | 1946 | 1946 | usable |
| basescan.org | 403 | 691 | 692 | usable |
| mainnet.base.org | 405 | 225 | 225 | usable |
| solana.com | 429 | 1671 | 1796 | usable |
| stripe.com | 307 | 433 | 433 | usable |
| anthropic.com | 301 | 445 | 446 | usable |
| openai.com | 200 | 270 | 481 | usable |
| api.openai.com | 421 | 1968 | 1968 | usable |
| together.ai | 200 | 3579 | 4538 | usable |
| groq.com | 200 | 263 | 329 | usable |
| ollama.com | 200 | 646 | 950 | usable |
| cloudflare.com | 301 | 486 | 486 | usable |
| vercel.com | 200 | 211 | 376 | usable |
| linear.app | 200 | 676 | 976 | usable |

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
