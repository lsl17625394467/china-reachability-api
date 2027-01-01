# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2027-01-01T02:41:03.282Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **23/24 usable**, 1 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 513 | 1160 | usable |
| gofrantic.com | 200 | 963 | 1178 | usable |
| thecolony.ai | 200 | 862 | 1693 | usable |
| make.fun | 200 | 1018 | 1392 | usable |
| github.com | 200 | 746 | 1023 | usable |
| api.github.com | 200 | 327 | 327 | usable |
| npmjs.com | 301 | 460 | 460 | usable |
| huggingface.co | 200 | 661 | 947 | usable |
| x402.org | 200 | 896 | 1240 | usable |
| agentic.market | 200 | 1810 | 1903 | usable |
| api.cdp.coinbase.com | 404 | 859 | 859 | usable |
| basescan.org | 403 | 603 | 604 | usable |
| mainnet.base.org | 405 | 230 | 230 | usable |
| solana.com | 429 | 648 | 709 | usable |
| stripe.com | 307 | 440 | 440 | usable |
| anthropic.com | 301 | 459 | 459 | usable |
| openai.com | 200 | 310 | 549 | usable |
| api.openai.com | fail | 12014 | 12014 | connection failed before HTTP |
| together.ai | 301 | 599 | 599 | usable |
| groq.com | 200 | 317 | 382 | usable |
| ollama.com | 200 | 651 | 1190 | usable |
| cloudflare.com | 301 | 471 | 471 | usable |
| vercel.com | 200 | 197 | 361 | usable |
| linear.app | 200 | 639 | 940 | usable |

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
