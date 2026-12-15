# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T23:32:54.151Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 527 | 1040 | usable |
| gofrantic.com | 200 | 738 | 980 | usable |
| thecolony.ai | 200 | 708 | 1168 | usable |
| make.fun | 200 | 1065 | 1289 | usable |
| github.com | 200 | 2227 | 3285 | usable |
| api.github.com | 200 | 300 | 300 | usable |
| npmjs.com | 301 | 507 | 507 | usable |
| huggingface.co | 200 | 2172 | 2922 | usable |
| x402.org | 200 | 740 | 899 | usable |
| agentic.market | 200 | 1261 | 1576 | usable |
| api.cdp.coinbase.com | 404 | 2230 | 2230 | usable |
| basescan.org | 403 | 713 | 714 | usable |
| mainnet.base.org | 405 | 225 | 225 | usable |
| solana.com | 429 | 2335 | 2593 | usable |
| stripe.com | 307 | 459 | 459 | usable |
| anthropic.com | 301 | 469 | 470 | usable |
| openai.com | 200 | 301 | 529 | usable |
| api.openai.com | 421 | 2197 | 2197 | usable |
| together.ai | 301 | 595 | 595 | usable |
| groq.com | 200 | 283 | 345 | usable |
| ollama.com | 200 | 549 | 587 | usable |
| cloudflare.com | 301 | 481 | 481 | usable |
| vercel.com | 200 | 270 | 523 | usable |
| linear.app | 200 | 1668 | 1928 | usable |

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
