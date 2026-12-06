# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T11:31:06.583Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 622 | 923 | usable |
| gofrantic.com | 200 | 912 | 1278 | usable |
| thecolony.ai | 200 | 870 | 1146 | usable |
| make.fun | 200 | 817 | 954 | usable |
| github.com | 200 | 736 | 1022 | usable |
| api.github.com | 200 | 651 | 652 | usable |
| npmjs.com | 301 | 613 | 614 | usable |
| huggingface.co | 200 | 981 | 1187 | usable |
| x402.org | 200 | 623 | 777 | usable |
| agentic.market | 200 | 1739 | 1913 | usable |
| api.cdp.coinbase.com | 404 | 847 | 847 | usable |
| basescan.org | 403 | 603 | 614 | usable |
| mainnet.base.org | 405 | 583 | 583 | usable |
| solana.com | 429 | 561 | 623 | usable |
| stripe.com | 307 | 884 | 884 | usable |
| anthropic.com | fail | 471 | 471 | connection failed before HTTP |
| openai.com | fail | 444 | 444 | connection failed before HTTP |
| api.openai.com | fail | 420 | 420 | connection failed before HTTP |
| together.ai | 301 | 870 | 870 | usable |
| groq.com | 200 | 948 | 1111 | usable |
| ollama.com | 200 | 826 | 830 | usable |
| cloudflare.com | 301 | 594 | 594 | usable |
| vercel.com | 200 | 628 | 966 | usable |
| linear.app | 200 | 1338 | 1728 | usable |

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
