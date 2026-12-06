# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T10:31:08.692Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 635 | 936 | usable |
| gofrantic.com | 200 | 900 | 1287 | usable |
| thecolony.ai | 200 | 1720 | 1977 | usable |
| make.fun | 200 | 898 | 1032 | usable |
| github.com | 200 | 776 | 1075 | usable |
| api.github.com | 200 | 765 | 765 | usable |
| npmjs.com | 301 | 679 | 679 | usable |
| huggingface.co | 200 | 1753 | 1942 | usable |
| x402.org | 200 | 733 | 886 | usable |
| agentic.market | 200 | 1743 | 1929 | usable |
| api.cdp.coinbase.com | 404 | 844 | 844 | usable |
| basescan.org | 403 | 669 | 682 | usable |
| mainnet.base.org | 405 | 740 | 740 | usable |
| solana.com | 429 | 685 | 748 | usable |
| stripe.com | 307 | 978 | 978 | usable |
| anthropic.com | fail | 525 | 525 | connection failed before HTTP |
| openai.com | fail | 504 | 504 | connection failed before HTTP |
| api.openai.com | fail | 503 | 503 | connection failed before HTTP |
| together.ai | 301 | 917 | 917 | usable |
| groq.com | 200 | 623 | 751 | usable |
| ollama.com | 200 | 889 | 911 | usable |
| cloudflare.com | 301 | 590 | 590 | usable |
| vercel.com | 200 | 702 | 1040 | usable |
| linear.app | 200 | 1534 | 2054 | usable |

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
