# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-04T23:31:06.336Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 821 | 1151 | usable |
| gofrantic.com | 200 | 1320 | 1682 | usable |
| thecolony.ai | 200 | 1627 | 1924 | usable |
| make.fun | 200 | 1146 | 1268 | usable |
| github.com | 200 | 1125 | 1614 | usable |
| api.github.com | 200 | 783 | 783 | usable |
| npmjs.com | 301 | 1257 | 1257 | usable |
| huggingface.co | 200 | 1323 | 1519 | usable |
| x402.org | 200 | 1035 | 1211 | usable |
| agentic.market | 200 | 1784 | 1948 | usable |
| api.cdp.coinbase.com | 404 | 1203 | 1203 | usable |
| basescan.org | 403 | 1131 | 1139 | usable |
| mainnet.base.org | 405 | 1223 | 1223 | usable |
| solana.com | 429 | 989 | 1044 | usable |
| stripe.com | 307 | 1074 | 1074 | usable |
| anthropic.com | fail | 815 | 815 | connection failed before HTTP |
| openai.com | fail | 791 | 791 | connection failed before HTTP |
| api.openai.com | fail | 874 | 874 | connection failed before HTTP |
| together.ai | 301 | 1673 | 1674 | usable |
| groq.com | 200 | 1226 | 1363 | usable |
| ollama.com | 200 | 1019 | 1039 | usable |
| cloudflare.com | 301 | 1008 | 1008 | usable |
| vercel.com | 200 | 803 | 1317 | usable |
| linear.app | 200 | 2669 | 3346 | usable |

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
