# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T14:33:08.117Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1749 | 4015 | usable |
| gofrantic.com | 200 | 1003 | 1841 | usable |
| thecolony.ai | 200 | 2127 | 3617 | usable |
| make.fun | 200 | 1010 | 1205 | usable |
| github.com | 200 | 684 | 12017 | usable |
| api.github.com | 200 | 409 | 409 | usable |
| npmjs.com | 301 | 706 | 706 | usable |
| huggingface.co | 200 | 2458 | 2997 | usable |
| x402.org | 200 | 664 | 1323 | usable |
| agentic.market | 200 | 1257 | 1504 | usable |
| api.cdp.coinbase.com | 404 | 1064 | 1064 | usable |
| basescan.org | 403 | 618 | 848 | usable |
| mainnet.base.org | 405 | 242 | 242 | usable |
| solana.com | 429 | 5371 | 5572 | usable |
| stripe.com | 307 | 833 | 833 | usable |
| anthropic.com | 301 | 675 | 675 | usable |
| openai.com | 200 | 295 | 503 | usable |
| api.openai.com | 421 | 2495 | 2495 | usable |
| together.ai | 301 | 865 | 865 | usable |
| groq.com | 200 | 664 | 5002 | usable |
| ollama.com | 200 | 2345 | 2348 | usable |
| cloudflare.com | 200 | 4172 | 14163 | usable |
| vercel.com | 200 | 694 | 12005 | usable |
| linear.app | 200 | 907 | 1202 | usable |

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
