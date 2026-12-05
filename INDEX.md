# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T07:31:06.622Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1521 | 2185 | usable |
| gofrantic.com | 200 | 1383 | 1808 | usable |
| thecolony.ai | 200 | 5698 | 6268 | usable |
| make.fun | 200 | 2631 | 2767 | usable |
| github.com | 200 | 2157 | 3392 | usable |
| api.github.com | 200 | 958 | 958 | usable |
| npmjs.com | 301 | 1814 | 1814 | usable |
| huggingface.co | 200 | 850 | 1310 | usable |
| x402.org | 200 | 2288 | 2654 | usable |
| agentic.market | 200 | 1776 | 2023 | usable |
| api.cdp.coinbase.com | 404 | 1299 | 1299 | usable |
| basescan.org | 403 | 750 | 756 | usable |
| mainnet.base.org | 405 | 2865 | 2865 | usable |
| solana.com | 429 | 963 | 963 | usable |
| stripe.com | 307 | 2171 | 2171 | usable |
| anthropic.com | fail | 851 | 851 | connection failed before HTTP |
| openai.com | fail | 978 | 978 | connection failed before HTTP |
| api.openai.com | fail | 551 | 551 | connection failed before HTTP |
| together.ai | 301 | 1073 | 1073 | usable |
| groq.com | 200 | 723 | 932 | usable |
| ollama.com | 200 | 1206 | 1270 | usable |
| cloudflare.com | 301 | 696 | 696 | usable |
| vercel.com | 200 | 1023 | 1786 | usable |
| linear.app | 200 | 1261 | 2868 | usable |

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
