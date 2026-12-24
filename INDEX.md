# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-24T00:20:35.632Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 562 | 1117 | usable |
| gofrantic.com | 200 | 783 | 1137 | usable |
| thecolony.ai | 200 | 697 | 1111 | usable |
| make.fun | 200 | 790 | 999 | usable |
| github.com | 200 | 286 | 696 | usable |
| api.github.com | 200 | 312 | 312 | usable |
| npmjs.com | 301 | 457 | 457 | usable |
| huggingface.co | 200 | 3064 | 4866 | usable |
| x402.org | 200 | 486 | 656 | usable |
| agentic.market | 200 | 1967 | 2064 | usable |
| api.cdp.coinbase.com | 404 | 2296 | 2296 | usable |
| basescan.org | 403 | 545 | 547 | usable |
| mainnet.base.org | 405 | 249 | 249 | usable |
| solana.com | 429 | 2017 | 2264 | usable |
| stripe.com | 307 | 444 | 444 | usable |
| anthropic.com | 301 | 496 | 496 | usable |
| openai.com | 200 | 288 | 500 | usable |
| api.openai.com | 421 | 2568 | 2568 | usable |
| together.ai | 200 | 4689 | 7222 | usable |
| groq.com | 200 | 266 | 331 | usable |
| ollama.com | 200 | 796 | 1147 | usable |
| cloudflare.com | 301 | 461 | 461 | usable |
| vercel.com | 200 | 207 | 390 | usable |
| linear.app | 200 | 677 | 982 | usable |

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
