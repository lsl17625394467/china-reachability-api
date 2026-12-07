# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T12:31:23.410Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 330 | 477 | usable |
| gofrantic.com | 200 | 711 | 1016 | usable |
| thecolony.ai | 200 | 921 | 1071 | usable |
| make.fun | 200 | 971 | 1006 | usable |
| github.com | 200 | 391 | 579 | usable |
| api.github.com | 200 | 372 | 372 | usable |
| npmjs.com | 301 | 824 | 824 | usable |
| huggingface.co | 200 | 723 | 798 | usable |
| x402.org | 200 | 596 | 670 | usable |
| agentic.market | 200 | 1580 | 1690 | usable |
| api.cdp.coinbase.com | 404 | 1058 | 1107 | usable |
| basescan.org | 403 | 681 | 687 | usable |
| mainnet.base.org | 405 | 286 | 287 | usable |
| solana.com | 429 | 355 | 391 | usable |
| stripe.com | 200 | 694 | 848 | usable |
| anthropic.com | fail | 4834 | 4834 | connection failed before HTTP |
| openai.com | fail | 4077 | 4077 | connection failed before HTTP |
| api.openai.com | fail | 4802 | 4802 | connection failed before HTTP |
| together.ai | 200 | 873 | 1022 | usable |
| groq.com | 200 | 290 | 359 | usable |
| ollama.com | 200 | 1174 | 1210 | usable |
| cloudflare.com | 301 | 5071 | 5072 | usable |
| vercel.com | 200 | 297 | 478 | usable |
| linear.app | 200 | 674 | 901 | usable |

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
