# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T20:32:44.704Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 557 | 1098 | usable |
| gofrantic.com | 200 | 797 | 1096 | usable |
| thecolony.ai | 200 | 602 | 1015 | usable |
| make.fun | 200 | 995 | 1192 | usable |
| github.com | 200 | 376 | 890 | usable |
| api.github.com | 200 | 975 | 975 | usable |
| npmjs.com | 301 | 494 | 494 | usable |
| huggingface.co | 200 | 930 | 1244 | usable |
| x402.org | 200 | 1110 | 1276 | usable |
| agentic.market | 200 | 1460 | 1539 | usable |
| api.cdp.coinbase.com | 404 | 1048 | 1048 | usable |
| basescan.org | 403 | 565 | 567 | usable |
| mainnet.base.org | 405 | 249 | 249 | usable |
| solana.com | 429 | 866 | 874 | usable |
| stripe.com | 307 | 454 | 454 | usable |
| anthropic.com | 301 | 471 | 471 | usable |
| openai.com | 200 | 281 | 516 | usable |
| api.openai.com | 421 | 824 | 824 | usable |
| together.ai | 301 | 679 | 679 | usable |
| groq.com | 200 | 266 | 330 | usable |
| ollama.com | 200 | 545 | 584 | usable |
| cloudflare.com | 301 | 484 | 484 | usable |
| vercel.com | 200 | 275 | 532 | usable |
| linear.app | 200 | 937 | 1215 | usable |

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
