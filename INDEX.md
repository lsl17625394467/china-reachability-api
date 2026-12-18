# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T16:33:00.997Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2059 | 5164 | usable |
| gofrantic.com | 200 | 2217 | 2778 | usable |
| thecolony.ai | 200 | 664 | 2040 | usable |
| make.fun | 200 | 928 | 2527 | usable |
| github.com | 200 | 2685 | 12011 | usable |
| api.github.com | 200 | 748 | 748 | usable |
| npmjs.com | 301 | 621 | 621 | usable |
| huggingface.co | 200 | 3036 | 4799 | usable |
| x402.org | 200 | 1129 | 2014 | usable |
| agentic.market | 200 | 1379 | 1698 | usable |
| api.cdp.coinbase.com | 404 | 5469 | 5469 | usable |
| basescan.org | 403 | 860 | 1052 | usable |
| mainnet.base.org | 405 | 593 | 593 | usable |
| solana.com | 429 | 3557 | 3708 | usable |
| stripe.com | 307 | 1337 | 1337 | usable |
| anthropic.com | 301 | 1127 | 1127 | usable |
| openai.com | 200 | 322 | 545 | usable |
| api.openai.com | 421 | 4312 | 4312 | usable |
| together.ai | 301 | 653 | 1281 | usable |
| groq.com | 200 | 710 | 1112 | usable |
| ollama.com | 200 | 2218 | 3061 | usable |
| cloudflare.com | 301 | 871 | 871 | usable |
| vercel.com | 200 | 660 | 12015 | usable |
| linear.app | 200 | 1287 | 2182 | usable |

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
