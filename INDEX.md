# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T08:20:34.744Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 670 | 3656 | usable |
| gofrantic.com | 200 | 743 | 2136 | usable |
| thecolony.ai | 200 | 1041 | 2812 | usable |
| make.fun | 200 | 1653 | 2498 | usable |
| github.com | 200 | 291 | 12006 | usable |
| api.github.com | 200 | 325 | 326 | usable |
| npmjs.com | 301 | 469 | 469 | usable |
| huggingface.co | 200 | 6567 | 8037 | usable |
| x402.org | 200 | 765 | 1301 | usable |
| agentic.market | 200 | 1533 | 1850 | usable |
| api.cdp.coinbase.com | 404 | 2168 | 2168 | usable |
| basescan.org | 403 | 575 | 575 | usable |
| mainnet.base.org | 405 | 232 | 232 | usable |
| solana.com | 429 | 1726 | 2016 | usable |
| stripe.com | 307 | 997 | 997 | usable |
| anthropic.com | 301 | 1466 | 1466 | usable |
| openai.com | 200 | 263 | 502 | usable |
| api.openai.com | 421 | 3944 | 3944 | usable |
| together.ai | 301 | 1621 | 1621 | usable |
| groq.com | 200 | 771 | 1451 | usable |
| ollama.com | 200 | 540 | 2136 | usable |
| cloudflare.com | 301 | 480 | 480 | usable |
| vercel.com | 200 | 173 | 348 | usable |
| linear.app | 200 | 584 | 884 | usable |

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
