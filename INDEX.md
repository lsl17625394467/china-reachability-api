# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T22:31:37.168Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | fail | 3845 | 3845 | connection failed before HTTP |
| gofrantic.com | 200 | 4059 | 4268 | usable |
| thecolony.ai | 200 | 5206 | 5418 | usable |
| make.fun | 200 | 5277 | 5466 | usable |
| github.com | fail | 4690 | 4690 | connection failed before HTTP |
| api.github.com | fail | 4946 | 4946 | connection failed before HTTP |
| npmjs.com | 301 | 356 | 356 | usable |
| huggingface.co | 200 | 457 | 567 | usable |
| x402.org | 200 | 475 | 582 | usable |
| agentic.market | 200 | 1010 | 1149 | usable |
| api.cdp.coinbase.com | 404 | 954 | 954 | usable |
| basescan.org | 403 | 441 | 442 | usable |
| mainnet.base.org | 405 | 397 | 397 | usable |
| solana.com | 429 | 239 | 275 | usable |
| stripe.com | 200 | 599 | 1451 | usable |
| anthropic.com | 200 | 752 | 938 | usable |
| openai.com | 200 | 439 | 780 | usable |
| api.openai.com | 421 | 462 | 462 | usable |
| together.ai | 200 | 1888 | 2068 | usable |
| groq.com | fail | 4477 | 4477 | connection failed before HTTP |
| ollama.com | 200 | 4355 | 4426 | usable |
| cloudflare.com | 301 | 3804 | 3804 | usable |
| vercel.com | 200 | 4651 | 4918 | usable |
| linear.app | fail | 5001 | 5001 | connection failed before HTTP |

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
