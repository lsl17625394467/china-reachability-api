# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T14:31:06.554Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2037 | 12015 | usable |
| gofrantic.com | 200 | 3704 | 9609 | usable |
| thecolony.ai | 200 | 4039 | 12009 | usable |
| make.fun | 200 | 3946 | 6840 | usable |
| github.com | 200 | 2498 | 12004 | usable |
| api.github.com | 200 | 2633 | 2633 | usable |
| npmjs.com | 301 | 2191 | 2191 | usable |
| huggingface.co | 200 | 2599 | 8127 | usable |
| x402.org | 200 | 1512 | 4453 | usable |
| agentic.market | 200 | 2488 | 7625 | usable |
| api.cdp.coinbase.com | 404 | 1513 | 1513 | usable |
| basescan.org | 403 | 2773 | 3859 | usable |
| mainnet.base.org | 405 | 2541 | 2541 | usable |
| solana.com | 429 | 2642 | 3311 | usable |
| stripe.com | 307 | 2846 | 2846 | usable |
| anthropic.com | fail | 1562 | 1562 | connection failed before HTTP |
| openai.com | fail | 2481 | 2481 | connection failed before HTTP |
| api.openai.com | fail | 1998 | 1998 | connection failed before HTTP |
| together.ai | 301 | 2429 | 2429 | usable |
| groq.com | 200 | 6155 | 9762 | usable |
| ollama.com | 200 | 4908 | 6855 | usable |
| cloudflare.com | 301 | 2200 | 2200 | usable |
| vercel.com | 200 | 3850 | 12001 | usable |
| linear.app | 200 | 3906 | 12014 | usable |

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
