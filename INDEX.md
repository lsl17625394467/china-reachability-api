# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-02T22:55:28.355Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **18/24 usable**, 6 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 710 | 1351 | usable |
| gofrantic.com | 200 | 1036 | 1320 | usable |
| thecolony.ai | 200 | 756 | 1231 | usable |
| make.fun | 200 | 847 | 1068 | usable |
| github.com | 200 | 339 | 845 | usable |
| api.github.com | fail | 30 | 30 | connection failed before HTTP |
| npmjs.com | 301 | 691 | 691 | usable |
| huggingface.co | fail | 12012 | 12012 | connection failed before HTTP |
| x402.org | 200 | 725 | 968 | usable |
| agentic.market | 200 | 1071 | 1298 | usable |
| api.cdp.coinbase.com | fail | 12008 | 12008 | connection failed before HTTP |
| basescan.org | 403 | 581 | 582 | usable |
| mainnet.base.org | 405 | 230 | 230 | usable |
| solana.com | fail | 12008 | 12008 | connection failed before HTTP |
| stripe.com | 307 | 436 | 436 | usable |
| anthropic.com | 301 | 618 | 618 | usable |
| openai.com | 200 | 279 | 494 | usable |
| api.openai.com | fail | 12002 | 12002 | connection failed before HTTP |
| together.ai | fail | 126 | 126 | connection failed before HTTP |
| groq.com | 200 | 284 | 347 | usable |
| ollama.com | 200 | 546 | 587 | usable |
| cloudflare.com | 301 | 534 | 534 | usable |
| vercel.com | 200 | 295 | 543 | usable |
| linear.app | 200 | 841 | 1173 | usable |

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
