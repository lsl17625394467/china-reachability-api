# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T11:32:54.192Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 698 | 2287 | usable |
| gofrantic.com | 200 | 1277 | 2888 | usable |
| thecolony.ai | 200 | 943 | 2254 | usable |
| make.fun | 200 | 855 | 1202 | usable |
| github.com | 200 | 218 | 12006 | usable |
| api.github.com | 200 | 309 | 309 | usable |
| npmjs.com | 301 | 1179 | 1179 | usable |
| huggingface.co | 200 | 1912 | 2661 | usable |
| x402.org | 200 | 771 | 1102 | usable |
| agentic.market | 200 | 2360 | 2683 | usable |
| api.cdp.coinbase.com | 404 | 3261 | 3261 | usable |
| basescan.org | 403 | 901 | 2904 | usable |
| mainnet.base.org | 405 | 243 | 243 | usable |
| solana.com | 429 | 3845 | 3856 | usable |
| stripe.com | 307 | 903 | 903 | usable |
| anthropic.com | 301 | 460 | 460 | usable |
| openai.com | 200 | 312 | 568 | usable |
| api.openai.com | 421 | 1738 | 1738 | usable |
| together.ai | 301 | 1549 | 2228 | usable |
| groq.com | 200 | 885 | 3216 | usable |
| ollama.com | 200 | 739 | 1681 | usable |
| cloudflare.com | 301 | 635 | 635 | usable |
| vercel.com | 200 | 682 | 12004 | usable |
| linear.app | 200 | 567 | 864 | usable |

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
