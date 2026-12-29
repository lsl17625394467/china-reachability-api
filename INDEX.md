# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-29T14:41:11.522Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 873 | 2738 | usable |
| gofrantic.com | 200 | 1039 | 2894 | usable |
| thecolony.ai | 200 | 1554 | 3341 | usable |
| make.fun | 200 | 1189 | 1682 | usable |
| github.com | 200 | 477 | 12015 | usable |
| api.github.com | 200 | 347 | 348 | usable |
| npmjs.com | 301 | 674 | 675 | usable |
| huggingface.co | 200 | 2195 | 8246 | usable |
| x402.org | 200 | 977 | 1954 | usable |
| agentic.market | 200 | 1766 | 1850 | usable |
| api.cdp.coinbase.com | 404 | 1977 | 1977 | usable |
| basescan.org | 403 | 631 | 874 | usable |
| mainnet.base.org | 405 | 248 | 248 | usable |
| solana.com | 429 | 2564 | 2983 | usable |
| stripe.com | 307 | 463 | 463 | usable |
| anthropic.com | 301 | 1002 | 1002 | usable |
| openai.com | 200 | 314 | 526 | usable |
| api.openai.com | 421 | 2764 | 2764 | usable |
| together.ai | 301 | 1608 | 1608 | usable |
| groq.com | 200 | 274 | 339 | usable |
| ollama.com | 200 | 1193 | 1618 | usable |
| cloudflare.com | 301 | 692 | 692 | usable |
| vercel.com | 200 | 214 | 400 | usable |
| linear.app | 200 | 907 | 1206 | usable |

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
