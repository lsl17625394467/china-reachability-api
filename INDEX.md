# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-22T22:20:19.797Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 525 | 990 | usable |
| gofrantic.com | 200 | 845 | 1242 | usable |
| thecolony.ai | 200 | 795 | 1198 | usable |
| make.fun | 200 | 656 | 825 | usable |
| github.com | 200 | 354 | 861 | usable |
| api.github.com | 200 | 1280 | 1280 | usable |
| npmjs.com | 301 | 493 | 493 | usable |
| huggingface.co | 200 | 917 | 1149 | usable |
| x402.org | 200 | 743 | 909 | usable |
| agentic.market | 200 | 2616 | 2758 | usable |
| api.cdp.coinbase.com | 404 | 994 | 994 | usable |
| basescan.org | 403 | 558 | 559 | usable |
| mainnet.base.org | 405 | 232 | 232 | usable |
| solana.com | 429 | 1038 | 1051 | usable |
| stripe.com | 307 | 433 | 433 | usable |
| anthropic.com | 301 | 454 | 454 | usable |
| openai.com | 200 | 414 | 628 | usable |
| api.openai.com | 421 | 937 | 937 | usable |
| together.ai | 301 | 590 | 590 | usable |
| groq.com | 200 | 262 | 326 | usable |
| ollama.com | 200 | 714 | 954 | usable |
| cloudflare.com | 301 | 472 | 472 | usable |
| vercel.com | 200 | 275 | 529 | usable |
| linear.app | 200 | 892 | 1165 | usable |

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
