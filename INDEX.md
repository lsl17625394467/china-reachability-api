# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-18T01:32:52.010Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 854 | 3533 | usable |
| gofrantic.com | 200 | 740 | 1285 | usable |
| thecolony.ai | 200 | 618 | 1286 | usable |
| make.fun | 200 | 1540 | 1744 | usable |
| github.com | 200 | 1217 | 3086 | usable |
| api.github.com | 200 | 735 | 735 | usable |
| npmjs.com | 301 | 747 | 748 | usable |
| huggingface.co | 200 | 1850 | 2537 | usable |
| x402.org | 200 | 983 | 1205 | usable |
| agentic.market | 200 | 2341 | 2661 | usable |
| api.cdp.coinbase.com | 404 | 1132 | 1132 | usable |
| basescan.org | 403 | 691 | 1988 | usable |
| mainnet.base.org | 405 | 223 | 223 | usable |
| solana.com | 429 | 1448 | 1597 | usable |
| stripe.com | 307 | 430 | 430 | usable |
| anthropic.com | 301 | 459 | 459 | usable |
| openai.com | 200 | 267 | 490 | usable |
| api.openai.com | 421 | 1049 | 1049 | usable |
| together.ai | 301 | 731 | 731 | usable |
| groq.com | 200 | 373 | 438 | usable |
| ollama.com | 200 | 624 | 1113 | usable |
| cloudflare.com | 301 | 612 | 612 | usable |
| vercel.com | 200 | 274 | 522 | usable |
| linear.app | 200 | 1799 | 2048 | usable |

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
