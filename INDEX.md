# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T08:41:23.085Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 564 | 3316 | usable |
| gofrantic.com | 200 | 981 | 2094 | usable |
| thecolony.ai | 200 | 2233 | 4369 | usable |
| make.fun | 200 | 809 | 1232 | usable |
| github.com | 200 | 414 | 12015 | usable |
| api.github.com | 200 | 2152 | 2153 | usable |
| npmjs.com | 301 | 525 | 525 | usable |
| huggingface.co | 200 | 2381 | 3961 | usable |
| x402.org | 200 | 753 | 1203 | usable |
| agentic.market | 200 | 1822 | 1916 | usable |
| api.cdp.coinbase.com | 404 | 1825 | 1825 | usable |
| basescan.org | 403 | 928 | 929 | usable |
| mainnet.base.org | 405 | 239 | 239 | usable |
| solana.com | 429 | 2844 | 3356 | usable |
| stripe.com | 307 | 1275 | 1275 | usable |
| anthropic.com | 301 | 497 | 498 | usable |
| openai.com | 200 | 295 | 509 | usable |
| api.openai.com | 421 | 2753 | 2754 | usable |
| together.ai | fail | 117 | 117 | connection failed before HTTP |
| groq.com | 200 | 717 | 2179 | usable |
| ollama.com | 200 | 611 | 954 | usable |
| cloudflare.com | 301 | 457 | 457 | usable |
| vercel.com | 200 | 185 | 357 | usable |
| linear.app | 200 | 1097 | 1378 | usable |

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
