# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-19T03:32:51.607Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 546 | 1743 | usable |
| gofrantic.com | 200 | 955 | 1428 | usable |
| thecolony.ai | 200 | 668 | 1633 | usable |
| make.fun | 200 | 788 | 1127 | usable |
| github.com | 200 | 269 | 4594 | usable |
| api.github.com | 200 | 500 | 500 | usable |
| npmjs.com | 301 | 776 | 776 | usable |
| huggingface.co | 200 | 1683 | 2439 | usable |
| x402.org | 200 | 1013 | 1334 | usable |
| agentic.market | 200 | 1796 | 2130 | usable |
| api.cdp.coinbase.com | 404 | 2036 | 2036 | usable |
| basescan.org | 403 | 638 | 639 | usable |
| mainnet.base.org | 405 | 263 | 263 | usable |
| solana.com | 429 | 1485 | 1758 | usable |
| stripe.com | 307 | 452 | 452 | usable |
| anthropic.com | 301 | 494 | 1118 | usable |
| openai.com | 200 | 303 | 516 | usable |
| api.openai.com | 421 | 1427 | 1427 | usable |
| together.ai | 301 | 637 | 1238 | usable |
| groq.com | 200 | 556 | 619 | usable |
| ollama.com | 200 | 546 | 844 | usable |
| cloudflare.com | 301 | 480 | 480 | usable |
| vercel.com | 200 | 282 | 538 | usable |
| linear.app | 200 | 895 | 1191 | usable |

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
