# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T07:32:54.654Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 820 | 2403 | usable |
| gofrantic.com | 200 | 854 | 1289 | usable |
| thecolony.ai | 200 | 762 | 4249 | usable |
| make.fun | 200 | 1236 | 2110 | usable |
| github.com | 200 | 288 | 12006 | usable |
| api.github.com | 200 | 373 | 373 | usable |
| npmjs.com | 301 | 666 | 666 | usable |
| huggingface.co | 200 | 2661 | 3880 | usable |
| x402.org | 200 | 788 | 1747 | usable |
| agentic.market | 200 | 1636 | 1892 | usable |
| api.cdp.coinbase.com | 404 | 1594 | 1594 | usable |
| basescan.org | 403 | 952 | 2272 | usable |
| mainnet.base.org | 405 | 669 | 669 | usable |
| solana.com | 429 | 2778 | 6168 | usable |
| stripe.com | 307 | 1770 | 1770 | usable |
| anthropic.com | 301 | 619 | 619 | usable |
| openai.com | 200 | 682 | 1517 | usable |
| api.openai.com | 421 | 2783 | 2783 | usable |
| together.ai | 301 | 1340 | 1340 | usable |
| groq.com | 200 | 3111 | 3514 | usable |
| ollama.com | 200 | 1032 | 1796 | usable |
| cloudflare.com | 301 | 475 | 475 | usable |
| vercel.com | 200 | 1013 | 12012 | usable |
| linear.app | 200 | 1430 | 2651 | usable |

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
