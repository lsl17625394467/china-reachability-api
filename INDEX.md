# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T12:31:07.699Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1579 | 2868 | usable |
| gofrantic.com | 200 | 2049 | 2561 | usable |
| thecolony.ai | 200 | 2477 | 4590 | usable |
| make.fun | 200 | 893 | 1110 | usable |
| github.com | 200 | 2109 | 3668 | usable |
| api.github.com | 200 | 1317 | 1317 | usable |
| npmjs.com | 301 | 1172 | 1172 | usable |
| huggingface.co | 200 | 1604 | 2043 | usable |
| x402.org | 200 | 883 | 1206 | usable |
| agentic.market | 200 | 1814 | 2038 | usable |
| api.cdp.coinbase.com | 404 | 1437 | 1438 | usable |
| basescan.org | 403 | 1300 | 1300 | usable |
| mainnet.base.org | 405 | 1061 | 1061 | usable |
| solana.com | 429 | 4822 | 5572 | usable |
| stripe.com | 307 | 1639 | 1639 | usable |
| anthropic.com | fail | 841 | 841 | connection failed before HTTP |
| openai.com | fail | 976 | 976 | connection failed before HTTP |
| api.openai.com | fail | 725 | 725 | connection failed before HTTP |
| together.ai | 301 | 1395 | 1395 | usable |
| groq.com | 200 | 1090 | 2525 | usable |
| ollama.com | 200 | 1827 | 2010 | usable |
| cloudflare.com | 301 | 3688 | 3688 | usable |
| vercel.com | 200 | 2485 | 4799 | usable |
| linear.app | 200 | 1971 | 5699 | usable |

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
