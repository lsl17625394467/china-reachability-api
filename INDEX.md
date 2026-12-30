# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T16:41:10.730Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 911 | 3506 | usable |
| gofrantic.com | 200 | 810 | 3742 | usable |
| thecolony.ai | 200 | 847 | 6386 | usable |
| make.fun | 200 | 1123 | 2043 | usable |
| github.com | 200 | 1746 | 12004 | usable |
| api.github.com | 200 | 326 | 755 | usable |
| npmjs.com | 301 | 673 | 673 | usable |
| huggingface.co | 200 | 1553 | 2915 | usable |
| x402.org | 200 | 1232 | 1925 | usable |
| agentic.market | 200 | 1883 | 2128 | usable |
| api.cdp.coinbase.com | 404 | 1841 | 1841 | usable |
| basescan.org | 403 | 895 | 898 | usable |
| mainnet.base.org | 405 | 262 | 262 | usable |
| solana.com | fail | 12003 | 12003 | connection failed before HTTP |
| stripe.com | 307 | 440 | 440 | usable |
| anthropic.com | 301 | 2597 | 2597 | usable |
| openai.com | 200 | 488 | 971 | usable |
| api.openai.com | fail | 12001 | 12001 | connection failed before HTTP |
| together.ai | 301 | 1723 | 2297 | usable |
| groq.com | 200 | 504 | 569 | usable |
| ollama.com | 200 | 1186 | 1318 | usable |
| cloudflare.com | 301 | 1334 | 1334 | usable |
| vercel.com | 200 | 154 | 313 | usable |
| linear.app | 200 | 1668 | 1948 | usable |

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
