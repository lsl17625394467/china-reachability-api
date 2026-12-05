# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T20:31:05.565Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 842 | 1218 | usable |
| gofrantic.com | 200 | 973 | 1333 | usable |
| thecolony.ai | 200 | 1071 | 1366 | usable |
| make.fun | 200 | 748 | 877 | usable |
| github.com | 200 | 666 | 965 | usable |
| api.github.com | 200 | 680 | 680 | usable |
| npmjs.com | 301 | 558 | 558 | usable |
| huggingface.co | 200 | 632 | 812 | usable |
| x402.org | 200 | 884 | 1085 | usable |
| agentic.market | 200 | 1723 | 1898 | usable |
| api.cdp.coinbase.com | 404 | 795 | 795 | usable |
| basescan.org | 403 | 602 | 612 | usable |
| mainnet.base.org | 405 | 565 | 565 | usable |
| solana.com | 429 | 564 | 632 | usable |
| stripe.com | 307 | 830 | 830 | usable |
| anthropic.com | fail | 447 | 447 | connection failed before HTTP |
| openai.com | fail | 427 | 427 | connection failed before HTTP |
| api.openai.com | fail | 425 | 425 | connection failed before HTTP |
| together.ai | 301 | 831 | 832 | usable |
| groq.com | 200 | 843 | 969 | usable |
| ollama.com | 200 | 1386 | 1405 | usable |
| cloudflare.com | 301 | 550 | 550 | usable |
| vercel.com | 200 | 855 | 1233 | usable |
| linear.app | 200 | 1197 | 1694 | usable |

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
