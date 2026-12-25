# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T00:20:34.044Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 512 | 942 | usable |
| gofrantic.com | 200 | 867 | 1203 | usable |
| thecolony.ai | 200 | 682 | 1140 | usable |
| make.fun | 200 | 1093 | 1305 | usable |
| github.com | 200 | 368 | 877 | usable |
| api.github.com | 200 | 2083 | 2083 | usable |
| npmjs.com | 301 | 469 | 469 | usable |
| huggingface.co | 200 | 2064 | 2743 | usable |
| x402.org | 200 | 725 | 887 | usable |
| agentic.market | 200 | 1486 | 1583 | usable |
| api.cdp.coinbase.com | 404 | 2074 | 2074 | usable |
| basescan.org | 403 | 636 | 636 | usable |
| mainnet.base.org | 405 | 222 | 222 | usable |
| solana.com | 429 | 2027 | 2245 | usable |
| stripe.com | 307 | 425 | 425 | usable |
| anthropic.com | 301 | 469 | 470 | usable |
| openai.com | 200 | 287 | 500 | usable |
| api.openai.com | 421 | 1535 | 1535 | usable |
| together.ai | 200 | 3800 | 5130 | usable |
| groq.com | 200 | 566 | 629 | usable |
| ollama.com | 200 | 577 | 846 | usable |
| cloudflare.com | 301 | 485 | 485 | usable |
| vercel.com | 200 | 212 | 391 | usable |
| linear.app | 200 | 922 | 1204 | usable |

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
