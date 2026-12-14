# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T19:32:43.746Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 544 | 980 | usable |
| gofrantic.com | 200 | 660 | 864 | usable |
| thecolony.ai | 200 | 615 | 953 | usable |
| make.fun | 200 | 707 | 879 | usable |
| github.com | 200 | 231 | 548 | usable |
| api.github.com | 200 | 367 | 368 | usable |
| npmjs.com | 301 | 469 | 469 | usable |
| huggingface.co | 200 | 803 | 1062 | usable |
| x402.org | 200 | 777 | 936 | usable |
| agentic.market | 200 | 1253 | 1496 | usable |
| api.cdp.coinbase.com | 404 | 1028 | 1028 | usable |
| basescan.org | 403 | 551 | 552 | usable |
| mainnet.base.org | 405 | 227 | 227 | usable |
| solana.com | 429 | 1011 | 1028 | usable |
| stripe.com | 307 | 820 | 820 | usable |
| anthropic.com | 301 | 451 | 451 | usable |
| openai.com | 200 | 300 | 536 | usable |
| api.openai.com | 421 | 973 | 973 | usable |
| together.ai | 301 | 712 | 712 | usable |
| groq.com | 200 | 668 | 863 | usable |
| ollama.com | 200 | 559 | 716 | usable |
| cloudflare.com | 301 | 464 | 464 | usable |
| vercel.com | 200 | 706 | 1529 | usable |
| linear.app | 200 | 935 | 1205 | usable |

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
