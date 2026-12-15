# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-15T04:32:50.295Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1047 | 3036 | usable |
| gofrantic.com | 200 | 994 | 2217 | usable |
| thecolony.ai | 200 | 825 | 2444 | usable |
| make.fun | 200 | 1545 | 1929 | usable |
| github.com | 200 | 470 | 12013 | usable |
| api.github.com | 200 | 1151 | 1151 | usable |
| npmjs.com | 301 | 563 | 563 | usable |
| huggingface.co | 200 | 4933 | 6025 | usable |
| x402.org | 200 | 2104 | 2958 | usable |
| agentic.market | 200 | 1316 | 1561 | usable |
| api.cdp.coinbase.com | 404 | 1382 | 1382 | usable |
| basescan.org | 403 | 1924 | 2345 | usable |
| mainnet.base.org | 405 | 241 | 241 | usable |
| solana.com | 429 | 1119 | 1285 | usable |
| stripe.com | 307 | 857 | 857 | usable |
| anthropic.com | 301 | 462 | 462 | usable |
| openai.com | 200 | 354 | 621 | usable |
| api.openai.com | 421 | 1503 | 1503 | usable |
| together.ai | 301 | 625 | 625 | usable |
| groq.com | 200 | 1698 | 2328 | usable |
| ollama.com | 200 | 549 | 750 | usable |
| cloudflare.com | 301 | 677 | 678 | usable |
| vercel.com | 200 | 699 | 12005 | usable |
| linear.app | 200 | 1678 | 1955 | usable |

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
