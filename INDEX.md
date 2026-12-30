# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T15:41:06.351Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 548 | 2701 | usable |
| gofrantic.com | 200 | 1601 | 2994 | usable |
| thecolony.ai | 200 | 707 | 2604 | usable |
| make.fun | 200 | 849 | 1411 | usable |
| github.com | 200 | 1502 | 12008 | usable |
| api.github.com | 200 | 1434 | 1434 | usable |
| npmjs.com | 301 | 1281 | 1282 | usable |
| huggingface.co | 200 | 1828 | 2206 | usable |
| x402.org | 200 | 694 | 1155 | usable |
| agentic.market | 200 | 1853 | 1988 | usable |
| api.cdp.coinbase.com | 404 | 1512 | 1512 | usable |
| basescan.org | 403 | 731 | 974 | usable |
| mainnet.base.org | 405 | 226 | 226 | usable |
| solana.com | 429 | 2709 | 2717 | usable |
| stripe.com | 307 | 426 | 426 | usable |
| anthropic.com | 301 | 491 | 491 | usable |
| openai.com | 200 | 319 | 532 | usable |
| api.openai.com | 421 | 3120 | 3120 | usable |
| together.ai | 301 | 2189 | 2189 | usable |
| groq.com | 200 | 258 | 323 | usable |
| ollama.com | 200 | 612 | 1076 | usable |
| cloudflare.com | 301 | 646 | 646 | usable |
| vercel.com | 200 | 169 | 337 | usable |
| linear.app | 200 | 946 | 1220 | usable |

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
