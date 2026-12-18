# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T18:32:55.082Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 657 | 2320 | usable |
| gofrantic.com | 200 | 870 | 2285 | usable |
| thecolony.ai | 200 | 601 | 1417 | usable |
| make.fun | 200 | 942 | 1362 | usable |
| github.com | 200 | 333 | 5277 | usable |
| api.github.com | 200 | 535 | 535 | usable |
| npmjs.com | 301 | 603 | 603 | usable |
| huggingface.co | 200 | 1341 | 1943 | usable |
| x402.org | 200 | 714 | 1484 | usable |
| agentic.market | 200 | 2152 | 2599 | usable |
| api.cdp.coinbase.com | 404 | 1856 | 1856 | usable |
| basescan.org | 403 | 1060 | 1060 | usable |
| mainnet.base.org | 405 | 334 | 334 | usable |
| solana.com | 429 | 2893 | 3206 | usable |
| stripe.com | 307 | 1707 | 1707 | usable |
| anthropic.com | 301 | 749 | 1037 | usable |
| openai.com | 200 | 271 | 493 | usable |
| api.openai.com | 421 | 5370 | 5371 | usable |
| together.ai | 301 | 899 | 899 | usable |
| groq.com | 200 | 660 | 1100 | usable |
| ollama.com | 200 | 715 | 920 | usable |
| cloudflare.com | 301 | 666 | 666 | usable |
| vercel.com | 200 | 1436 | 12003 | usable |
| linear.app | 200 | 854 | 1500 | usable |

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
