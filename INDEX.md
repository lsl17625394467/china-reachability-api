# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-31T06:41:05.545Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 530 | 1704 | usable |
| gofrantic.com | 200 | 1183 | 1917 | usable |
| thecolony.ai | 200 | 1437 | 2280 | usable |
| make.fun | 200 | 928 | 1470 | usable |
| github.com | 200 | 842 | 1508 | usable |
| api.github.com | 200 | 517 | 517 | usable |
| npmjs.com | 301 | 1272 | 1272 | usable |
| huggingface.co | 200 | 1043 | 1394 | usable |
| x402.org | 200 | 817 | 1181 | usable |
| agentic.market | 200 | 2318 | 2640 | usable |
| api.cdp.coinbase.com | 404 | 2061 | 2062 | usable |
| basescan.org | 403 | 1210 | 1211 | usable |
| mainnet.base.org | 405 | 248 | 248 | usable |
| solana.com | 429 | 685 | 753 | usable |
| stripe.com | 307 | 455 | 456 | usable |
| anthropic.com | 301 | 1141 | 1141 | usable |
| openai.com | 200 | 303 | 520 | usable |
| api.openai.com | fail | 12009 | 12009 | connection failed before HTTP |
| together.ai | 301 | 794 | 794 | usable |
| groq.com | 200 | 304 | 367 | usable |
| ollama.com | 200 | 737 | 1524 | usable |
| cloudflare.com | 301 | 721 | 721 | usable |
| vercel.com | 200 | 239 | 412 | usable |
| linear.app | 200 | 820 | 1125 | usable |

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
