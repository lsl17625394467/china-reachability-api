# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T09:31:10.390Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 962 | 1662 | usable |
| gofrantic.com | 200 | 902 | 1233 | usable |
| thecolony.ai | 200 | 1158 | 1632 | usable |
| make.fun | 200 | 1134 | 1355 | usable |
| github.com | 200 | 1119 | 1913 | usable |
| api.github.com | 200 | 732 | 733 | usable |
| npmjs.com | 301 | 572 | 572 | usable |
| huggingface.co | 200 | 783 | 1393 | usable |
| x402.org | 200 | 719 | 1048 | usable |
| agentic.market | 200 | 1744 | 1885 | usable |
| api.cdp.coinbase.com | 404 | 1022 | 1023 | usable |
| basescan.org | 403 | 1673 | 1679 | usable |
| mainnet.base.org | 405 | 666 | 666 | usable |
| solana.com | 429 | 1267 | 1327 | usable |
| stripe.com | 307 | 1748 | 1748 | usable |
| anthropic.com | 301 | 771 | 771 | usable |
| openai.com | 200 | 581 | 1287 | usable |
| api.openai.com | 421 | 2010 | 2010 | usable |
| together.ai | 301 | 958 | 958 | usable |
| groq.com | 200 | 829 | 1355 | usable |
| ollama.com | 200 | 1339 | 1454 | usable |
| cloudflare.com | 301 | 724 | 724 | usable |
| vercel.com | 200 | 665 | 1329 | usable |
| linear.app | 200 | 1308 | 2360 | usable |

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
