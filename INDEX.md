# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T18:31:14.146Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 583 | 867 | usable |
| gofrantic.com | 200 | 885 | 1454 | usable |
| thecolony.ai | 200 | 2026 | 2287 | usable |
| make.fun | 200 | 791 | 923 | usable |
| github.com | 200 | 696 | 986 | usable |
| api.github.com | 200 | 667 | 667 | usable |
| npmjs.com | 301 | 578 | 578 | usable |
| huggingface.co | 200 | 641 | 827 | usable |
| x402.org | 200 | 600 | 758 | usable |
| agentic.market | 200 | 1239 | 1476 | usable |
| api.cdp.coinbase.com | 404 | 812 | 812 | usable |
| basescan.org | 403 | 614 | 623 | usable |
| mainnet.base.org | 405 | 570 | 570 | usable |
| solana.com | 429 | 601 | 661 | usable |
| stripe.com | 307 | 875 | 875 | usable |
| anthropic.com | fail | 480 | 480 | connection failed before HTTP |
| openai.com | fail | 448 | 448 | connection failed before HTTP |
| api.openai.com | fail | 446 | 446 | connection failed before HTTP |
| together.ai | 200 | 1473 | 1804 | usable |
| groq.com | 200 | 836 | 960 | usable |
| ollama.com | 200 | 796 | 818 | usable |
| cloudflare.com | 200 | 1344 | 1764 | usable |
| vercel.com | 200 | 607 | 947 | usable |
| linear.app | 200 | 1871 | 2247 | usable |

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
