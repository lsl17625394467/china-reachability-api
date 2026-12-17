# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-17T10:32:52.395Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 550 | 2423 | usable |
| gofrantic.com | 200 | 689 | 1306 | usable |
| thecolony.ai | 200 | 939 | 3783 | usable |
| make.fun | 200 | 733 | 1398 | usable |
| github.com | 200 | 865 | 12004 | usable |
| api.github.com | 200 | 1143 | 1143 | usable |
| npmjs.com | 301 | 650 | 650 | usable |
| huggingface.co | 200 | 2823 | 3253 | usable |
| x402.org | 200 | 534 | 1283 | usable |
| agentic.market | 200 | 3481 | 3619 | usable |
| api.cdp.coinbase.com | 404 | 1291 | 1291 | usable |
| basescan.org | 403 | 649 | 650 | usable |
| mainnet.base.org | 405 | 263 | 263 | usable |
| solana.com | 429 | 1422 | 1422 | usable |
| stripe.com | 307 | 2419 | 2419 | usable |
| anthropic.com | 301 | 681 | 681 | usable |
| openai.com | 200 | 329 | 553 | usable |
| api.openai.com | 421 | 2799 | 2799 | usable |
| together.ai | 301 | 1608 | 2174 | usable |
| groq.com | 200 | 1722 | 1934 | usable |
| ollama.com | 200 | 778 | 1392 | usable |
| cloudflare.com | 301 | 1175 | 1175 | usable |
| vercel.com | 200 | 745 | 12006 | usable |
| linear.app | 200 | 626 | 922 | usable |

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
