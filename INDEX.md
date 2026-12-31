# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T21:41:02.826Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 527 | 969 | usable |
| gofrantic.com | 200 | 980 | 1212 | usable |
| thecolony.ai | 200 | 625 | 1059 | usable |
| make.fun | 200 | 698 | 881 | usable |
| github.com | 200 | 293 | 710 | usable |
| api.github.com | 200 | 350 | 350 | usable |
| npmjs.com | 301 | 476 | 476 | usable |
| huggingface.co | 200 | 664 | 834 | usable |
| x402.org | 200 | 504 | 667 | usable |
| agentic.market | 200 | 1472 | 1611 | usable |
| api.cdp.coinbase.com | 404 | 879 | 879 | usable |
| basescan.org | 403 | 707 | 708 | usable |
| mainnet.base.org | 405 | 228 | 228 | usable |
| solana.com | 429 | 637 | 693 | usable |
| stripe.com | 307 | 460 | 460 | usable |
| anthropic.com | 301 | 473 | 474 | usable |
| openai.com | 200 | 285 | 530 | usable |
| api.openai.com | fail | 12001 | 12001 | connection failed before HTTP |
| together.ai | 200 | 1532 | 1901 | usable |
| groq.com | 200 | 264 | 327 | usable |
| ollama.com | 200 | 539 | 791 | usable |
| cloudflare.com | 301 | 489 | 489 | usable |
| vercel.com | 200 | 186 | 365 | usable |
| linear.app | 200 | 1542 | 1818 | usable |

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
