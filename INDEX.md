# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T00:55:28.369Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **18/24 usable**, 6 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 674 | 1576 | usable |
| gofrantic.com | 200 | 889 | 1230 | usable |
| thecolony.ai | 200 | 752 | 1552 | usable |
| make.fun | 200 | 945 | 1158 | usable |
| github.com | fail | 0 | 12008 | connection failed before HTTP |
| api.github.com | 200 | 276 | 276 | usable |
| npmjs.com | 301 | 637 | 637 | usable |
| huggingface.co | fail | 12013 | 12013 | connection failed before HTTP |
| x402.org | 200 | 1111 | 2598 | usable |
| agentic.market | 200 | 2303 | 2380 | usable |
| api.cdp.coinbase.com | fail | 12003 | 12003 | connection failed before HTTP |
| basescan.org | 403 | 769 | 770 | usable |
| mainnet.base.org | 405 | 222 | 223 | usable |
| solana.com | fail | 12001 | 12001 | connection failed before HTTP |
| stripe.com | 307 | 456 | 456 | usable |
| anthropic.com | 301 | 535 | 535 | usable |
| openai.com | 200 | 278 | 520 | usable |
| api.openai.com | fail | 12006 | 12006 | connection failed before HTTP |
| together.ai | fail | 116 | 116 | connection failed before HTTP |
| groq.com | 200 | 375 | 439 | usable |
| ollama.com | 200 | 592 | 637 | usable |
| cloudflare.com | 301 | 644 | 644 | usable |
| vercel.com | 200 | 291 | 541 | usable |
| linear.app | 200 | 1717 | 2038 | usable |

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
