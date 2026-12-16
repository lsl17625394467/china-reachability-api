# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T21:32:54.129Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 534 | 1045 | usable |
| gofrantic.com | 200 | 748 | 1016 | usable |
| thecolony.ai | 200 | 563 | 923 | usable |
| make.fun | 200 | 842 | 1035 | usable |
| github.com | 200 | 2135 | 3092 | usable |
| api.github.com | 200 | 280 | 280 | usable |
| npmjs.com | 301 | 464 | 464 | usable |
| huggingface.co | 200 | 2161 | 2540 | usable |
| x402.org | 200 | 716 | 877 | usable |
| agentic.market | 200 | 2058 | 2193 | usable |
| api.cdp.coinbase.com | 404 | 2248 | 2248 | usable |
| basescan.org | 403 | 736 | 737 | usable |
| mainnet.base.org | 405 | 221 | 221 | usable |
| solana.com | 429 | 2140 | 2367 | usable |
| stripe.com | 307 | 441 | 441 | usable |
| anthropic.com | 301 | 471 | 471 | usable |
| openai.com | 200 | 277 | 502 | usable |
| api.openai.com | 421 | 2000 | 2001 | usable |
| together.ai | 301 | 720 | 720 | usable |
| groq.com | 200 | 255 | 319 | usable |
| ollama.com | 200 | 533 | 771 | usable |
| cloudflare.com | 301 | 471 | 471 | usable |
| vercel.com | 200 | 273 | 523 | usable |
| linear.app | 200 | 923 | 1205 | usable |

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
