# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T15:32:58.137Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1419 | 4191 | usable |
| gofrantic.com | 200 | 1031 | 1747 | usable |
| thecolony.ai | 200 | 656 | 1800 | usable |
| make.fun | 200 | 1102 | 2188 | usable |
| github.com | 200 | 520 | 12002 | usable |
| api.github.com | 200 | 1420 | 1420 | usable |
| npmjs.com | 301 | 1122 | 1122 | usable |
| huggingface.co | 200 | 2888 | 10179 | usable |
| x402.org | 200 | 1256 | 1744 | usable |
| agentic.market | 200 | 1469 | 1789 | usable |
| api.cdp.coinbase.com | fail | 12005 | 12005 | connection failed before HTTP |
| basescan.org | 403 | 1952 | 1953 | usable |
| mainnet.base.org | 405 | 232 | 232 | usable |
| solana.com | 429 | 2814 | 3575 | usable |
| stripe.com | 307 | 1125 | 1125 | usable |
| anthropic.com | 301 | 1919 | 1919 | usable |
| openai.com | 200 | 312 | 522 | usable |
| api.openai.com | 421 | 2691 | 2691 | usable |
| together.ai | 301 | 1744 | 1744 | usable |
| groq.com | 200 | 963 | 1734 | usable |
| ollama.com | 200 | 587 | 1110 | usable |
| cloudflare.com | 301 | 615 | 615 | usable |
| vercel.com | 200 | 2754 | 12013 | usable |
| linear.app | 200 | 649 | 909 | usable |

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
