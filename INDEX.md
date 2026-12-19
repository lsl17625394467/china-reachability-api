# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-19T15:33:03.299Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 835 | 3163 | usable |
| gofrantic.com | 200 | 1061 | 1590 | usable |
| thecolony.ai | 200 | 1496 | 3369 | usable |
| make.fun | 200 | 826 | 1203 | usable |
| github.com | fail | 0 | 12012 | connection failed before HTTP |
| api.github.com | 200 | 611 | 611 | usable |
| npmjs.com | 301 | 465 | 465 | usable |
| huggingface.co | 200 | 1635 | 2857 | usable |
| x402.org | 200 | 913 | 1235 | usable |
| agentic.market | 200 | 1551 | 1648 | usable |
| api.cdp.coinbase.com | 404 | 3665 | 3666 | usable |
| basescan.org | 403 | 1301 | 2495 | usable |
| mainnet.base.org | 405 | 454 | 454 | usable |
| solana.com | 429 | 3774 | 4717 | usable |
| stripe.com | 307 | 1201 | 1201 | usable |
| anthropic.com | 301 | 657 | 2571 | usable |
| openai.com | 200 | 319 | 538 | usable |
| api.openai.com | 421 | 2470 | 2470 | usable |
| together.ai | 301 | 2818 | 5196 | usable |
| groq.com | 200 | 678 | 1069 | usable |
| ollama.com | 200 | 937 | 1448 | usable |
| cloudflare.com | 301 | 479 | 1455 | usable |
| vercel.com | 200 | 652 | 12003 | usable |
| linear.app | 200 | 1023 | 1876 | usable |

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
