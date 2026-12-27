# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-27T16:20:36.993Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1372 | 3260 | usable |
| gofrantic.com | 200 | 1131 | 2285 | usable |
| thecolony.ai | 200 | 1951 | 3412 | usable |
| make.fun | 200 | 1147 | 3311 | usable |
| github.com | 200 | 819 | 11828 | usable |
| api.github.com | 200 | 877 | 877 | usable |
| npmjs.com | 301 | 639 | 639 | usable |
| huggingface.co | 200 | 3822 | 4525 | usable |
| x402.org | 200 | 848 | 1282 | usable |
| agentic.market | 200 | 1584 | 1907 | usable |
| api.cdp.coinbase.com | 404 | 1876 | 1876 | usable |
| basescan.org | 403 | 634 | 635 | usable |
| mainnet.base.org | 405 | 388 | 388 | usable |
| solana.com | 429 | 8259 | 8443 | usable |
| stripe.com | 307 | 429 | 429 | usable |
| anthropic.com | 301 | 652 | 652 | usable |
| openai.com | 200 | 463 | 805 | usable |
| api.openai.com | 421 | 1474 | 1474 | usable |
| together.ai | 301 | 1815 | 1815 | usable |
| groq.com | 200 | 256 | 320 | usable |
| ollama.com | 200 | 570 | 964 | usable |
| cloudflare.com | 301 | 1093 | 1093 | usable |
| vercel.com | 200 | 173 | 362 | usable |
| linear.app | 200 | 704 | 1009 | usable |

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
