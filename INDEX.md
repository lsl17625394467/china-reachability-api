# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-19T12:33:04.451Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1136 | 2482 | usable |
| gofrantic.com | 200 | 1019 | 2498 | usable |
| thecolony.ai | 200 | 887 | 3107 | usable |
| make.fun | 200 | 1249 | 2670 | usable |
| github.com | 200 | 2850 | 7236 | usable |
| api.github.com | 200 | 440 | 440 | usable |
| npmjs.com | 301 | 512 | 512 | usable |
| huggingface.co | 200 | 2185 | 4344 | usable |
| x402.org | 200 | 486 | 1175 | usable |
| agentic.market | 200 | 2315 | 2629 | usable |
| api.cdp.coinbase.com | 404 | 3874 | 3874 | usable |
| basescan.org | 403 | 778 | 779 | usable |
| mainnet.base.org | 405 | 252 | 252 | usable |
| solana.com | 429 | 2515 | 2803 | usable |
| stripe.com | 307 | 432 | 432 | usable |
| anthropic.com | 301 | 1224 | 1224 | usable |
| openai.com | 200 | 282 | 493 | usable |
| api.openai.com | 421 | 1783 | 1784 | usable |
| together.ai | 301 | 1749 | 1749 | usable |
| groq.com | 200 | 269 | 334 | usable |
| ollama.com | 200 | 730 | 1123 | usable |
| cloudflare.com | 301 | 475 | 476 | usable |
| vercel.com | 200 | 302 | 557 | usable |
| linear.app | 200 | 656 | 955 | usable |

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
