# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T02:41:26.573Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 570 | 1380 | usable |
| gofrantic.com | 200 | 798 | 1332 | usable |
| thecolony.ai | 200 | 718 | 1644 | usable |
| make.fun | 200 | 841 | 1078 | usable |
| github.com | 200 | 3071 | 10222 | usable |
| api.github.com | 200 | 3636 | 3637 | usable |
| npmjs.com | 301 | 480 | 480 | usable |
| huggingface.co | 200 | 4357 | 7115 | usable |
| x402.org | 200 | 733 | 899 | usable |
| agentic.market | 200 | 1753 | 1838 | usable |
| api.cdp.coinbase.com | 404 | 3477 | 3477 | usable |
| basescan.org | 403 | 603 | 604 | usable |
| mainnet.base.org | 405 | 261 | 261 | usable |
| solana.com | 429 | 3702 | 3929 | usable |
| stripe.com | 307 | 459 | 459 | usable |
| anthropic.com | 301 | 494 | 494 | usable |
| openai.com | 200 | 299 | 513 | usable |
| api.openai.com | 421 | 2319 | 2320 | usable |
| together.ai | 301 | 1255 | 1255 | usable |
| groq.com | 200 | 269 | 333 | usable |
| ollama.com | 200 | 602 | 978 | usable |
| cloudflare.com | 301 | 499 | 499 | usable |
| vercel.com | 200 | 224 | 389 | usable |
| linear.app | 200 | 945 | 1251 | usable |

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
