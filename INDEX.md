# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T10:31:06.743Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1274 | 2729 | usable |
| gofrantic.com | 200 | 1852 | 2897 | usable |
| thecolony.ai | 200 | 2217 | 3314 | usable |
| make.fun | 200 | 2661 | 3296 | usable |
| github.com | 200 | 1107 | 2892 | usable |
| api.github.com | 200 | 1836 | 1836 | usable |
| npmjs.com | 301 | 2001 | 2001 | usable |
| huggingface.co | 200 | 1234 | 2629 | usable |
| x402.org | 200 | 993 | 1382 | usable |
| agentic.market | 200 | 2747 | 3399 | usable |
| api.cdp.coinbase.com | 404 | 1200 | 1200 | usable |
| basescan.org | 403 | 1105 | 1106 | usable |
| mainnet.base.org | 405 | 2000 | 2000 | usable |
| solana.com | 429 | 1027 | 1257 | usable |
| stripe.com | 307 | 1335 | 1335 | usable |
| anthropic.com | fail | 1151 | 1151 | connection failed before HTTP |
| openai.com | fail | 812 | 812 | connection failed before HTTP |
| api.openai.com | fail | 1774 | 1774 | connection failed before HTTP |
| together.ai | 301 | 1790 | 1790 | usable |
| groq.com | 200 | 1243 | 1417 | usable |
| ollama.com | 200 | 1867 | 2135 | usable |
| cloudflare.com | 301 | 957 | 957 | usable |
| vercel.com | 200 | 4275 | 7275 | usable |
| linear.app | 200 | 1921 | 4813 | usable |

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
