# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T06:55:28.462Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1047 | 3932 | usable |
| gofrantic.com | 200 | 905 | 1689 | usable |
| thecolony.ai | 200 | 652 | 2558 | usable |
| make.fun | 200 | 754 | 1436 | usable |
| github.com | fail | 12006 | 12006 | connection failed before HTTP |
| api.github.com | 200 | 396 | 790 | usable |
| npmjs.com | 301 | 782 | 782 | usable |
| huggingface.co | fail | 12014 | 12014 | connection failed before HTTP |
| x402.org | 200 | 2348 | 2752 | usable |
| agentic.market | 200 | 1955 | 2362 | usable |
| api.cdp.coinbase.com | fail | 12009 | 12009 | connection failed before HTTP |
| basescan.org | 403 | 2609 | 2609 | usable |
| mainnet.base.org | 405 | 757 | 757 | usable |
| solana.com | fail | 12012 | 12012 | connection failed before HTTP |
| stripe.com | 307 | 976 | 976 | usable |
| anthropic.com | 301 | 772 | 990 | usable |
| openai.com | 200 | 813 | 2365 | usable |
| api.openai.com | fail | 12013 | 12013 | connection failed before HTTP |
| together.ai | 301 | 1311 | 1311 | usable |
| groq.com | 200 | 775 | 2742 | usable |
| ollama.com | 200 | 563 | 745 | usable |
| cloudflare.com | 301 | 681 | 681 | usable |
| vercel.com | 200 | 2599 | 12005 | usable |
| linear.app | 200 | 1115 | 2871 | usable |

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
