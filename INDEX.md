# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-02T21:55:28.342Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 766 | 1502 | usable |
| gofrantic.com | 200 | 765 | 1065 | usable |
| thecolony.ai | 200 | 681 | 1081 | usable |
| make.fun | 200 | 794 | 1005 | usable |
| github.com | fail | 0 | 12002 | connection failed before HTTP |
| api.github.com | 200 | 307 | 307 | usable |
| npmjs.com | 301 | 619 | 619 | usable |
| huggingface.co | fail | 12007 | 12007 | connection failed before HTTP |
| x402.org | 200 | 825 | 1009 | usable |
| agentic.market | 200 | 2301 | 2541 | usable |
| api.cdp.coinbase.com | fail | 12002 | 12002 | connection failed before HTTP |
| basescan.org | 403 | 860 | 862 | usable |
| mainnet.base.org | 405 | 225 | 225 | usable |
| solana.com | fail | 12007 | 12007 | connection failed before HTTP |
| stripe.com | 307 | 432 | 432 | usable |
| anthropic.com | 301 | 464 | 464 | usable |
| openai.com | 200 | 269 | 510 | usable |
| api.openai.com | fail | 12015 | 12015 | connection failed before HTTP |
| together.ai | 301 | 636 | 636 | usable |
| groq.com | 200 | 276 | 340 | usable |
| ollama.com | 200 | 866 | 930 | usable |
| cloudflare.com | 301 | 540 | 540 | usable |
| vercel.com | 200 | 561 | 811 | usable |
| linear.app | 200 | 801 | 1158 | usable |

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
