# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T00:20:27.526Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 586 | 1030 | usable |
| gofrantic.com | 200 | 884 | 1173 | usable |
| thecolony.ai | 200 | 551 | 894 | usable |
| make.fun | 200 | 857 | 1080 | usable |
| github.com | 200 | 2022 | 2900 | usable |
| api.github.com | 200 | 301 | 302 | usable |
| npmjs.com | 301 | 458 | 458 | usable |
| huggingface.co | 200 | 925 | 1259 | usable |
| x402.org | 200 | 755 | 916 | usable |
| agentic.market | 200 | 2640 | 2783 | usable |
| api.cdp.coinbase.com | 404 | 997 | 998 | usable |
| basescan.org | 403 | 704 | 705 | usable |
| mainnet.base.org | 405 | 237 | 237 | usable |
| solana.com | 429 | 1092 | 1093 | usable |
| stripe.com | 307 | 435 | 435 | usable |
| anthropic.com | 301 | 452 | 453 | usable |
| openai.com | 200 | 336 | 531 | usable |
| api.openai.com | 421 | 1073 | 1073 | usable |
| together.ai | 200 | 2014 | 4181 | usable |
| groq.com | 200 | 532 | 595 | usable |
| ollama.com | 200 | 527 | 1310 | usable |
| cloudflare.com | 301 | 510 | 511 | usable |
| vercel.com | 200 | 303 | 562 | usable |
| linear.app | 200 | 1590 | 1890 | usable |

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
