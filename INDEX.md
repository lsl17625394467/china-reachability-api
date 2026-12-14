# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T18:32:49.051Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 531 | 3049 | usable |
| gofrantic.com | 200 | 665 | 1137 | usable |
| thecolony.ai | 200 | 1551 | 2856 | usable |
| make.fun | 200 | 889 | 1391 | usable |
| github.com | 200 | 1022 | 1579 | usable |
| api.github.com | 200 | 978 | 978 | usable |
| npmjs.com | 301 | 454 | 454 | usable |
| huggingface.co | 200 | 1210 | 1475 | usable |
| x402.org | 200 | 818 | 979 | usable |
| agentic.market | 200 | 2150 | 2465 | usable |
| api.cdp.coinbase.com | 404 | 916 | 916 | usable |
| basescan.org | 403 | 809 | 810 | usable |
| mainnet.base.org | 405 | 241 | 241 | usable |
| solana.com | 429 | 867 | 875 | usable |
| stripe.com | 307 | 857 | 857 | usable |
| anthropic.com | 301 | 483 | 670 | usable |
| openai.com | 200 | 272 | 494 | usable |
| api.openai.com | 421 | 841 | 841 | usable |
| together.ai | 200 | 2147 | 2735 | usable |
| groq.com | 200 | 677 | 1303 | usable |
| ollama.com | 200 | 533 | 731 | usable |
| cloudflare.com | 301 | 480 | 480 | usable |
| vercel.com | 200 | 647 | 3516 | usable |
| linear.app | 200 | 957 | 1254 | usable |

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
