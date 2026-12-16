# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T04:33:10.270Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 777 | 2337 | usable |
| gofrantic.com | 200 | 1088 | 3075 | usable |
| thecolony.ai | 200 | 759 | 2071 | usable |
| make.fun | 200 | 984 | 1517 | usable |
| github.com | 200 | 2362 | 5267 | usable |
| api.github.com | 200 | 1456 | 1456 | usable |
| npmjs.com | 301 | 1147 | 1148 | usable |
| huggingface.co | 200 | 5832 | 7607 | usable |
| x402.org | 200 | 1149 | 1587 | usable |
| agentic.market | 200 | 2810 | 3260 | usable |
| api.cdp.coinbase.com | 404 | 2671 | 2671 | usable |
| basescan.org | 403 | 927 | 1212 | usable |
| mainnet.base.org | 405 | 251 | 251 | usable |
| solana.com | 429 | 3683 | 4041 | usable |
| stripe.com | 307 | 1048 | 1048 | usable |
| anthropic.com | 301 | 1328 | 1952 | usable |
| openai.com | 200 | 729 | 1623 | usable |
| api.openai.com | 421 | 5701 | 5702 | usable |
| together.ai | 301 | 738 | 738 | usable |
| groq.com | 200 | 1963 | 2536 | usable |
| ollama.com | 200 | 3384 | 3778 | usable |
| cloudflare.com | 301 | 1089 | 1089 | usable |
| vercel.com | 200 | 1460 | 12003 | usable |
| linear.app | 200 | 1189 | 2341 | usable |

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
