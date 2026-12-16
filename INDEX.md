# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T16:33:15.196Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 670 | 2003 | usable |
| gofrantic.com | 200 | 2586 | 3805 | usable |
| thecolony.ai | 200 | 914 | 2794 | usable |
| make.fun | 200 | 1224 | 2246 | usable |
| github.com | 200 | 419 | 12011 | usable |
| api.github.com | 200 | 903 | 1049 | usable |
| npmjs.com | 301 | 466 | 466 | usable |
| huggingface.co | 200 | 3770 | 11218 | usable |
| x402.org | 200 | 1316 | 1926 | usable |
| agentic.market | 200 | 1889 | 2163 | usable |
| api.cdp.coinbase.com | 404 | 2256 | 2256 | usable |
| basescan.org | 403 | 1544 | 1545 | usable |
| mainnet.base.org | 405 | 238 | 238 | usable |
| solana.com | 429 | 1798 | 2294 | usable |
| stripe.com | 307 | 1397 | 1397 | usable |
| anthropic.com | 301 | 480 | 480 | usable |
| openai.com | 200 | 780 | 1660 | usable |
| api.openai.com | 421 | 2171 | 2171 | usable |
| together.ai | fail | 123 | 123 | connection failed before HTTP |
| groq.com | 200 | 952 | 1867 | usable |
| ollama.com | 200 | 1138 | 1787 | usable |
| cloudflare.com | 301 | 481 | 481 | usable |
| vercel.com | 200 | 968 | 12010 | usable |
| linear.app | 200 | 1496 | 2100 | usable |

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
