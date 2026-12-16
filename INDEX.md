# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T18:32:59.667Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 532 | 1223 | usable |
| gofrantic.com | 200 | 911 | 1528 | usable |
| thecolony.ai | 200 | 570 | 1114 | usable |
| make.fun | 200 | 765 | 1144 | usable |
| github.com | 200 | 300 | 1762 | usable |
| api.github.com | 200 | 325 | 325 | usable |
| npmjs.com | 301 | 570 | 570 | usable |
| huggingface.co | 200 | 2225 | 2631 | usable |
| x402.org | 200 | 913 | 1076 | usable |
| agentic.market | 200 | 1620 | 1712 | usable |
| api.cdp.coinbase.com | 404 | 2351 | 2351 | usable |
| basescan.org | 403 | 721 | 723 | usable |
| mainnet.base.org | 405 | 244 | 244 | usable |
| solana.com | fail | 12015 | 12015 | connection failed before HTTP |
| stripe.com | 307 | 470 | 470 | usable |
| anthropic.com | 301 | 667 | 667 | usable |
| openai.com | 200 | 280 | 505 | usable |
| api.openai.com | 421 | 2171 | 2171 | usable |
| together.ai | 200 | 4490 | 5749 | usable |
| groq.com | 200 | 272 | 336 | usable |
| ollama.com | 200 | 583 | 840 | usable |
| cloudflare.com | 301 | 640 | 640 | usable |
| vercel.com | 200 | 479 | 740 | usable |
| linear.app | 200 | 775 | 1057 | usable |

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
