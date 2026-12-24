# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T14:20:37.224Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 527 | 3124 | usable |
| gofrantic.com | 200 | 883 | 2094 | usable |
| thecolony.ai | 200 | 661 | 2891 | usable |
| make.fun | 200 | 876 | 3775 | usable |
| github.com | fail | 0 | 12005 | connection failed before HTTP |
| api.github.com | 200 | 1412 | 1799 | usable |
| npmjs.com | 301 | 663 | 663 | usable |
| huggingface.co | 200 | 5208 | 7016 | usable |
| x402.org | 200 | 708 | 1235 | usable |
| agentic.market | 200 | 2704 | 2851 | usable |
| api.cdp.coinbase.com | 404 | 2846 | 2846 | usable |
| basescan.org | 403 | 1105 | 1375 | usable |
| mainnet.base.org | 405 | 248 | 248 | usable |
| solana.com | 429 | 2624 | 2656 | usable |
| stripe.com | 307 | 1266 | 1266 | usable |
| anthropic.com | 301 | 640 | 781 | usable |
| openai.com | 200 | 296 | 534 | usable |
| api.openai.com | 421 | 1703 | 1703 | usable |
| together.ai | 301 | 817 | 817 | usable |
| groq.com | 200 | 786 | 1807 | usable |
| ollama.com | 200 | 607 | 1184 | usable |
| cloudflare.com | 301 | 1393 | 1393 | usable |
| vercel.com | 200 | 193 | 371 | usable |
| linear.app | 200 | 1989 | 2272 | usable |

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
