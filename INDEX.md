# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T11:20:37.423Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 633 | 5940 | usable |
| gofrantic.com | 200 | 847 | 2333 | usable |
| thecolony.ai | 200 | 597 | 3640 | usable |
| make.fun | 200 | 1600 | 2287 | usable |
| github.com | 200 | 2730 | 6727 | usable |
| api.github.com | 200 | 3022 | 3022 | usable |
| npmjs.com | 301 | 458 | 458 | usable |
| huggingface.co | 200 | 2531 | 3827 | usable |
| x402.org | 200 | 851 | 1644 | usable |
| agentic.market | 200 | 1707 | 1807 | usable |
| api.cdp.coinbase.com | 404 | 2501 | 2501 | usable |
| basescan.org | 403 | 1829 | 2769 | usable |
| mainnet.base.org | 405 | 256 | 256 | usable |
| solana.com | 429 | 2286 | 2546 | usable |
| stripe.com | 307 | 991 | 991 | usable |
| anthropic.com | 301 | 679 | 679 | usable |
| openai.com | 200 | 323 | 565 | usable |
| api.openai.com | 421 | 2466 | 2466 | usable |
| together.ai | 301 | 843 | 843 | usable |
| groq.com | 200 | 1169 | 2396 | usable |
| ollama.com | 200 | 857 | 2710 | usable |
| cloudflare.com | 301 | 1270 | 1270 | usable |
| vercel.com | 200 | 3009 | 12000 | usable |
| linear.app | 200 | 728 | 1028 | usable |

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
