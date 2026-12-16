# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T06:33:11.959Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1269 | 3471 | usable |
| gofrantic.com | 200 | 1354 | 2349 | usable |
| thecolony.ai | 200 | 1080 | 3406 | usable |
| make.fun | 200 | 1115 | 1570 | usable |
| github.com | 200 | 2537 | 7677 | usable |
| api.github.com | 200 | 797 | 797 | usable |
| npmjs.com | 301 | 2618 | 2618 | usable |
| huggingface.co | 200 | 6878 | 9103 | usable |
| x402.org | 200 | 695 | 1403 | usable |
| agentic.market | 200 | 2344 | 2661 | usable |
| api.cdp.coinbase.com | 404 | 3115 | 3115 | usable |
| basescan.org | 403 | 1029 | 1030 | usable |
| mainnet.base.org | 405 | 256 | 256 | usable |
| solana.com | fail | 12006 | 12006 | connection failed before HTTP |
| stripe.com | 307 | 1977 | 1977 | usable |
| anthropic.com | 301 | 1068 | 1068 | usable |
| openai.com | 200 | 301 | 563 | usable |
| api.openai.com | 421 | 5766 | 5766 | usable |
| together.ai | 301 | 1398 | 1398 | usable |
| groq.com | 200 | 970 | 2634 | usable |
| ollama.com | 200 | 925 | 4602 | usable |
| cloudflare.com | 301 | 1226 | 2665 | usable |
| vercel.com | 200 | 733 | 12016 | usable |
| linear.app | 200 | 846 | 1104 | usable |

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
