# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-02T23:55:28.363Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 524 | 975 | usable |
| gofrantic.com | 200 | 774 | 1124 | usable |
| thecolony.ai | 200 | 657 | 1115 | usable |
| make.fun | 200 | 1089 | 1326 | usable |
| github.com | fail | 0 | 12014 | connection failed before HTTP |
| api.github.com | 200 | 1221 | 1221 | usable |
| npmjs.com | 301 | 625 | 625 | usable |
| huggingface.co | fail | 12004 | 12004 | connection failed before HTTP |
| x402.org | 200 | 867 | 1083 | usable |
| agentic.market | 200 | 1714 | 1792 | usable |
| api.cdp.coinbase.com | fail | 12015 | 12015 | connection failed before HTTP |
| basescan.org | 403 | 548 | 551 | usable |
| mainnet.base.org | 405 | 220 | 220 | usable |
| solana.com | fail | 12007 | 12007 | connection failed before HTTP |
| stripe.com | 307 | 455 | 455 | usable |
| anthropic.com | 301 | 649 | 649 | usable |
| openai.com | 200 | 281 | 525 | usable |
| api.openai.com | fail | 12001 | 12001 | connection failed before HTTP |
| together.ai | 301 | 619 | 619 | usable |
| groq.com | 200 | 512 | 576 | usable |
| ollama.com | 200 | 550 | 589 | usable |
| cloudflare.com | 301 | 608 | 608 | usable |
| vercel.com | 200 | 285 | 542 | usable |
| linear.app | 200 | 943 | 1269 | usable |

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
