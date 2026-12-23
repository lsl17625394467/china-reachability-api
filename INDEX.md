# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T02:20:30.605Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 798 | 4682 | usable |
| gofrantic.com | 200 | 741 | 1244 | usable |
| thecolony.ai | 200 | 708 | 1680 | usable |
| make.fun | 200 | 708 | 880 | usable |
| github.com | 200 | 1845 | 2999 | usable |
| api.github.com | 200 | 333 | 333 | usable |
| npmjs.com | 301 | 786 | 786 | usable |
| huggingface.co | 200 | 1298 | 1712 | usable |
| x402.org | 200 | 765 | 931 | usable |
| agentic.market | 200 | 1767 | 1904 | usable |
| api.cdp.coinbase.com | 404 | 1117 | 1117 | usable |
| basescan.org | 403 | 1734 | 1734 | usable |
| mainnet.base.org | 405 | 222 | 223 | usable |
| solana.com | 429 | 1678 | 1691 | usable |
| stripe.com | 307 | 436 | 436 | usable |
| anthropic.com | 301 | 488 | 488 | usable |
| openai.com | 200 | 278 | 512 | usable |
| api.openai.com | 421 | 3043 | 3044 | usable |
| together.ai | 200 | 2528 | 3820 | usable |
| groq.com | 200 | 600 | 724 | usable |
| ollama.com | 200 | 809 | 1303 | usable |
| cloudflare.com | 301 | 568 | 568 | usable |
| vercel.com | 200 | 341 | 594 | usable |
| linear.app | 200 | 614 | 908 | usable |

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
