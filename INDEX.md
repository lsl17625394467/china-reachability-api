# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T09:20:50.770Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 517 | 2251 | usable |
| gofrantic.com | 200 | 729 | 1516 | usable |
| thecolony.ai | 200 | 1173 | 3316 | usable |
| make.fun | 200 | 1075 | 1330 | usable |
| github.com | 200 | 443 | 12001 | usable |
| api.github.com | 200 | 755 | 756 | usable |
| npmjs.com | 301 | 467 | 467 | usable |
| huggingface.co | fail | 12005 | 12005 | connection failed before HTTP |
| x402.org | 200 | 1622 | 2332 | usable |
| agentic.market | 200 | 1355 | 1674 | usable |
| api.cdp.coinbase.com | fail | 12013 | 12013 | connection failed before HTTP |
| basescan.org | 403 | 891 | 894 | usable |
| mainnet.base.org | 405 | 246 | 246 | usable |
| solana.com | 429 | 2424 | 3336 | usable |
| stripe.com | 307 | 1191 | 1191 | usable |
| anthropic.com | 301 | 481 | 481 | usable |
| openai.com | 200 | 313 | 554 | usable |
| api.openai.com | 421 | 3463 | 3463 | usable |
| together.ai | fail | 16 | 16 | connection failed before HTTP |
| groq.com | 200 | 823 | 1928 | usable |
| ollama.com | 200 | 931 | 1990 | usable |
| cloudflare.com | 301 | 657 | 657 | usable |
| vercel.com | 200 | 178 | 357 | usable |
| linear.app | 200 | 898 | 1183 | usable |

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
