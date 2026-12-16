# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T00:32:55.120Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 618 | 1181 | usable |
| gofrantic.com | 200 | 851 | 1189 | usable |
| thecolony.ai | 200 | 642 | 1049 | usable |
| make.fun | 200 | 771 | 964 | usable |
| github.com | 200 | 2274 | 3423 | usable |
| api.github.com | 200 | 293 | 293 | usable |
| npmjs.com | 301 | 463 | 463 | usable |
| huggingface.co | 200 | 2296 | 3050 | usable |
| x402.org | 200 | 512 | 678 | usable |
| agentic.market | 200 | 1934 | 2022 | usable |
| api.cdp.coinbase.com | 404 | 2207 | 2207 | usable |
| basescan.org | 403 | 639 | 639 | usable |
| mainnet.base.org | 405 | 225 | 225 | usable |
| solana.com | 429 | 3098 | 3336 | usable |
| stripe.com | 307 | 428 | 428 | usable |
| anthropic.com | 301 | 474 | 474 | usable |
| openai.com | 200 | 274 | 495 | usable |
| api.openai.com | 421 | 2113 | 2113 | usable |
| together.ai | 301 | 712 | 712 | usable |
| groq.com | 200 | 359 | 423 | usable |
| ollama.com | 200 | 590 | 631 | usable |
| cloudflare.com | 301 | 475 | 475 | usable |
| vercel.com | 200 | 269 | 588 | usable |
| linear.app | 200 | 627 | 924 | usable |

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
