# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T22:20:31.261Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 570 | 1067 | usable |
| gofrantic.com | 200 | 806 | 1118 | usable |
| thecolony.ai | 200 | 683 | 1096 | usable |
| make.fun | 200 | 761 | 963 | usable |
| github.com | 200 | 303 | 723 | usable |
| api.github.com | 200 | 353 | 353 | usable |
| npmjs.com | 301 | 466 | 466 | usable |
| huggingface.co | 200 | 2194 | 2652 | usable |
| x402.org | 200 | 499 | 667 | usable |
| agentic.market | 200 | 1738 | 1833 | usable |
| api.cdp.coinbase.com | 404 | 2301 | 2301 | usable |
| basescan.org | 403 | 616 | 616 | usable |
| mainnet.base.org | 405 | 242 | 242 | usable |
| solana.com | 429 | 2382 | 2645 | usable |
| stripe.com | 307 | 455 | 455 | usable |
| anthropic.com | 301 | 467 | 467 | usable |
| openai.com | 200 | 323 | 559 | usable |
| api.openai.com | 421 | 2002 | 2002 | usable |
| together.ai | 200 | 4135 | 5259 | usable |
| groq.com | 200 | 555 | 619 | usable |
| ollama.com | 200 | 758 | 1028 | usable |
| cloudflare.com | 301 | 460 | 460 | usable |
| vercel.com | 200 | 199 | 373 | usable |
| linear.app | 200 | 586 | 888 | usable |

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
