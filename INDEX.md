# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T13:31:33.061Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1026 | 1621 | usable |
| gofrantic.com | 200 | 1147 | 1598 | usable |
| thecolony.ai | 200 | 1535 | 1915 | usable |
| make.fun | 200 | 1292 | 1479 | usable |
| github.com | 200 | 1406 | 2672 | usable |
| api.github.com | 200 | 1942 | 1942 | usable |
| npmjs.com | 301 | 946 | 946 | usable |
| huggingface.co | 200 | 1359 | 2039 | usable |
| x402.org | 200 | 962 | 1225 | usable |
| agentic.market | 200 | 2054 | 2275 | usable |
| api.cdp.coinbase.com | 404 | 787 | 787 | usable |
| basescan.org | 403 | 1061 | 1061 | usable |
| mainnet.base.org | 405 | 801 | 801 | usable |
| solana.com | 429 | 987 | 1477 | usable |
| stripe.com | 307 | 1068 | 1068 | usable |
| anthropic.com | 301 | 1031 | 1031 | usable |
| openai.com | 200 | 855 | 1885 | usable |
| api.openai.com | 421 | 805 | 805 | usable |
| together.ai | fail | 5001 | 5001 | connection failed before HTTP |
| groq.com | fail | 5001 | 5001 | connection failed before HTTP |
| ollama.com | 200 | 1301 | 1388 | usable |
| cloudflare.com | 200 | 4740 | 6616 | usable |
| vercel.com | 200 | 1927 | 3913 | usable |
| linear.app | 200 | 1413 | 2858 | usable |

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
