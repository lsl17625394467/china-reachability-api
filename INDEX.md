# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T14:33:08.073Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1157 | 4408 | usable |
| gofrantic.com | 200 | 1677 | 2737 | usable |
| thecolony.ai | 200 | 1485 | 3330 | usable |
| make.fun | 200 | 873 | 1646 | usable |
| github.com | 200 | 473 | 12011 | usable |
| api.github.com | 200 | 323 | 323 | usable |
| npmjs.com | 301 | 790 | 790 | usable |
| huggingface.co | fail | 12003 | 12003 | connection failed before HTTP |
| x402.org | 200 | 1338 | 2084 | usable |
| agentic.market | 200 | 1497 | 1816 | usable |
| api.cdp.coinbase.com | 404 | 6366 | 6366 | usable |
| basescan.org | 403 | 1428 | 1429 | usable |
| mainnet.base.org | 405 | 250 | 250 | usable |
| solana.com | 429 | 2699 | 2699 | usable |
| stripe.com | 307 | 909 | 910 | usable |
| anthropic.com | 301 | 488 | 488 | usable |
| openai.com | 200 | 293 | 553 | usable |
| api.openai.com | 421 | 2449 | 2449 | usable |
| together.ai | 301 | 1247 | 1247 | usable |
| groq.com | 200 | 1101 | 1630 | usable |
| ollama.com | 200 | 729 | 1364 | usable |
| cloudflare.com | 301 | 700 | 700 | usable |
| vercel.com | 200 | 978 | 12010 | usable |
| linear.app | 200 | 714 | 992 | usable |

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
