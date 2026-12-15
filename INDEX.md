# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T15:33:00.586Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 676 | 3126 | usable |
| gofrantic.com | 200 | 696 | 2148 | usable |
| thecolony.ai | 200 | 1621 | 4103 | usable |
| make.fun | 200 | 869 | 3763 | usable |
| github.com | 200 | 398 | 12015 | usable |
| api.github.com | 200 | 405 | 1979 | usable |
| npmjs.com | 301 | 469 | 469 | usable |
| huggingface.co | 200 | 3984 | 5257 | usable |
| x402.org | 200 | 949 | 1775 | usable |
| agentic.market | 200 | 1899 | 2184 | usable |
| api.cdp.coinbase.com | 404 | 8625 | 8625 | usable |
| basescan.org | 403 | 1100 | 1949 | usable |
| mainnet.base.org | 405 | 223 | 223 | usable |
| solana.com | 429 | 2326 | 3563 | usable |
| stripe.com | 307 | 1816 | 1816 | usable |
| anthropic.com | 301 | 711 | 711 | usable |
| openai.com | 200 | 731 | 1478 | usable |
| api.openai.com | 421 | 2546 | 2546 | usable |
| together.ai | 301 | 718 | 1396 | usable |
| groq.com | 200 | 684 | 1099 | usable |
| ollama.com | 200 | 1615 | 1757 | usable |
| cloudflare.com | 301 | 681 | 1257 | usable |
| vercel.com | 200 | 654 | 12011 | usable |
| linear.app | 200 | 1104 | 1930 | usable |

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
