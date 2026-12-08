# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T02:31:10.324Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 6713 | 12011 | usable |
| gofrantic.com | 200 | 2160 | 6001 | usable |
| thecolony.ai | 200 | 7267 | 12002 | usable |
| make.fun | 200 | 6840 | 9258 | usable |
| github.com | 200 | 1275 | 12009 | usable |
| api.github.com | 200 | 6448 | 6448 | usable |
| npmjs.com | 301 | 1052 | 1052 | usable |
| huggingface.co | 200 | 1290 | 5302 | usable |
| x402.org | 200 | 6094 | 8359 | usable |
| agentic.market | 200 | 2354 | 4852 | usable |
| api.cdp.coinbase.com | 404 | 910 | 910 | usable |
| basescan.org | 403 | 967 | 1672 | usable |
| mainnet.base.org | 405 | 6688 | 6688 | usable |
| solana.com | 429 | 6361 | 6809 | usable |
| stripe.com | 307 | 979 | 979 | usable |
| anthropic.com | 200 | 1134 | 1365 | usable |
| openai.com | 200 | 546 | 862 | usable |
| api.openai.com | 421 | 393 | 394 | usable |
| together.ai | 301 | 1834 | 1835 | usable |
| groq.com | 200 | 2396 | 4047 | usable |
| ollama.com | 200 | 1666 | 2176 | usable |
| cloudflare.com | 301 | 641 | 641 | usable |
| vercel.com | 200 | 1420 | 12009 | usable |
| linear.app | 200 | 7945 | 12006 | usable |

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
