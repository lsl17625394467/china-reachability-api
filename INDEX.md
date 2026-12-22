# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-22T09:20:29.754Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 524 | 2047 | usable |
| gofrantic.com | 200 | 677 | 1328 | usable |
| thecolony.ai | 200 | 1025 | 2723 | usable |
| make.fun | 200 | 989 | 1368 | usable |
| github.com | 200 | 1882 | 2774 | usable |
| api.github.com | 200 | 2741 | 2835 | usable |
| npmjs.com | 301 | 1437 | 1437 | usable |
| huggingface.co | 200 | 3326 | 3914 | usable |
| x402.org | 200 | 829 | 1353 | usable |
| agentic.market | 200 | 3442 | 3540 | usable |
| api.cdp.coinbase.com | 404 | 1403 | 1403 | usable |
| basescan.org | 403 | 580 | 581 | usable |
| mainnet.base.org | 405 | 232 | 232 | usable |
| solana.com | 429 | 3203 | 4016 | usable |
| stripe.com | 307 | 1017 | 1018 | usable |
| anthropic.com | 301 | 1053 | 1053 | usable |
| openai.com | 200 | 291 | 504 | usable |
| api.openai.com | 421 | 2028 | 2028 | usable |
| together.ai | 301 | 1794 | 1794 | usable |
| groq.com | 200 | 1530 | 3624 | usable |
| ollama.com | 200 | 1539 | 5480 | usable |
| cloudflare.com | 301 | 894 | 894 | usable |
| vercel.com | 200 | 890 | 12014 | usable |
| linear.app | 200 | 1888 | 2147 | usable |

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
