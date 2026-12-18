# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T12:32:57.741Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1114 | 3048 | usable |
| gofrantic.com | 200 | 1054 | 1943 | usable |
| thecolony.ai | 200 | 675 | 2701 | usable |
| make.fun | 200 | 752 | 1136 | usable |
| github.com | 200 | 392 | 12008 | usable |
| api.github.com | 200 | 499 | 499 | usable |
| npmjs.com | 301 | 1077 | 1078 | usable |
| huggingface.co | 200 | 5003 | 6635 | usable |
| x402.org | 200 | 983 | 1481 | usable |
| agentic.market | 200 | 2786 | 2881 | usable |
| api.cdp.coinbase.com | 404 | 1439 | 1439 | usable |
| basescan.org | 403 | 1036 | 1037 | usable |
| mainnet.base.org | 405 | 234 | 234 | usable |
| solana.com | 429 | 3748 | 3748 | usable |
| stripe.com | 307 | 1915 | 1915 | usable |
| anthropic.com | 301 | 467 | 467 | usable |
| openai.com | 200 | 303 | 525 | usable |
| api.openai.com | 421 | 3230 | 3230 | usable |
| together.ai | 301 | 719 | 719 | usable |
| groq.com | 200 | 1189 | 2593 | usable |
| ollama.com | 200 | 715 | 1272 | usable |
| cloudflare.com | 301 | 1275 | 1275 | usable |
| vercel.com | 200 | 896 | 12004 | usable |
| linear.app | 200 | 646 | 925 | usable |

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
