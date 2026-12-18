# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T02:32:48.835Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 747 | 1942 | usable |
| gofrantic.com | 200 | 658 | 1091 | usable |
| thecolony.ai | 200 | 737 | 2480 | usable |
| make.fun | 200 | 1274 | 2667 | usable |
| github.com | 200 | 325 | 9101 | usable |
| api.github.com | 200 | 365 | 802 | usable |
| npmjs.com | 301 | 661 | 661 | usable |
| huggingface.co | 200 | 862 | 1583 | usable |
| x402.org | 200 | 877 | 1551 | usable |
| agentic.market | 200 | 1633 | 1746 | usable |
| api.cdp.coinbase.com | 404 | 1368 | 1369 | usable |
| basescan.org | 403 | 944 | 945 | usable |
| mainnet.base.org | 405 | 244 | 244 | usable |
| solana.com | 429 | 1258 | 1435 | usable |
| stripe.com | 307 | 449 | 449 | usable |
| anthropic.com | 301 | 641 | 641 | usable |
| openai.com | 200 | 266 | 526 | usable |
| api.openai.com | 421 | 1822 | 1822 | usable |
| together.ai | 301 | 625 | 625 | usable |
| groq.com | 200 | 321 | 386 | usable |
| ollama.com | 200 | 733 | 979 | usable |
| cloudflare.com | 301 | 501 | 501 | usable |
| vercel.com | 200 | 274 | 530 | usable |
| linear.app | 200 | 1062 | 1340 | usable |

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
