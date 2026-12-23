# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T01:20:27.311Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 565 | 1052 | usable |
| gofrantic.com | 200 | 999 | 1271 | usable |
| thecolony.ai | 200 | 531 | 873 | usable |
| make.fun | 200 | 800 | 1022 | usable |
| github.com | 200 | 299 | 721 | usable |
| api.github.com | 200 | 290 | 290 | usable |
| npmjs.com | 301 | 537 | 537 | usable |
| huggingface.co | 200 | 912 | 1081 | usable |
| x402.org | 200 | 769 | 932 | usable |
| agentic.market | 200 | 1563 | 1700 | usable |
| api.cdp.coinbase.com | 404 | 2248 | 2248 | usable |
| basescan.org | 403 | 676 | 677 | usable |
| mainnet.base.org | 405 | 239 | 239 | usable |
| solana.com | 429 | 1529 | 1533 | usable |
| stripe.com | 307 | 435 | 436 | usable |
| anthropic.com | 301 | 463 | 463 | usable |
| openai.com | 200 | 278 | 523 | usable |
| api.openai.com | 421 | 2700 | 2700 | usable |
| together.ai | 200 | 2673 | 3603 | usable |
| groq.com | 200 | 288 | 353 | usable |
| ollama.com | 200 | 551 | 807 | usable |
| cloudflare.com | 301 | 493 | 493 | usable |
| vercel.com | 200 | 322 | 579 | usable |
| linear.app | 200 | 901 | 1197 | usable |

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
