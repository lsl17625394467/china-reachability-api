# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-02T19:55:28.283Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 586 | 1199 | usable |
| gofrantic.com | 200 | 847 | 1166 | usable |
| thecolony.ai | 200 | 676 | 1070 | usable |
| make.fun | 200 | 765 | 966 | usable |
| github.com | fail | 0 | 12008 | connection failed before HTTP |
| api.github.com | 200 | 298 | 298 | usable |
| npmjs.com | 301 | 612 | 612 | usable |
| huggingface.co | fail | 12002 | 12002 | connection failed before HTTP |
| x402.org | 200 | 989 | 1229 | usable |
| agentic.market | 200 | 1672 | 1749 | usable |
| api.cdp.coinbase.com | fail | 12012 | 12012 | connection failed before HTTP |
| basescan.org | 403 | 637 | 637 | usable |
| mainnet.base.org | 405 | 228 | 228 | usable |
| solana.com | fail | 12002 | 12002 | connection failed before HTTP |
| stripe.com | 307 | 426 | 426 | usable |
| anthropic.com | 301 | 612 | 612 | usable |
| openai.com | 200 | 295 | 505 | usable |
| api.openai.com | fail | 12008 | 12008 | connection failed before HTTP |
| together.ai | 301 | 830 | 830 | usable |
| groq.com | 200 | 274 | 337 | usable |
| ollama.com | 200 | 768 | 813 | usable |
| cloudflare.com | 301 | 676 | 676 | usable |
| vercel.com | 200 | 256 | 508 | usable |
| linear.app | 200 | 741 | 1073 | usable |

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
