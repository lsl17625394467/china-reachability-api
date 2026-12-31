# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T11:41:28.250Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 544 | 1649 | usable |
| gofrantic.com | 200 | 720 | 1379 | usable |
| thecolony.ai | 521 | 633 | 635 | usable |
| make.fun | 200 | 778 | 1235 | usable |
| github.com | fail | 22 | 22 | connection failed before HTTP |
| api.github.com | 200 | 374 | 374 | usable |
| npmjs.com | 301 | 469 | 469 | usable |
| huggingface.co | 200 | 5146 | 10502 | usable |
| x402.org | 200 | 740 | 1098 | usable |
| agentic.market | 200 | 1262 | 1592 | usable |
| api.cdp.coinbase.com | 404 | 2705 | 2705 | usable |
| basescan.org | 403 | 664 | 665 | usable |
| mainnet.base.org | 405 | 244 | 244 | usable |
| solana.com | 429 | 806 | 1117 | usable |
| stripe.com | 307 | 457 | 457 | usable |
| anthropic.com | 301 | 1402 | 1402 | usable |
| openai.com | 200 | 287 | 527 | usable |
| api.openai.com | fail | 12007 | 12007 | connection failed before HTTP |
| together.ai | 301 | 906 | 906 | usable |
| groq.com | 200 | 356 | 421 | usable |
| ollama.com | 200 | 586 | 935 | usable |
| cloudflare.com | 301 | 508 | 508 | usable |
| vercel.com | 200 | 189 | 368 | usable |
| linear.app | 200 | 1313 | 1590 | usable |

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
