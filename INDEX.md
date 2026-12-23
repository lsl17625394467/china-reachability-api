# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T08:20:25.105Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 910 | 3178 | usable |
| gofrantic.com | 200 | 790 | 1596 | usable |
| thecolony.ai | 200 | 951 | 2304 | usable |
| make.fun | 200 | 1890 | 2352 | usable |
| github.com | 200 | 328 | 8649 | usable |
| api.github.com | 200 | 513 | 513 | usable |
| npmjs.com | 301 | 527 | 527 | usable |
| huggingface.co | 200 | 1297 | 2403 | usable |
| x402.org | 200 | 590 | 1325 | usable |
| agentic.market | 200 | 1800 | 1897 | usable |
| api.cdp.coinbase.com | 404 | 1960 | 1961 | usable |
| basescan.org | 403 | 536 | 1218 | usable |
| mainnet.base.org | 405 | 229 | 230 | usable |
| solana.com | 429 | 2596 | 3165 | usable |
| stripe.com | 307 | 2368 | 2368 | usable |
| anthropic.com | 301 | 501 | 501 | usable |
| openai.com | 200 | 286 | 493 | usable |
| api.openai.com | 421 | 1301 | 1301 | usable |
| together.ai | 301 | 5897 | 5897 | usable |
| groq.com | 200 | 694 | 1327 | usable |
| ollama.com | 200 | 554 | 1022 | usable |
| cloudflare.com | 301 | 672 | 672 | usable |
| vercel.com | 200 | 953 | 12015 | usable |
| linear.app | 200 | 633 | 914 | usable |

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
