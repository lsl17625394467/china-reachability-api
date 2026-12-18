# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T13:33:11.234Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 609 | 4438 | usable |
| gofrantic.com | 200 | 1238 | 2021 | usable |
| thecolony.ai | 200 | 1115 | 3526 | usable |
| make.fun | 200 | 1357 | 2121 | usable |
| github.com | 200 | 3946 | 9250 | usable |
| api.github.com | 200 | 1405 | 1405 | usable |
| npmjs.com | 301 | 1257 | 1257 | usable |
| huggingface.co | 200 | 2973 | 4545 | usable |
| x402.org | 200 | 1136 | 3374 | usable |
| agentic.market | 200 | 1696 | 1789 | usable |
| api.cdp.coinbase.com | 404 | 6327 | 6327 | usable |
| basescan.org | 403 | 1718 | 1718 | usable |
| mainnet.base.org | 405 | 228 | 228 | usable |
| solana.com | fail | 12001 | 12001 | connection failed before HTTP |
| stripe.com | 307 | 1523 | 1523 | usable |
| anthropic.com | 301 | 1406 | 2448 | usable |
| openai.com | 200 | 283 | 507 | usable |
| api.openai.com | 421 | 3387 | 3387 | usable |
| together.ai | 301 | 2197 | 2197 | usable |
| groq.com | 200 | 780 | 1238 | usable |
| ollama.com | 200 | 817 | 1347 | usable |
| cloudflare.com | 301 | 2599 | 3172 | usable |
| vercel.com | 200 | 639 | 12005 | usable |
| linear.app | 200 | 819 | 1120 | usable |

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
