# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T21:32:48.099Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 502 | 1018 | usable |
| gofrantic.com | 200 | 834 | 1085 | usable |
| thecolony.ai | 200 | 646 | 991 | usable |
| make.fun | 200 | 1065 | 1281 | usable |
| github.com | 200 | 1062 | 1636 | usable |
| api.github.com | 200 | 272 | 273 | usable |
| npmjs.com | 301 | 475 | 475 | usable |
| huggingface.co | 200 | 852 | 1136 | usable |
| x402.org | 200 | 720 | 886 | usable |
| agentic.market | 200 | 1329 | 1579 | usable |
| api.cdp.coinbase.com | 404 | 1092 | 1092 | usable |
| basescan.org | 403 | 676 | 676 | usable |
| mainnet.base.org | 405 | 225 | 226 | usable |
| solana.com | 429 | 872 | 885 | usable |
| stripe.com | 307 | 443 | 444 | usable |
| anthropic.com | 301 | 482 | 482 | usable |
| openai.com | 200 | 285 | 493 | usable |
| api.openai.com | 421 | 796 | 796 | usable |
| together.ai | 200 | 2079 | 2750 | usable |
| groq.com | 200 | 275 | 339 | usable |
| ollama.com | 200 | 529 | 666 | usable |
| cloudflare.com | 301 | 453 | 453 | usable |
| vercel.com | 200 | 286 | 537 | usable |
| linear.app | 200 | 877 | 1154 | usable |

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
