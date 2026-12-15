# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T18:33:11.759Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 556 | 1212 | usable |
| gofrantic.com | 200 | 967 | 1542 | usable |
| thecolony.ai | 200 | 826 | 1611 | usable |
| make.fun | 200 | 813 | 989 | usable |
| github.com | 200 | 272 | 12005 | usable |
| api.github.com | 200 | 372 | 525 | usable |
| npmjs.com | 301 | 773 | 773 | usable |
| huggingface.co | 200 | 3686 | 4805 | usable |
| x402.org | 200 | 1062 | 1425 | usable |
| agentic.market | 200 | 1480 | 1559 | usable |
| api.cdp.coinbase.com | 404 | 4695 | 4695 | usable |
| basescan.org | 403 | 762 | 763 | usable |
| mainnet.base.org | 405 | 246 | 246 | usable |
| solana.com | fail | 12013 | 12013 | connection failed before HTTP |
| stripe.com | 307 | 820 | 820 | usable |
| anthropic.com | 301 | 718 | 718 | usable |
| openai.com | 200 | 295 | 520 | usable |
| api.openai.com | 421 | 6499 | 6499 | usable |
| together.ai | 301 | 916 | 916 | usable |
| groq.com | 200 | 950 | 1758 | usable |
| ollama.com | 200 | 806 | 1004 | usable |
| cloudflare.com | 301 | 471 | 472 | usable |
| vercel.com | 200 | 697 | 4243 | usable |
| linear.app | 200 | 912 | 1213 | usable |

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
