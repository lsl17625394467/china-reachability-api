# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T11:31:19.685Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 741 | 1404 | usable |
| gofrantic.com | 200 | 1111 | 2043 | usable |
| thecolony.ai | 200 | 855 | 1358 | usable |
| make.fun | 200 | 930 | 1151 | usable |
| github.com | 200 | 1826 | 2453 | usable |
| api.github.com | 200 | 3080 | 3080 | usable |
| npmjs.com | 301 | 1748 | 1748 | usable |
| huggingface.co | 200 | 910 | 1239 | usable |
| x402.org | 200 | 1840 | 2135 | usable |
| agentic.market | 200 | 2034 | 2328 | usable |
| api.cdp.coinbase.com | 404 | 1724 | 1724 | usable |
| basescan.org | 403 | 1015 | 1015 | usable |
| mainnet.base.org | 405 | 930 | 930 | usable |
| solana.com | 429 | 1209 | 1983 | usable |
| stripe.com | 307 | 2023 | 2023 | usable |
| anthropic.com | fail | 647 | 647 | connection failed before HTTP |
| openai.com | fail | 2218 | 2218 | connection failed before HTTP |
| api.openai.com | fail | 1054 | 1054 | connection failed before HTTP |
| together.ai | 200 | 3809 | 5733 | usable |
| groq.com | 200 | 1538 | 1793 | usable |
| ollama.com | 200 | 2444 | 2828 | usable |
| cloudflare.com | 301 | 714 | 1040 | usable |
| vercel.com | 200 | 1068 | 1999 | usable |
| linear.app | 200 | 1959 | 5205 | usable |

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
