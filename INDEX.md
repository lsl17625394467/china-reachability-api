# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T14:33:01.745Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 550 | 1627 | usable |
| gofrantic.com | 200 | 1091 | 1886 | usable |
| thecolony.ai | 200 | 946 | 2724 | usable |
| make.fun | 200 | 1545 | 1981 | usable |
| github.com | 200 | 402 | 12007 | usable |
| api.github.com | 200 | 1842 | 1996 | usable |
| npmjs.com | 301 | 1691 | 1691 | usable |
| huggingface.co | 200 | 2675 | 5869 | usable |
| x402.org | 200 | 820 | 2405 | usable |
| agentic.market | 200 | 1853 | 2088 | usable |
| api.cdp.coinbase.com | 404 | 5059 | 5059 | usable |
| basescan.org | 403 | 631 | 873 | usable |
| mainnet.base.org | 405 | 251 | 251 | usable |
| solana.com | 429 | 4502 | 4576 | usable |
| stripe.com | 307 | 827 | 827 | usable |
| anthropic.com | 301 | 1478 | 1478 | usable |
| openai.com | 200 | 758 | 1757 | usable |
| api.openai.com | 421 | 5735 | 5736 | usable |
| together.ai | 301 | 720 | 720 | usable |
| groq.com | 200 | 696 | 2065 | usable |
| ollama.com | 200 | 576 | 767 | usable |
| cloudflare.com | 301 | 1418 | 1418 | usable |
| vercel.com | 200 | 659 | 12005 | usable |
| linear.app | 200 | 944 | 1243 | usable |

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
