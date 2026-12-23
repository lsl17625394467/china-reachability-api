# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T05:20:30.098Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 680 | 1867 | usable |
| gofrantic.com | 200 | 791 | 1305 | usable |
| thecolony.ai | 200 | 640 | 1514 | usable |
| make.fun | 200 | 935 | 1133 | usable |
| github.com | 200 | 1357 | 5869 | usable |
| api.github.com | 200 | 407 | 407 | usable |
| npmjs.com | 301 | 584 | 584 | usable |
| huggingface.co | 200 | 2176 | 2999 | usable |
| x402.org | 200 | 741 | 1081 | usable |
| agentic.market | 200 | 1586 | 1912 | usable |
| api.cdp.coinbase.com | 404 | 1509 | 1509 | usable |
| basescan.org | 403 | 738 | 739 | usable |
| mainnet.base.org | 405 | 235 | 235 | usable |
| solana.com | 429 | 1741 | 2339 | usable |
| stripe.com | 307 | 449 | 449 | usable |
| anthropic.com | 301 | 479 | 479 | usable |
| openai.com | 200 | 289 | 495 | usable |
| api.openai.com | 421 | 1131 | 1131 | usable |
| together.ai | 301 | 687 | 687 | usable |
| groq.com | 200 | 275 | 356 | usable |
| ollama.com | 200 | 752 | 1010 | usable |
| cloudflare.com | 301 | 471 | 471 | usable |
| vercel.com | 200 | 251 | 502 | usable |
| linear.app | 200 | 914 | 1215 | usable |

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
