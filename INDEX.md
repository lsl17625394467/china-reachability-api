# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T18:20:26.870Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 527 | 1180 | usable |
| gofrantic.com | 200 | 911 | 1250 | usable |
| thecolony.ai | 200 | 769 | 1467 | usable |
| make.fun | 200 | 806 | 1215 | usable |
| github.com | 200 | 405 | 6249 | usable |
| api.github.com | 200 | 357 | 357 | usable |
| npmjs.com | 301 | 638 | 638 | usable |
| huggingface.co | 200 | 2682 | 3271 | usable |
| x402.org | 200 | 1503 | 1854 | usable |
| agentic.market | 200 | 1522 | 1851 | usable |
| api.cdp.coinbase.com | 404 | 2374 | 2374 | usable |
| basescan.org | 403 | 638 | 638 | usable |
| mainnet.base.org | 405 | 244 | 244 | usable |
| solana.com | 429 | 2485 | 2712 | usable |
| stripe.com | 307 | 1913 | 1913 | usable |
| anthropic.com | 301 | 520 | 520 | usable |
| openai.com | 200 | 309 | 518 | usable |
| api.openai.com | 421 | 2158 | 2158 | usable |
| together.ai | 301 | 701 | 702 | usable |
| groq.com | 200 | 762 | 1468 | usable |
| ollama.com | 200 | 529 | 881 | usable |
| cloudflare.com | 301 | 450 | 450 | usable |
| vercel.com | 200 | 183 | 351 | usable |
| linear.app | 200 | 876 | 1163 | usable |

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
