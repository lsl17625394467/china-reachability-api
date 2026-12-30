# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T12:41:11.397Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 670 | 3334 | usable |
| gofrantic.com | 200 | 1241 | 2591 | usable |
| thecolony.ai | 200 | 793 | 5324 | usable |
| make.fun | 200 | 1726 | 3579 | usable |
| github.com | 200 | 1922 | 3986 | usable |
| api.github.com | 200 | 397 | 398 | usable |
| npmjs.com | 301 | 1290 | 1290 | usable |
| huggingface.co | 200 | 3923 | 4864 | usable |
| x402.org | 200 | 869 | 1717 | usable |
| agentic.market | 200 | 1755 | 1845 | usable |
| api.cdp.coinbase.com | 404 | 1719 | 1719 | usable |
| basescan.org | 403 | 1034 | 1035 | usable |
| mainnet.base.org | 405 | 246 | 246 | usable |
| solana.com | 429 | 2727 | 2738 | usable |
| stripe.com | 307 | 428 | 428 | usable |
| anthropic.com | 301 | 497 | 497 | usable |
| openai.com | 200 | 326 | 537 | usable |
| api.openai.com | 421 | 1475 | 1475 | usable |
| together.ai | 301 | 679 | 1738 | usable |
| groq.com | 200 | 249 | 315 | usable |
| ollama.com | 200 | 539 | 1475 | usable |
| cloudflare.com | 301 | 456 | 1000 | usable |
| vercel.com | 200 | 173 | 353 | usable |
| linear.app | 200 | 894 | 1198 | usable |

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
