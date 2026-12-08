# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T12:31:54.048Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1535 | 2142 | usable |
| gofrantic.com | 200 | 10794 | 11457 | usable |
| thecolony.ai | 200 | 2176 | 2674 | usable |
| make.fun | 200 | 1543 | 2199 | usable |
| github.com | 200 | 556 | 1421 | usable |
| api.github.com | 200 | 921 | 921 | usable |
| npmjs.com | 403 | 1115 | 1196 | usable |
| huggingface.co | 200 | 983 | 1327 | usable |
| x402.org | 200 | 907 | 1034 | usable |
| agentic.market | 200 | 3446 | 3589 | usable |
| api.cdp.coinbase.com | 404 | 1386 | 1387 | usable |
| basescan.org | 403 | 750 | 834 | usable |
| mainnet.base.org | 405 | 1456 | 1456 | usable |
| solana.com | 429 | 1819 | 2864 | usable |
| stripe.com | 200 | 1779 | 3648 | usable |
| anthropic.com | 200 | 3111 | 3597 | usable |
| openai.com | 200 | 865 | 3285 | usable |
| api.openai.com | 421 | 641 | 641 | usable |
| together.ai | 301 | 4280 | 4281 | usable |
| groq.com | 200 | 5286 | 5598 | usable |
| ollama.com | 200 | 4755 | 4943 | usable |
| cloudflare.com | 301 | 2681 | 2681 | usable |
| vercel.com | 200 | 3309 | 4049 | usable |
| linear.app | 200 | 3669 | 7101 | usable |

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
