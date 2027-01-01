# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2027-01-01T07:41:19.835Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 541 | 2635 | usable |
| gofrantic.com | 200 | 875 | 1838 | usable |
| thecolony.ai | 200 | 536 | 2296 | usable |
| make.fun | 200 | 941 | 1494 | usable |
| github.com | 200 | 1184 | 14479 | usable |
| api.github.com | 200 | 458 | 552 | usable |
| npmjs.com | 301 | 504 | 504 | usable |
| huggingface.co | 200 | 2081 | 3856 | usable |
| x402.org | 200 | 998 | 1635 | usable |
| agentic.market | 200 | 1985 | 2077 | usable |
| api.cdp.coinbase.com | 404 | 872 | 872 | usable |
| basescan.org | 403 | 754 | 928 | usable |
| mainnet.base.org | 405 | 228 | 229 | usable |
| solana.com | 429 | 1488 | 1584 | usable |
| stripe.com | 307 | 454 | 454 | usable |
| anthropic.com | 301 | 474 | 474 | usable |
| openai.com | 200 | 291 | 530 | usable |
| api.openai.com | fail | 12010 | 12010 | connection failed before HTTP |
| together.ai | 301 | 689 | 689 | usable |
| groq.com | 200 | 279 | 343 | usable |
| ollama.com | 200 | 978 | 1427 | usable |
| cloudflare.com | 301 | 475 | 476 | usable |
| vercel.com | 200 | 191 | 388 | usable |
| linear.app | 200 | 602 | 906 | usable |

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
