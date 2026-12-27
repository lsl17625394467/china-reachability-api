# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-27T14:20:56.782Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 533 | 1716 | usable |
| gofrantic.com | 200 | 879 | 2129 | usable |
| thecolony.ai | 200 | 848 | 2167 | usable |
| make.fun | 200 | 1135 | 1644 | usable |
| github.com | 200 | 2163 | 3820 | usable |
| api.github.com | 200 | 912 | 913 | usable |
| npmjs.com | 301 | 814 | 814 | usable |
| huggingface.co | 200 | 8963 | 10436 | usable |
| x402.org | 200 | 556 | 1158 | usable |
| agentic.market | 200 | 1530 | 1627 | usable |
| api.cdp.coinbase.com | 404 | 2552 | 2552 | usable |
| basescan.org | 403 | 914 | 1170 | usable |
| mainnet.base.org | 405 | 260 | 260 | usable |
| solana.com | 429 | 4381 | 4441 | usable |
| stripe.com | 307 | 437 | 437 | usable |
| anthropic.com | 301 | 1312 | 1313 | usable |
| openai.com | 200 | 278 | 483 | usable |
| api.openai.com | 421 | 3820 | 3820 | usable |
| together.ai | 200 | 7159 | 11086 | usable |
| groq.com | 200 | 279 | 343 | usable |
| ollama.com | 200 | 1122 | 1575 | usable |
| cloudflare.com | 301 | 469 | 469 | usable |
| vercel.com | 200 | 209 | 385 | usable |
| linear.app | 200 | 960 | 1239 | usable |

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
