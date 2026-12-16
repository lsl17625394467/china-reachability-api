# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T08:32:55.205Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 597 | 3180 | usable |
| gofrantic.com | 200 | 983 | 1601 | usable |
| thecolony.ai | 200 | 1130 | 1932 | usable |
| make.fun | 200 | 748 | 3077 | usable |
| github.com | 200 | 2359 | 4375 | usable |
| api.github.com | 200 | 2229 | 2229 | usable |
| npmjs.com | 301 | 480 | 480 | usable |
| huggingface.co | 200 | 2369 | 2943 | usable |
| x402.org | 200 | 1456 | 1935 | usable |
| agentic.market | 200 | 2741 | 2837 | usable |
| api.cdp.coinbase.com | 404 | 1120 | 1120 | usable |
| basescan.org | 403 | 1104 | 1105 | usable |
| mainnet.base.org | 405 | 454 | 454 | usable |
| solana.com | 429 | 1060 | 1226 | usable |
| stripe.com | 307 | 2976 | 2976 | usable |
| anthropic.com | 301 | 643 | 643 | usable |
| openai.com | 200 | 526 | 981 | usable |
| api.openai.com | 421 | 1982 | 1982 | usable |
| together.ai | 301 | 1765 | 1767 | usable |
| groq.com | 200 | 693 | 1417 | usable |
| ollama.com | 200 | 854 | 1245 | usable |
| cloudflare.com | 301 | 686 | 686 | usable |
| vercel.com | 200 | 3333 | 12005 | usable |
| linear.app | 200 | 745 | 1180 | usable |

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
