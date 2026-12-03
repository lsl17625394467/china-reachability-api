# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T22:31:03.669Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1006 | 1793 | usable |
| gofrantic.com | 200 | 1267 | 1810 | usable |
| thecolony.ai | 200 | 1233 | 1824 | usable |
| make.fun | 200 | 1201 | 1521 | usable |
| github.com | 200 | 1076 | 1875 | usable |
| api.github.com | 200 | 1051 | 1051 | usable |
| npmjs.com | 301 | 928 | 928 | usable |
| huggingface.co | 200 | 1088 | 1503 | usable |
| x402.org | 200 | 1011 | 1376 | usable |
| agentic.market | 200 | 1989 | 2455 | usable |
| api.cdp.coinbase.com | 404 | 1185 | 1185 | usable |
| basescan.org | 403 | 968 | 968 | usable |
| mainnet.base.org | 405 | 920 | 920 | usable |
| solana.com | 429 | 936 | 1100 | usable |
| stripe.com | 307 | 1222 | 1222 | usable |
| anthropic.com | fail | 746 | 746 | connection failed before HTTP |
| openai.com | fail | 738 | 738 | connection failed before HTTP |
| api.openai.com | fail | 740 | 741 | connection failed before HTTP |
| together.ai | 301 | 1213 | 1213 | usable |
| groq.com | 200 | 1269 | 1549 | usable |
| ollama.com | 200 | 1827 | 1872 | usable |
| cloudflare.com | 301 | 910 | 910 | usable |
| vercel.com | 200 | 1004 | 1926 | usable |
| linear.app | 200 | 1625 | 2659 | usable |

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
