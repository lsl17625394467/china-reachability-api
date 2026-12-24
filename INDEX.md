# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T15:20:47.657Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 694 | 3464 | usable |
| gofrantic.com | 200 | 792 | 1817 | usable |
| thecolony.ai | 200 | 815 | 2599 | usable |
| make.fun | 200 | 1825 | 2610 | usable |
| github.com | 200 | 803 | 12010 | usable |
| api.github.com | 200 | 300 | 746 | usable |
| npmjs.com | 301 | 754 | 754 | usable |
| huggingface.co | 200 | 2673 | 4271 | usable |
| x402.org | 200 | 744 | 1757 | usable |
| agentic.market | 200 | 1512 | 1655 | usable |
| api.cdp.coinbase.com | 404 | 2371 | 2371 | usable |
| basescan.org | 403 | 607 | 793 | usable |
| mainnet.base.org | 405 | 248 | 248 | usable |
| solana.com | 429 | 4895 | 5136 | usable |
| stripe.com | 307 | 1363 | 1363 | usable |
| anthropic.com | 301 | 2514 | 2656 | usable |
| openai.com | 200 | 381 | 696 | usable |
| api.openai.com | 421 | 2317 | 2317 | usable |
| together.ai | fail | 114 | 114 | connection failed before HTTP |
| groq.com | 200 | 3500 | 8599 | usable |
| ollama.com | 200 | 1018 | 1650 | usable |
| cloudflare.com | 301 | 480 | 480 | usable |
| vercel.com | 200 | 170 | 346 | usable |
| linear.app | 200 | 1589 | 1876 | usable |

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
