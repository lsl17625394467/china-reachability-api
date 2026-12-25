# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T07:20:32.327Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 910 | 2574 | usable |
| gofrantic.com | 200 | 1060 | 2082 | usable |
| thecolony.ai | 200 | 1119 | 2338 | usable |
| make.fun | 200 | 894 | 1425 | usable |
| github.com | 200 | 236 | 12013 | usable |
| api.github.com | 200 | 352 | 352 | usable |
| npmjs.com | 301 | 711 | 711 | usable |
| huggingface.co | 200 | 2158 | 3249 | usable |
| x402.org | 200 | 1123 | 1498 | usable |
| agentic.market | 200 | 2055 | 2153 | usable |
| api.cdp.coinbase.com | 404 | 4224 | 4224 | usable |
| basescan.org | 403 | 2720 | 2967 | usable |
| mainnet.base.org | 405 | 227 | 227 | usable |
| solana.com | 429 | 2091 | 2468 | usable |
| stripe.com | 307 | 1272 | 1272 | usable |
| anthropic.com | 301 | 657 | 799 | usable |
| openai.com | 200 | 296 | 536 | usable |
| api.openai.com | 421 | 3858 | 3858 | usable |
| together.ai | 301 | 865 | 865 | usable |
| groq.com | 200 | 730 | 2587 | usable |
| ollama.com | 200 | 1050 | 1369 | usable |
| cloudflare.com | 301 | 488 | 488 | usable |
| vercel.com | 200 | 184 | 359 | usable |
| linear.app | 200 | 648 | 926 | usable |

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
