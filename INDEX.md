# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2027-01-01T04:41:24.643Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 568 | 1349 | usable |
| gofrantic.com | 200 | 1193 | 1703 | usable |
| thecolony.ai | 200 | 645 | 1286 | usable |
| make.fun | 200 | 696 | 1091 | usable |
| github.com | 200 | 1590 | 3534 | usable |
| api.github.com | 200 | 292 | 292 | usable |
| npmjs.com | 301 | 474 | 474 | usable |
| huggingface.co | 200 | 1158 | 2346 | usable |
| x402.org | 200 | 959 | 1139 | usable |
| agentic.market | 200 | 1787 | 1879 | usable |
| api.cdp.coinbase.com | 404 | 1714 | 1714 | usable |
| basescan.org | 403 | 1304 | 1305 | usable |
| mainnet.base.org | 405 | 235 | 236 | usable |
| solana.com | 429 | 1318 | 2804 | usable |
| stripe.com | 307 | 443 | 443 | usable |
| anthropic.com | 301 | 464 | 464 | usable |
| openai.com | 200 | 287 | 506 | usable |
| api.openai.com | fail | 12014 | 12014 | connection failed before HTTP |
| together.ai | fail | 21 | 21 | connection failed before HTTP |
| groq.com | 200 | 268 | 332 | usable |
| ollama.com | 200 | 917 | 1368 | usable |
| cloudflare.com | 301 | 479 | 479 | usable |
| vercel.com | 200 | 196 | 365 | usable |
| linear.app | 200 | 642 | 937 | usable |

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
