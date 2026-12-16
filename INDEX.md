# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T10:33:41.306Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 552 | 2029 | usable |
| gofrantic.com | 200 | 902 | 1531 | usable |
| thecolony.ai | 200 | 760 | 2986 | usable |
| make.fun | 200 | 860 | 1359 | usable |
| github.com | fail | 0 | 12009 | connection failed before HTTP |
| api.github.com | 200 | 4541 | 4541 | usable |
| npmjs.com | 301 | 1397 | 1397 | usable |
| huggingface.co | fail | 12015 | 12015 | connection failed before HTTP |
| x402.org | 200 | 686 | 1306 | usable |
| agentic.market | 200 | 1471 | 1787 | usable |
| api.cdp.coinbase.com | 404 | 3629 | 3629 | usable |
| basescan.org | 403 | 664 | 665 | usable |
| mainnet.base.org | 405 | 224 | 224 | usable |
| solana.com | 429 | 2213 | 2214 | usable |
| stripe.com | 307 | 930 | 930 | usable |
| anthropic.com | 301 | 491 | 677 | usable |
| openai.com | 200 | 274 | 528 | usable |
| api.openai.com | 421 | 3613 | 3613 | usable |
| together.ai | fail | 1114 | 1114 | connection failed before HTTP |
| groq.com | 200 | 1819 | 3960 | usable |
| ollama.com | 200 | 938 | 1240 | usable |
| cloudflare.com | 301 | 648 | 789 | usable |
| vercel.com | 200 | 1794 | 12007 | usable |
| linear.app | 200 | 756 | 1050 | usable |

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
