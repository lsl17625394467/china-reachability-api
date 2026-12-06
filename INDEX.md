# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T08:31:09.052Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1919 | 5219 | usable |
| gofrantic.com | 200 | 1794 | 3159 | usable |
| thecolony.ai | 200 | 1522 | 3223 | usable |
| make.fun | 200 | 1678 | 2224 | usable |
| github.com | 200 | 2405 | 4722 | usable |
| api.github.com | 200 | 2311 | 2311 | usable |
| npmjs.com | 301 | 1185 | 1185 | usable |
| huggingface.co | 200 | 1514 | 3263 | usable |
| x402.org | 200 | 1313 | 2224 | usable |
| agentic.market | 200 | 2177 | 3258 | usable |
| api.cdp.coinbase.com | 404 | 1446 | 1446 | usable |
| basescan.org | 403 | 1206 | 1447 | usable |
| mainnet.base.org | 405 | 1599 | 1600 | usable |
| solana.com | 429 | 2822 | 4057 | usable |
| stripe.com | 307 | 3658 | 3658 | usable |
| anthropic.com | fail | 2245 | 2245 | connection failed before HTTP |
| openai.com | fail | 1201 | 1201 | connection failed before HTTP |
| api.openai.com | fail | 1437 | 1437 | connection failed before HTTP |
| together.ai | 301 | 2576 | 2577 | usable |
| groq.com | 200 | 2327 | 2722 | usable |
| ollama.com | 200 | 2309 | 2500 | usable |
| cloudflare.com | 301 | 3679 | 3679 | usable |
| vercel.com | 200 | 3059 | 9973 | usable |
| linear.app | 200 | 2968 | 7660 | usable |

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
