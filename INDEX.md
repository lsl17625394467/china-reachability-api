# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T14:31:21.019Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 731 | 2154 | usable |
| gofrantic.com | 200 | 1527 | 2314 | usable |
| thecolony.ai | 200 | 983 | 1825 | usable |
| make.fun | 200 | 888 | 1099 | usable |
| github.com | 200 | 1015 | 2478 | usable |
| api.github.com | 200 | 771 | 772 | usable |
| npmjs.com | 301 | 726 | 726 | usable |
| huggingface.co | 200 | 817 | 1531 | usable |
| x402.org | 200 | 1131 | 1265 | usable |
| agentic.market | 200 | 3593 | 4080 | usable |
| api.cdp.coinbase.com | 404 | 762 | 762 | usable |
| basescan.org | 403 | 675 | 1245 | usable |
| mainnet.base.org | 405 | 898 | 898 | usable |
| solana.com | 429 | 695 | 865 | usable |
| stripe.com | 200 | 1237 | 4298 | usable |
| anthropic.com | 200 | 1715 | 2368 | usable |
| openai.com | 200 | 600 | 1830 | usable |
| api.openai.com | 421 | 1179 | 1179 | usable |
| together.ai | 301 | 2301 | 2301 | usable |
| groq.com | 200 | 3165 | 3781 | usable |
| ollama.com | 200 | 2139 | 2548 | usable |
| cloudflare.com | 301 | 2377 | 2377 | usable |
| vercel.com | 200 | 2798 | 5076 | usable |
| linear.app | 200 | 3420 | 5033 | usable |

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
