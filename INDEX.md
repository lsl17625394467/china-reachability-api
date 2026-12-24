# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T19:20:26.879Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 540 | 1175 | usable |
| gofrantic.com | 200 | 910 | 1258 | usable |
| thecolony.ai | 200 | 758 | 1242 | usable |
| make.fun | 200 | 810 | 1035 | usable |
| github.com | 200 | 285 | 707 | usable |
| api.github.com | 200 | 336 | 336 | usable |
| npmjs.com | 301 | 452 | 452 | usable |
| huggingface.co | 200 | 1902 | 2458 | usable |
| x402.org | 200 | 743 | 908 | usable |
| agentic.market | 200 | 1997 | 2091 | usable |
| api.cdp.coinbase.com | 404 | 2076 | 2076 | usable |
| basescan.org | 403 | 613 | 615 | usable |
| mainnet.base.org | 405 | 219 | 219 | usable |
| solana.com | 429 | 1931 | 2116 | usable |
| stripe.com | 307 | 918 | 918 | usable |
| anthropic.com | 301 | 480 | 480 | usable |
| openai.com | 200 | 259 | 471 | usable |
| api.openai.com | 421 | 1972 | 1972 | usable |
| together.ai | 301 | 597 | 597 | usable |
| groq.com | 200 | 944 | 1405 | usable |
| ollama.com | 200 | 690 | 928 | usable |
| cloudflare.com | 301 | 466 | 466 | usable |
| vercel.com | 200 | 165 | 340 | usable |
| linear.app | 200 | 738 | 1007 | usable |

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
