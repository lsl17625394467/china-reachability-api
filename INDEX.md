# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T14:31:50.028Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 3012 | 12013 | usable |
| gofrantic.com | 200 | 1743 | 6440 | usable |
| thecolony.ai | 200 | 1723 | 10363 | usable |
| make.fun | 200 | 1612 | 4630 | usable |
| github.com | 200 | 3590 | 12015 | usable |
| api.github.com | 200 | 2233 | 2233 | usable |
| npmjs.com | 301 | 1678 | 1678 | usable |
| huggingface.co | 200 | 2031 | 7881 | usable |
| x402.org | 200 | 2563 | 7275 | usable |
| agentic.market | 200 | 2807 | 6857 | usable |
| api.cdp.coinbase.com | 404 | 1193 | 1193 | usable |
| basescan.org | 403 | 6700 | 6763 | usable |
| mainnet.base.org | 405 | 2480 | 2480 | usable |
| solana.com | 429 | 5745 | 9049 | usable |
| stripe.com | 307 | 1655 | 1655 | usable |
| anthropic.com | fail | 995 | 995 | connection failed before HTTP |
| openai.com | fail | 571 | 571 | connection failed before HTTP |
| api.openai.com | fail | 1518 | 1518 | connection failed before HTTP |
| together.ai | fail | 5001 | 5001 | connection failed before HTTP |
| groq.com | 200 | 7090 | 8861 | usable |
| ollama.com | 200 | 9160 | 10036 | usable |
| cloudflare.com | fail | 5001 | 5001 | connection failed before HTTP |
| vercel.com | 200 | 8820 | 12010 | usable |
| linear.app | 200 | 5492 | 12006 | usable |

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
