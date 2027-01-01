# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2027-01-01T05:41:16.065Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 533 | 1742 | usable |
| gofrantic.com | 200 | 819 | 1401 | usable |
| thecolony.ai | 200 | 646 | 2556 | usable |
| make.fun | 200 | 843 | 1705 | usable |
| github.com | 200 | 1113 | 1698 | usable |
| api.github.com | 200 | 295 | 295 | usable |
| npmjs.com | 301 | 678 | 678 | usable |
| huggingface.co | fail | 12019 | 12019 | connection failed before HTTP |
| x402.org | 200 | 515 | 1164 | usable |
| agentic.market | 200 | 1773 | 1908 | usable |
| api.cdp.coinbase.com | 404 | 911 | 911 | usable |
| basescan.org | 403 | 1180 | 1182 | usable |
| mainnet.base.org | 405 | 252 | 252 | usable |
| solana.com | fail | 12013 | 12013 | connection failed before HTTP |
| stripe.com | 307 | 1030 | 1030 | usable |
| anthropic.com | 301 | 479 | 1440 | usable |
| openai.com | 200 | 274 | 481 | usable |
| api.openai.com | fail | 12004 | 12004 | connection failed before HTTP |
| together.ai | 301 | 606 | 606 | usable |
| groq.com | 200 | 642 | 1869 | usable |
| ollama.com | 200 | 721 | 1157 | usable |
| cloudflare.com | 301 | 478 | 478 | usable |
| vercel.com | 200 | 181 | 369 | usable |
| linear.app | 200 | 887 | 1148 | usable |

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
