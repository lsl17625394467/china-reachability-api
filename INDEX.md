# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T17:20:32.129Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 876 | 2737 | usable |
| gofrantic.com | 200 | 1824 | 2954 | usable |
| thecolony.ai | 200 | 793 | 2112 | usable |
| make.fun | 200 | 1356 | 1948 | usable |
| github.com | 200 | 2112 | 3889 | usable |
| api.github.com | 200 | 355 | 497 | usable |
| npmjs.com | 301 | 4291 | 4291 | usable |
| huggingface.co | 200 | 2937 | 3867 | usable |
| x402.org | 200 | 678 | 1594 | usable |
| agentic.market | 200 | 2874 | 3128 | usable |
| api.cdp.coinbase.com | 404 | 2082 | 2082 | usable |
| basescan.org | 403 | 867 | 868 | usable |
| mainnet.base.org | 405 | 467 | 467 | usable |
| solana.com | 429 | 1942 | 2136 | usable |
| stripe.com | 307 | 1088 | 1088 | usable |
| anthropic.com | 301 | 680 | 680 | usable |
| openai.com | 200 | 674 | 1220 | usable |
| api.openai.com | 421 | 1990 | 1990 | usable |
| together.ai | 301 | 695 | 696 | usable |
| groq.com | 200 | 1758 | 2454 | usable |
| ollama.com | 200 | 1243 | 2998 | usable |
| cloudflare.com | 301 | 1083 | 1083 | usable |
| vercel.com | 200 | 212 | 390 | usable |
| linear.app | 200 | 984 | 1273 | usable |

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
