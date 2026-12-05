# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T15:31:48.383Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 3460 | 11135 | usable |
| gofrantic.com | 200 | 3630 | 4317 | usable |
| thecolony.ai | 200 | 2930 | 4691 | usable |
| make.fun | 200 | 2670 | 3450 | usable |
| github.com | 200 | 3646 | 7545 | usable |
| api.github.com | 200 | 5062 | 5062 | usable |
| npmjs.com | 301 | 4010 | 4010 | usable |
| huggingface.co | 200 | 3852 | 5740 | usable |
| x402.org | 200 | 5585 | 7009 | usable |
| agentic.market | 200 | 6440 | 7727 | usable |
| api.cdp.coinbase.com | 404 | 2743 | 2743 | usable |
| basescan.org | 403 | 6258 | 6316 | usable |
| mainnet.base.org | 405 | 1612 | 1612 | usable |
| solana.com | 429 | 6911 | 7197 | usable |
| stripe.com | 307 | 3040 | 3040 | usable |
| anthropic.com | fail | 1394 | 1394 | connection failed before HTTP |
| openai.com | fail | 2278 | 2278 | connection failed before HTTP |
| api.openai.com | fail | 1782 | 1782 | connection failed before HTTP |
| together.ai | 200 | 5748 | 9963 | usable |
| groq.com | 200 | 1296 | 1949 | usable |
| ollama.com | 200 | 3752 | 4464 | usable |
| cloudflare.com | 200 | 6233 | 11133 | usable |
| vercel.com | 200 | 2038 | 5281 | usable |
| linear.app | 200 | 2236 | 6960 | usable |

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
