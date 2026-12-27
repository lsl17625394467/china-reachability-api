# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-27T20:20:31.550Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 574 | 1127 | usable |
| gofrantic.com | 200 | 758 | 1025 | usable |
| thecolony.ai | 200 | 869 | 1270 | usable |
| make.fun | 200 | 719 | 903 | usable |
| github.com | 200 | 958 | 1476 | usable |
| api.github.com | 200 | 358 | 359 | usable |
| npmjs.com | 301 | 491 | 491 | usable |
| huggingface.co | 200 | 1250 | 1726 | usable |
| x402.org | 200 | 732 | 901 | usable |
| agentic.market | 200 | 1586 | 1913 | usable |
| api.cdp.coinbase.com | 404 | 1346 | 1346 | usable |
| basescan.org | 403 | 644 | 645 | usable |
| mainnet.base.org | 405 | 244 | 244 | usable |
| solana.com | 429 | 1200 | 1366 | usable |
| stripe.com | 307 | 432 | 432 | usable |
| anthropic.com | 301 | 465 | 465 | usable |
| openai.com | 200 | 383 | 595 | usable |
| api.openai.com | 421 | 1021 | 1021 | usable |
| together.ai | 200 | 2492 | 3785 | usable |
| groq.com | 200 | 252 | 316 | usable |
| ollama.com | 200 | 726 | 982 | usable |
| cloudflare.com | 301 | 490 | 490 | usable |
| vercel.com | 200 | 164 | 332 | usable |
| linear.app | 200 | 646 | 929 | usable |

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
