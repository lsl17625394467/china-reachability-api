# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T02:32:30.545Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **16/24 usable**, 8 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 3083 | 12005 | usable |
| gofrantic.com | 200 | 1583 | 12001 | usable |
| thecolony.ai | 200 | 1817 | 7850 | usable |
| make.fun | 200 | 3614 | 7474 | usable |
| github.com | 200 | 2164 | 12009 | usable |
| api.github.com | 200 | 479 | 479 | usable |
| npmjs.com | 301 | 1734 | 1734 | usable |
| huggingface.co | 200 | 2577 | 6103 | usable |
| x402.org | 200 | 1556 | 3673 | usable |
| agentic.market | 200 | 2780 | 6472 | usable |
| api.cdp.coinbase.com | 404 | 1467 | 1467 | usable |
| basescan.org | 403 | 1038 | 1039 | usable |
| mainnet.base.org | 405 | 1442 | 1442 | usable |
| solana.com | 429 | 927 | 1561 | usable |
| stripe.com | fail | 5002 | 5002 | connection failed before HTTP |
| anthropic.com | fail | 646 | 646 | connection failed before HTTP |
| openai.com | fail | 591 | 591 | connection failed before HTTP |
| api.openai.com | fail | 198 | 198 | connection failed before HTTP |
| together.ai | fail | 5002 | 5002 | connection failed before HTTP |
| groq.com | 200 | 360 | 2218 | usable |
| ollama.com | 200 | 1622 | 1847 | usable |
| cloudflare.com | fail | 5001 | 5001 | connection failed before HTTP |
| vercel.com | fail | 5001 | 5001 | connection failed before HTTP |
| linear.app | fail | 5001 | 5001 | connection failed before HTTP |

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
