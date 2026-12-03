# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T07:31:03.016Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 788 | 2471 | usable |
| gofrantic.com | 200 | 1371 | 1645 | usable |
| thecolony.ai | 200 | 3374 | 4065 | usable |
| make.fun | 200 | 1003 | 1154 | usable |
| github.com | 200 | 976 | 2112 | usable |
| api.github.com | 200 | 759 | 759 | usable |
| npmjs.com | 301 | 920 | 920 | usable |
| huggingface.co | 200 | 793 | 1015 | usable |
| x402.org | 200 | 861 | 1386 | usable |
| agentic.market | 200 | 1784 | 1958 | usable |
| api.cdp.coinbase.com | 404 | 919 | 919 | usable |
| basescan.org | 403 | 2345 | 2352 | usable |
| mainnet.base.org | 405 | 804 | 804 | usable |
| solana.com | 429 | 3417 | 3724 | usable |
| stripe.com | 307 | 3277 | 3277 | usable |
| anthropic.com | 200 | 2547 | 4285 | usable |
| openai.com | 200 | 258 | 508 | usable |
| api.openai.com | fail | 653 | 653 | connection failed before HTTP |
| together.ai | 200 | 2664 | 11266 | usable |
| groq.com | 200 | 254 | 316 | usable |
| ollama.com | 200 | 737 | 792 | usable |
| cloudflare.com | 200 | 1416 | 6129 | usable |
| vercel.com | 200 | 254 | 510 | usable |
| linear.app | 200 | 769 | 1101 | usable |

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
