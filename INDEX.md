# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T17:20:28.321Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1061 | 3711 | usable |
| gofrantic.com | 200 | 927 | 1501 | usable |
| thecolony.ai | 200 | 1111 | 2443 | usable |
| make.fun | 200 | 1397 | 1900 | usable |
| github.com | 200 | 352 | 11348 | usable |
| api.github.com | 200 | 326 | 326 | usable |
| npmjs.com | 301 | 797 | 797 | usable |
| huggingface.co | 200 | 3676 | 4872 | usable |
| x402.org | 200 | 738 | 1462 | usable |
| agentic.market | 200 | 1533 | 1633 | usable |
| api.cdp.coinbase.com | 404 | 2285 | 2286 | usable |
| basescan.org | 403 | 1200 | 1478 | usable |
| mainnet.base.org | 405 | 538 | 538 | usable |
| solana.com | 429 | 2362 | 2614 | usable |
| stripe.com | 307 | 1442 | 1442 | usable |
| anthropic.com | 301 | 641 | 872 | usable |
| openai.com | 200 | 582 | 1048 | usable |
| api.openai.com | 421 | 2206 | 2206 | usable |
| together.ai | 301 | 704 | 704 | usable |
| groq.com | 200 | 1032 | 5945 | usable |
| ollama.com | 200 | 924 | 1125 | usable |
| cloudflare.com | 301 | 726 | 726 | usable |
| vercel.com | 200 | 1578 | 12015 | usable |
| linear.app | 200 | 903 | 1181 | usable |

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
