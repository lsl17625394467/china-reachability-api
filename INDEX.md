# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T06:20:30.337Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1083 | 3371 | usable |
| gofrantic.com | 200 | 922 | 1765 | usable |
| thecolony.ai | 200 | 1021 | 2375 | usable |
| make.fun | 200 | 745 | 1178 | usable |
| github.com | 200 | 1409 | 12003 | usable |
| api.github.com | 200 | 5761 | 6549 | usable |
| npmjs.com | 301 | 487 | 487 | usable |
| huggingface.co | 200 | 2355 | 4311 | usable |
| x402.org | 200 | 676 | 1659 | usable |
| agentic.market | 200 | 1564 | 1699 | usable |
| api.cdp.coinbase.com | 404 | 2762 | 2763 | usable |
| basescan.org | 403 | 659 | 907 | usable |
| mainnet.base.org | 405 | 226 | 226 | usable |
| solana.com | 429 | 2167 | 2775 | usable |
| stripe.com | 307 | 1445 | 1445 | usable |
| anthropic.com | 301 | 649 | 649 | usable |
| openai.com | 200 | 292 | 531 | usable |
| api.openai.com | 421 | 1997 | 1997 | usable |
| together.ai | 301 | 752 | 752 | usable |
| groq.com | 200 | 3162 | 4718 | usable |
| ollama.com | 200 | 543 | 890 | usable |
| cloudflare.com | 301 | 1125 | 1125 | usable |
| vercel.com | 200 | 187 | 365 | usable |
| linear.app | 200 | 1846 | 2126 | usable |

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
