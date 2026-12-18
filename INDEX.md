# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T04:32:51.630Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 725 | 1757 | usable |
| gofrantic.com | 200 | 640 | 1119 | usable |
| thecolony.ai | 200 | 599 | 1431 | usable |
| make.fun | 200 | 759 | 1188 | usable |
| github.com | 200 | 297 | 6452 | usable |
| api.github.com | 200 | 670 | 670 | usable |
| npmjs.com | 301 | 1082 | 1082 | usable |
| huggingface.co | 200 | 1615 | 2936 | usable |
| x402.org | 200 | 944 | 1375 | usable |
| agentic.market | 200 | 1453 | 1767 | usable |
| api.cdp.coinbase.com | 404 | 2903 | 2903 | usable |
| basescan.org | 403 | 740 | 993 | usable |
| mainnet.base.org | 405 | 233 | 233 | usable |
| solana.com | 429 | 1214 | 1214 | usable |
| stripe.com | 307 | 1307 | 1307 | usable |
| anthropic.com | 301 | 492 | 492 | usable |
| openai.com | 200 | 304 | 531 | usable |
| api.openai.com | 421 | 1938 | 1938 | usable |
| together.ai | 301 | 658 | 659 | usable |
| groq.com | 200 | 2220 | 4487 | usable |
| ollama.com | 200 | 620 | 1074 | usable |
| cloudflare.com | 301 | 493 | 493 | usable |
| vercel.com | 200 | 720 | 12004 | usable |
| linear.app | 200 | 1648 | 1909 | usable |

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
