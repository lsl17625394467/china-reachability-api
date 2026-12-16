# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T22:32:53.207Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 533 | 1045 | usable |
| gofrantic.com | 200 | 800 | 1065 | usable |
| thecolony.ai | 200 | 654 | 1077 | usable |
| make.fun | 200 | 812 | 1013 | usable |
| github.com | 200 | 296 | 706 | usable |
| api.github.com | 200 | 1850 | 1850 | usable |
| npmjs.com | 301 | 476 | 476 | usable |
| huggingface.co | 200 | 2395 | 2871 | usable |
| x402.org | 200 | 786 | 953 | usable |
| agentic.market | 200 | 1248 | 1566 | usable |
| api.cdp.coinbase.com | 404 | 2272 | 2272 | usable |
| basescan.org | 403 | 547 | 549 | usable |
| mainnet.base.org | 405 | 241 | 241 | usable |
| solana.com | 429 | 2090 | 2304 | usable |
| stripe.com | 307 | 442 | 442 | usable |
| anthropic.com | 301 | 498 | 498 | usable |
| openai.com | 200 | 268 | 490 | usable |
| api.openai.com | 421 | 1941 | 1941 | usable |
| together.ai | 301 | 735 | 735 | usable |
| groq.com | 200 | 262 | 325 | usable |
| ollama.com | 200 | 576 | 830 | usable |
| cloudflare.com | 301 | 470 | 471 | usable |
| vercel.com | 200 | 275 | 527 | usable |
| linear.app | 200 | 910 | 1173 | usable |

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
