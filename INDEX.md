# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-22T14:20:47.256Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 708 | 3002 | usable |
| gofrantic.com | 200 | 995 | 2423 | usable |
| thecolony.ai | 200 | 1551 | 2770 | usable |
| make.fun | 200 | 1621 | 2263 | usable |
| github.com | 200 | 310 | 12014 | usable |
| api.github.com | 200 | 1337 | 1337 | usable |
| npmjs.com | 301 | 712 | 712 | usable |
| huggingface.co | 200 | 5357 | 6374 | usable |
| x402.org | 200 | 518 | 1449 | usable |
| agentic.market | 200 | 1588 | 1687 | usable |
| api.cdp.coinbase.com | 404 | 3487 | 3487 | usable |
| basescan.org | 403 | 744 | 745 | usable |
| mainnet.base.org | 405 | 238 | 238 | usable |
| solana.com | 429 | 2652 | 3480 | usable |
| stripe.com | 307 | 1815 | 1815 | usable |
| anthropic.com | 301 | 1230 | 1230 | usable |
| openai.com | 200 | 284 | 498 | usable |
| api.openai.com | 421 | 3049 | 3049 | usable |
| together.ai | fail | 125 | 125 | connection failed before HTTP |
| groq.com | 200 | 753 | 1697 | usable |
| ollama.com | 200 | 1159 | 1580 | usable |
| cloudflare.com | 301 | 509 | 509 | usable |
| vercel.com | 200 | 683 | 12003 | usable |
| linear.app | 200 | 868 | 1150 | usable |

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
