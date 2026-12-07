# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T05:31:15.642Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **20/24 usable**, 4 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 3300 | 5360 | usable |
| gofrantic.com | 200 | 614 | 1044 | usable |
| thecolony.ai | 200 | 370 | 688 | usable |
| make.fun | 200 | 1303 | 1795 | usable |
| github.com | 200 | 441 | 833 | usable |
| api.github.com | fail | 5001 | 5001 | connection failed before HTTP |
| npmjs.com | 301 | 303 | 303 | usable |
| huggingface.co | 200 | 740 | 872 | usable |
| x402.org | 200 | 783 | 875 | usable |
| agentic.market | 200 | 1250 | 1494 | usable |
| api.cdp.coinbase.com | 404 | 612 | 612 | usable |
| basescan.org | 403 | 354 | 354 | usable |
| mainnet.base.org | 405 | 255 | 256 | usable |
| solana.com | 429 | 298 | 332 | usable |
| stripe.com | 307 | 820 | 820 | usable |
| anthropic.com | fail | 429 | 429 | connection failed before HTTP |
| openai.com | fail | 194 | 194 | connection failed before HTTP |
| api.openai.com | fail | 193 | 193 | connection failed before HTTP |
| together.ai | 301 | 586 | 586 | usable |
| groq.com | 200 | 333 | 399 | usable |
| ollama.com | 200 | 541 | 543 | usable |
| cloudflare.com | 301 | 1380 | 1380 | usable |
| vercel.com | 200 | 431 | 855 | usable |
| linear.app | 200 | 1421 | 2048 | usable |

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
