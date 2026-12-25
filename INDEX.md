# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-25T05:20:50.443Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 694 | 2267 | usable |
| gofrantic.com | 200 | 844 | 1501 | usable |
| thecolony.ai | 200 | 1204 | 3156 | usable |
| make.fun | 200 | 1155 | 1908 | usable |
| github.com | 200 | 2741 | 6120 | usable |
| api.github.com | 200 | 326 | 1004 | usable |
| npmjs.com | 301 | 480 | 480 | usable |
| huggingface.co | 200 | 2877 | 5534 | usable |
| x402.org | 200 | 762 | 1429 | usable |
| agentic.market | 200 | 1610 | 1705 | usable |
| api.cdp.coinbase.com | 404 | 2051 | 2051 | usable |
| basescan.org | 403 | 648 | 649 | usable |
| mainnet.base.org | 405 | 230 | 230 | usable |
| solana.com | 429 | 4146 | 4441 | usable |
| stripe.com | 307 | 874 | 874 | usable |
| anthropic.com | 301 | 478 | 478 | usable |
| openai.com | 200 | 391 | 607 | usable |
| api.openai.com | 421 | 1806 | 1806 | usable |
| together.ai | 200 | 4645 | 12042 | usable |
| groq.com | 200 | 781 | 1189 | usable |
| ollama.com | 200 | 618 | 1119 | usable |
| cloudflare.com | 301 | 476 | 476 | usable |
| vercel.com | 200 | 186 | 361 | usable |
| linear.app | 200 | 928 | 1223 | usable |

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
