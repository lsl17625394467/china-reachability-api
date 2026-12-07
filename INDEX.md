# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T06:31:15.529Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 359 | 10658 | usable |
| gofrantic.com | 200 | 4508 | 4890 | usable |
| thecolony.ai | 200 | 645 | 3670 | usable |
| make.fun | 200 | 781 | 1976 | usable |
| github.com | 200 | 924 | 12010 | usable |
| api.github.com | 200 | 747 | 747 | usable |
| npmjs.com | 301 | 1752 | 1752 | usable |
| huggingface.co | 200 | 1043 | 6827 | usable |
| x402.org | 200 | 514 | 3673 | usable |
| agentic.market | 200 | 4036 | 9802 | usable |
| api.cdp.coinbase.com | 404 | 1034 | 1034 | usable |
| basescan.org | 403 | 400 | 401 | usable |
| mainnet.base.org | 405 | 321 | 321 | usable |
| solana.com | 429 | 1795 | 2046 | usable |
| stripe.com | 307 | 636 | 636 | usable |
| anthropic.com | fail | 789 | 789 | connection failed before HTTP |
| openai.com | fail | 225 | 225 | connection failed before HTTP |
| api.openai.com | fail | 828 | 828 | connection failed before HTTP |
| together.ai | 301 | 2040 | 2040 | usable |
| groq.com | 200 | 2711 | 8857 | usable |
| ollama.com | 200 | 4837 | 5103 | usable |
| cloudflare.com | 301 | 567 | 567 | usable |
| vercel.com | 200 | 393 | 677 | usable |
| linear.app | 200 | 1568 | 12002 | usable |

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
