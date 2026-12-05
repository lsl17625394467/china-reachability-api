# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T02:31:19.436Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1381 | 1954 | usable |
| gofrantic.com | 200 | 1500 | 1741 | usable |
| thecolony.ai | 200 | 1909 | 2632 | usable |
| make.fun | 200 | 1146 | 1279 | usable |
| github.com | 200 | 869 | 1328 | usable |
| api.github.com | 200 | 1327 | 1327 | usable |
| npmjs.com | 301 | 1614 | 1615 | usable |
| huggingface.co | 200 | 1109 | 1425 | usable |
| x402.org | 200 | 731 | 844 | usable |
| agentic.market | 200 | 2284 | 2488 | usable |
| api.cdp.coinbase.com | 404 | 1002 | 1002 | usable |
| basescan.org | 403 | 1167 | 1173 | usable |
| mainnet.base.org | 405 | 1584 | 1585 | usable |
| solana.com | 429 | 781 | 786 | usable |
| stripe.com | 307 | 1675 | 1675 | usable |
| anthropic.com | fail | 474 | 474 | connection failed before HTTP |
| openai.com | fail | 378 | 378 | connection failed before HTTP |
| api.openai.com | fail | 1540 | 1540 | connection failed before HTTP |
| together.ai | 200 | 2648 | 3016 | usable |
| groq.com | 200 | 869 | 1345 | usable |
| ollama.com | 200 | 1303 | 1322 | usable |
| cloudflare.com | 200 | 3112 | 4101 | usable |
| vercel.com | 200 | 803 | 1354 | usable |
| linear.app | 200 | 1319 | 2457 | usable |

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
