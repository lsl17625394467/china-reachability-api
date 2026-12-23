# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T20:20:32.814Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 524 | 995 | usable |
| gofrantic.com | 200 | 719 | 985 | usable |
| thecolony.ai | 200 | 647 | 1052 | usable |
| make.fun | 200 | 769 | 976 | usable |
| github.com | 200 | 345 | 847 | usable |
| api.github.com | 200 | 292 | 293 | usable |
| npmjs.com | 301 | 462 | 462 | usable |
| huggingface.co | 200 | 2276 | 2952 | usable |
| x402.org | 200 | 698 | 859 | usable |
| agentic.market | 200 | 1337 | 1658 | usable |
| api.cdp.coinbase.com | 404 | 2375 | 2375 | usable |
| basescan.org | 403 | 525 | 526 | usable |
| mainnet.base.org | 405 | 240 | 240 | usable |
| solana.com | 429 | 2159 | 2388 | usable |
| stripe.com | 307 | 1546 | 1546 | usable |
| anthropic.com | 301 | 506 | 506 | usable |
| openai.com | 200 | 522 | 734 | usable |
| api.openai.com | 421 | 2294 | 2295 | usable |
| together.ai | 200 | 4825 | 6403 | usable |
| groq.com | 200 | 291 | 355 | usable |
| ollama.com | 200 | 517 | 752 | usable |
| cloudflare.com | 301 | 474 | 474 | usable |
| vercel.com | 200 | 161 | 338 | usable |
| linear.app | 200 | 655 | 935 | usable |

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
