# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T01:31:06.463Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 839 | 1128 | usable |
| gofrantic.com | 200 | 1067 | 1394 | usable |
| thecolony.ai | 200 | 823 | 1094 | usable |
| make.fun | 200 | 833 | 962 | usable |
| github.com | 200 | 694 | 997 | usable |
| api.github.com | 200 | 678 | 678 | usable |
| npmjs.com | 301 | 574 | 574 | usable |
| huggingface.co | 200 | 598 | 770 | usable |
| x402.org | 200 | 644 | 802 | usable |
| agentic.market | 200 | 1756 | 1926 | usable |
| api.cdp.coinbase.com | 404 | 879 | 879 | usable |
| basescan.org | 403 | 591 | 603 | usable |
| mainnet.base.org | 405 | 553 | 553 | usable |
| solana.com | 429 | 773 | 844 | usable |
| stripe.com | 307 | 893 | 893 | usable |
| anthropic.com | fail | 456 | 456 | connection failed before HTTP |
| openai.com | fail | 434 | 434 | connection failed before HTTP |
| api.openai.com | fail | 474 | 474 | connection failed before HTTP |
| together.ai | 301 | 847 | 847 | usable |
| groq.com | 200 | 834 | 955 | usable |
| ollama.com | 200 | 858 | 878 | usable |
| cloudflare.com | 301 | 545 | 545 | usable |
| vercel.com | 200 | 587 | 927 | usable |
| linear.app | 200 | 1246 | 1628 | usable |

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
