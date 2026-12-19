# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-19T08:33:05.937Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1556 | 4726 | usable |
| gofrantic.com | 200 | 945 | 1641 | usable |
| thecolony.ai | 200 | 916 | 2684 | usable |
| make.fun | 200 | 1057 | 1554 | usable |
| github.com | 200 | 320 | 12015 | usable |
| api.github.com | 200 | 557 | 557 | usable |
| npmjs.com | 301 | 719 | 719 | usable |
| huggingface.co | 200 | 1519 | 3128 | usable |
| x402.org | 200 | 807 | 2086 | usable |
| agentic.market | 200 | 1730 | 2065 | usable |
| api.cdp.coinbase.com | 404 | 1691 | 1691 | usable |
| basescan.org | 403 | 568 | 946 | usable |
| mainnet.base.org | 405 | 432 | 433 | usable |
| solana.com | 429 | 2827 | 3068 | usable |
| stripe.com | 307 | 445 | 445 | usable |
| anthropic.com | 301 | 458 | 458 | usable |
| openai.com | 200 | 497 | 934 | usable |
| api.openai.com | 421 | 4914 | 4914 | usable |
| together.ai | 200 | 4001 | 8753 | usable |
| groq.com | 200 | 651 | 717 | usable |
| ollama.com | 200 | 1081 | 1517 | usable |
| cloudflare.com | 301 | 478 | 478 | usable |
| vercel.com | 200 | 283 | 541 | usable |
| linear.app | 200 | 696 | 957 | usable |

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
