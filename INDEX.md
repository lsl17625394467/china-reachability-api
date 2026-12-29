# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-29T22:41:13.980Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 541 | 1094 | usable |
| gofrantic.com | 200 | 883 | 1227 | usable |
| thecolony.ai | 200 | 824 | 1304 | usable |
| make.fun | 200 | 897 | 1125 | usable |
| github.com | 200 | 2059 | 3207 | usable |
| api.github.com | 200 | 1889 | 1889 | usable |
| npmjs.com | 301 | 472 | 472 | usable |
| huggingface.co | 200 | 1918 | 2599 | usable |
| x402.org | 200 | 673 | 832 | usable |
| agentic.market | 200 | 1682 | 1767 | usable |
| api.cdp.coinbase.com | 404 | 1857 | 1857 | usable |
| basescan.org | 403 | 755 | 757 | usable |
| mainnet.base.org | 405 | 227 | 227 | usable |
| solana.com | 429 | 1767 | 1942 | usable |
| stripe.com | 307 | 517 | 517 | usable |
| anthropic.com | 301 | 472 | 473 | usable |
| openai.com | 200 | 295 | 505 | usable |
| api.openai.com | 421 | 1734 | 1734 | usable |
| together.ai | 200 | 3844 | 4891 | usable |
| groq.com | 200 | 267 | 331 | usable |
| ollama.com | 200 | 536 | 786 | usable |
| cloudflare.com | 301 | 480 | 480 | usable |
| vercel.com | 200 | 218 | 397 | usable |
| linear.app | 200 | 674 | 942 | usable |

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
