# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T16:32:52.535Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 530 | 3022 | usable |
| gofrantic.com | 200 | 1251 | 2449 | usable |
| thecolony.ai | 200 | 1483 | 2651 | usable |
| make.fun | 200 | 767 | 1536 | usable |
| github.com | 200 | 1266 | 4402 | usable |
| api.github.com | 200 | 785 | 785 | usable |
| npmjs.com | 301 | 485 | 485 | usable |
| huggingface.co | 200 | 1698 | 2331 | usable |
| x402.org | 200 | 787 | 1448 | usable |
| agentic.market | 200 | 2400 | 2503 | usable |
| api.cdp.coinbase.com | 404 | 1101 | 1101 | usable |
| basescan.org | 403 | 655 | 656 | usable |
| mainnet.base.org | 405 | 250 | 250 | usable |
| solana.com | 429 | 3333 | 4274 | usable |
| stripe.com | 307 | 1063 | 1063 | usable |
| anthropic.com | 301 | 881 | 881 | usable |
| openai.com | 200 | 348 | 543 | usable |
| api.openai.com | 421 | 878 | 878 | usable |
| together.ai | 301 | 1776 | 1776 | usable |
| groq.com | 200 | 658 | 2314 | usable |
| ollama.com | 200 | 716 | 1026 | usable |
| cloudflare.com | 301 | 1035 | 1035 | usable |
| vercel.com | 200 | 5697 | 12000 | usable |
| linear.app | 200 | 1026 | 1576 | usable |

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
