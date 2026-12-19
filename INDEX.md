# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-19T13:32:59.548Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1088 | 3133 | usable |
| gofrantic.com | 200 | 1085 | 1787 | usable |
| thecolony.ai | 200 | 728 | 2451 | usable |
| make.fun | 200 | 938 | 1502 | usable |
| github.com | 200 | 648 | 12012 | usable |
| api.github.com | 200 | 791 | 791 | usable |
| npmjs.com | 301 | 795 | 795 | usable |
| huggingface.co | 200 | 3147 | 4646 | usable |
| x402.org | 200 | 757 | 1937 | usable |
| agentic.market | 200 | 1751 | 1844 | usable |
| api.cdp.coinbase.com | 404 | 1574 | 1574 | usable |
| basescan.org | 403 | 745 | 745 | usable |
| mainnet.base.org | 405 | 259 | 259 | usable |
| solana.com | 429 | 5328 | 5623 | usable |
| stripe.com | 307 | 854 | 854 | usable |
| anthropic.com | 301 | 854 | 854 | usable |
| openai.com | 200 | 305 | 524 | usable |
| api.openai.com | 421 | 3297 | 3297 | usable |
| together.ai | 301 | 902 | 902 | usable |
| groq.com | 200 | 706 | 1311 | usable |
| ollama.com | 200 | 758 | 1243 | usable |
| cloudflare.com | 301 | 501 | 501 | usable |
| vercel.com | 200 | 1962 | 12005 | usable |
| linear.app | 200 | 981 | 1277 | usable |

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
