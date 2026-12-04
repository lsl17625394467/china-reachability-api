# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T04:31:05.887Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2313 | 4861 | usable |
| gofrantic.com | 200 | 2268 | 3510 | usable |
| thecolony.ai | 200 | 1308 | 2323 | usable |
| make.fun | 200 | 1711 | 2132 | usable |
| github.com | 200 | 2169 | 3271 | usable |
| api.github.com | 200 | 1593 | 1593 | usable |
| npmjs.com | 301 | 1176 | 1176 | usable |
| huggingface.co | 200 | 2511 | 3565 | usable |
| x402.org | 200 | 1940 | 2530 | usable |
| agentic.market | 200 | 2273 | 3843 | usable |
| api.cdp.coinbase.com | 404 | 2337 | 2337 | usable |
| basescan.org | 403 | 2875 | 2894 | usable |
| mainnet.base.org | 405 | 997 | 997 | usable |
| solana.com | 429 | 1287 | 1325 | usable |
| stripe.com | 307 | 4577 | 4577 | usable |
| anthropic.com | fail | 791 | 791 | connection failed before HTTP |
| openai.com | fail | 788 | 788 | connection failed before HTTP |
| api.openai.com | fail | 744 | 744 | connection failed before HTTP |
| together.ai | 301 | 1227 | 1227 | usable |
| groq.com | 200 | 1584 | 1739 | usable |
| ollama.com | 200 | 1478 | 1760 | usable |
| cloudflare.com | 301 | 1775 | 1775 | usable |
| vercel.com | 200 | 2280 | 4245 | usable |
| linear.app | 200 | 2847 | 6045 | usable |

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
