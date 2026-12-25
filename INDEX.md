# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T03:20:28.356Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 499 | 1535 | usable |
| gofrantic.com | 200 | 857 | 1421 | usable |
| thecolony.ai | 200 | 1145 | 2604 | usable |
| make.fun | 200 | 1012 | 1637 | usable |
| github.com | 200 | 324 | 8888 | usable |
| api.github.com | 200 | 464 | 464 | usable |
| npmjs.com | 301 | 474 | 474 | usable |
| huggingface.co | 200 | 1895 | 2657 | usable |
| x402.org | 200 | 1258 | 1589 | usable |
| agentic.market | 200 | 1330 | 1649 | usable |
| api.cdp.coinbase.com | 404 | 2688 | 2688 | usable |
| basescan.org | 403 | 624 | 864 | usable |
| mainnet.base.org | 405 | 231 | 232 | usable |
| solana.com | 429 | 2069 | 2412 | usable |
| stripe.com | 307 | 838 | 838 | usable |
| anthropic.com | 301 | 478 | 478 | usable |
| openai.com | 200 | 279 | 490 | usable |
| api.openai.com | 421 | 2227 | 2227 | usable |
| together.ai | 301 | 1715 | 1715 | usable |
| groq.com | 200 | 675 | 1524 | usable |
| ollama.com | 200 | 571 | 828 | usable |
| cloudflare.com | 301 | 503 | 503 | usable |
| vercel.com | 200 | 178 | 350 | usable |
| linear.app | 200 | 1674 | 1970 | usable |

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
