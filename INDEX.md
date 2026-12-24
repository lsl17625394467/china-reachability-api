# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T23:20:33.855Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 965 | 1492 | usable |
| gofrantic.com | 200 | 745 | 1130 | usable |
| thecolony.ai | 200 | 753 | 1239 | usable |
| make.fun | 200 | 789 | 999 | usable |
| github.com | 200 | 1978 | 2875 | usable |
| api.github.com | 200 | 346 | 347 | usable |
| npmjs.com | 301 | 473 | 473 | usable |
| huggingface.co | 200 | 1810 | 2327 | usable |
| x402.org | 200 | 482 | 644 | usable |
| agentic.market | 200 | 1443 | 1541 | usable |
| api.cdp.coinbase.com | 404 | 1877 | 1877 | usable |
| basescan.org | 403 | 611 | 611 | usable |
| mainnet.base.org | 405 | 232 | 232 | usable |
| solana.com | 429 | 1950 | 2156 | usable |
| stripe.com | 307 | 431 | 431 | usable |
| anthropic.com | 301 | 470 | 470 | usable |
| openai.com | 200 | 289 | 499 | usable |
| api.openai.com | 421 | 1864 | 1864 | usable |
| together.ai | 200 | 3553 | 4547 | usable |
| groq.com | 200 | 264 | 329 | usable |
| ollama.com | 200 | 706 | 943 | usable |
| cloudflare.com | 301 | 463 | 463 | usable |
| vercel.com | 200 | 185 | 359 | usable |
| linear.app | 200 | 736 | 1011 | usable |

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
