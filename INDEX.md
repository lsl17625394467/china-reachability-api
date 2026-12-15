# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T21:33:00.039Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 525 | 1038 | usable |
| gofrantic.com | 200 | 798 | 1099 | usable |
| thecolony.ai | 200 | 682 | 1162 | usable |
| make.fun | 200 | 847 | 1063 | usable |
| github.com | 200 | 2336 | 3499 | usable |
| api.github.com | 200 | 299 | 299 | usable |
| npmjs.com | 301 | 542 | 542 | usable |
| huggingface.co | 200 | 2216 | 2989 | usable |
| x402.org | 200 | 812 | 989 | usable |
| agentic.market | 200 | 1483 | 1570 | usable |
| api.cdp.coinbase.com | 404 | 2314 | 2314 | usable |
| basescan.org | 403 | 632 | 632 | usable |
| mainnet.base.org | 405 | 236 | 236 | usable |
| solana.com | 429 | 2270 | 2529 | usable |
| stripe.com | 307 | 559 | 559 | usable |
| anthropic.com | 301 | 457 | 458 | usable |
| openai.com | 200 | 282 | 509 | usable |
| api.openai.com | 421 | 2168 | 2168 | usable |
| together.ai | 200 | 4298 | 5606 | usable |
| groq.com | 200 | 244 | 308 | usable |
| ollama.com | 200 | 557 | 596 | usable |
| cloudflare.com | 301 | 469 | 469 | usable |
| vercel.com | 200 | 261 | 514 | usable |
| linear.app | 200 | 1805 | 2099 | usable |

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
