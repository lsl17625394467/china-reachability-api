# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T22:41:15.068Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 524 | 1049 | usable |
| gofrantic.com | 200 | 1006 | 1234 | usable |
| thecolony.ai | 200 | 639 | 1050 | usable |
| make.fun | 200 | 734 | 928 | usable |
| github.com | 200 | 913 | 1189 | usable |
| api.github.com | 200 | 303 | 303 | usable |
| npmjs.com | 301 | 483 | 483 | usable |
| huggingface.co | 200 | 658 | 826 | usable |
| x402.org | 200 | 749 | 910 | usable |
| agentic.market | 200 | 758 | 850 | usable |
| api.cdp.coinbase.com | fail | 12007 | 12007 | connection failed before HTTP |
| basescan.org | 403 | 614 | 615 | usable |
| mainnet.base.org | 405 | 228 | 229 | usable |
| solana.com | fail | 12003 | 12003 | connection failed before HTTP |
| stripe.com | 307 | 987 | 987 | usable |
| anthropic.com | 301 | 477 | 477 | usable |
| openai.com | 200 | 279 | 490 | usable |
| api.openai.com | fail | 12009 | 12009 | connection failed before HTTP |
| together.ai | 301 | 692 | 693 | usable |
| groq.com | 200 | 505 | 570 | usable |
| ollama.com | 200 | 571 | 823 | usable |
| cloudflare.com | 301 | 500 | 500 | usable |
| vercel.com | 200 | 175 | 350 | usable |
| linear.app | 200 | 1587 | 1883 | usable |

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
