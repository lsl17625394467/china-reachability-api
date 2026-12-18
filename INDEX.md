# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T17:33:07.559Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 687 | 2150 | usable |
| gofrantic.com | 200 | 685 | 2128 | usable |
| thecolony.ai | 200 | 1579 | 2578 | usable |
| make.fun | 200 | 1141 | 1612 | usable |
| github.com | 200 | 270 | 12003 | usable |
| api.github.com | 200 | 318 | 319 | usable |
| npmjs.com | 301 | 589 | 589 | usable |
| huggingface.co | 200 | 1942 | 2916 | usable |
| x402.org | 200 | 780 | 1502 | usable |
| agentic.market | 200 | 1784 | 1881 | usable |
| api.cdp.coinbase.com | 404 | 1699 | 1699 | usable |
| basescan.org | 403 | 1702 | 1702 | usable |
| mainnet.base.org | 405 | 526 | 526 | usable |
| solana.com | 429 | 1867 | 2858 | usable |
| stripe.com | 307 | 836 | 836 | usable |
| anthropic.com | 301 | 478 | 479 | usable |
| openai.com | 200 | 453 | 872 | usable |
| api.openai.com | 421 | 2360 | 2360 | usable |
| together.ai | fail | 118 | 118 | connection failed before HTTP |
| groq.com | 200 | 894 | 1473 | usable |
| ollama.com | 200 | 625 | 2449 | usable |
| cloudflare.com | 301 | 1077 | 1643 | usable |
| vercel.com | 200 | 1097 | 12007 | usable |
| linear.app | 200 | 691 | 1209 | usable |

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
