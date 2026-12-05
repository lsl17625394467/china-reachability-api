# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T14:31:38.607Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1464 | 2602 | usable |
| gofrantic.com | 200 | 1179 | 2234 | usable |
| thecolony.ai | 200 | 2639 | 3056 | usable |
| make.fun | 200 | 1313 | 1784 | usable |
| github.com | 200 | 1464 | 2324 | usable |
| api.github.com | 200 | 933 | 933 | usable |
| npmjs.com | 301 | 1001 | 1001 | usable |
| huggingface.co | 200 | 1129 | 1611 | usable |
| x402.org | 200 | 1140 | 1459 | usable |
| agentic.market | 200 | 2738 | 3519 | usable |
| api.cdp.coinbase.com | 404 | 1297 | 1297 | usable |
| basescan.org | 403 | 2158 | 2159 | usable |
| mainnet.base.org | 405 | 917 | 917 | usable |
| solana.com | 429 | 2070 | 2166 | usable |
| stripe.com | 307 | 883 | 883 | usable |
| anthropic.com | fail | 1228 | 1228 | connection failed before HTTP |
| openai.com | fail | 705 | 705 | connection failed before HTTP |
| api.openai.com | fail | 1375 | 1375 | connection failed before HTTP |
| together.ai | 200 | 4337 | 6060 | usable |
| groq.com | 200 | 2833 | 3026 | usable |
| ollama.com | 200 | 1576 | 1586 | usable |
| cloudflare.com | 200 | 2857 | 7367 | usable |
| vercel.com | 200 | 912 | 3160 | usable |
| linear.app | 200 | 5100 | 9555 | usable |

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
