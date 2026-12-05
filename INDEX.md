# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T23:31:06.337Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 597 | 880 | usable |
| gofrantic.com | 200 | 974 | 1202 | usable |
| thecolony.ai | 200 | 580 | 805 | usable |
| make.fun | 200 | 775 | 908 | usable |
| github.com | 200 | 935 | 1336 | usable |
| api.github.com | 200 | 908 | 908 | usable |
| npmjs.com | 301 | 564 | 564 | usable |
| huggingface.co | 200 | 879 | 1106 | usable |
| x402.org | 200 | 889 | 1090 | usable |
| agentic.market | 200 | 1721 | 1896 | usable |
| api.cdp.coinbase.com | 404 | 823 | 823 | usable |
| basescan.org | 403 | 567 | 578 | usable |
| mainnet.base.org | 405 | 799 | 799 | usable |
| solana.com | 429 | 555 | 616 | usable |
| stripe.com | 307 | 878 | 878 | usable |
| anthropic.com | fail | 624 | 624 | connection failed before HTTP |
| openai.com | fail | 418 | 418 | connection failed before HTTP |
| api.openai.com | fail | 452 | 452 | connection failed before HTTP |
| together.ai | 301 | 814 | 815 | usable |
| groq.com | 200 | 798 | 919 | usable |
| ollama.com | 200 | 784 | 810 | usable |
| cloudflare.com | 301 | 535 | 535 | usable |
| vercel.com | 200 | 573 | 918 | usable |
| linear.app | 200 | 1969 | 2349 | usable |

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
