# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-22T10:20:31.012Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 516 | 1885 | usable |
| gofrantic.com | 200 | 687 | 1270 | usable |
| thecolony.ai | 200 | 793 | 1758 | usable |
| make.fun | 200 | 999 | 1241 | usable |
| github.com | 200 | 1261 | 2232 | usable |
| api.github.com | 200 | 286 | 286 | usable |
| npmjs.com | 301 | 501 | 501 | usable |
| huggingface.co | 200 | 1284 | 1847 | usable |
| x402.org | 200 | 730 | 1073 | usable |
| agentic.market | 200 | 2639 | 2777 | usable |
| api.cdp.coinbase.com | 404 | 2597 | 2597 | usable |
| basescan.org | 403 | 851 | 1964 | usable |
| mainnet.base.org | 405 | 223 | 223 | usable |
| solana.com | 429 | 1033 | 1589 | usable |
| stripe.com | 307 | 1018 | 1018 | usable |
| anthropic.com | 301 | 482 | 664 | usable |
| openai.com | 200 | 325 | 538 | usable |
| api.openai.com | 421 | 988 | 988 | usable |
| together.ai | 200 | 3523 | 6134 | usable |
| groq.com | 200 | 2563 | 5200 | usable |
| ollama.com | 200 | 868 | 1276 | usable |
| cloudflare.com | 301 | 499 | 499 | usable |
| vercel.com | 200 | 1974 | 12007 | usable |
| linear.app | 200 | 926 | 1231 | usable |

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
