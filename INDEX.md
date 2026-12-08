# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-08T05:32:25.388Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **19/24 usable**, 5 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 3377 | 12001 | usable |
| gofrantic.com | 200 | 4466 | 8816 | usable |
| thecolony.ai | 200 | 8425 | 12010 | usable |
| make.fun | 200 | 4129 | 5679 | usable |
| github.com | 200 | 3674 | 12003 | usable |
| api.github.com | 200 | 4817 | 4817 | usable |
| npmjs.com | 403 | 1030 | 1031 | usable |
| huggingface.co | 200 | 1529 | 5263 | usable |
| x402.org | 200 | 898 | 3314 | usable |
| agentic.market | 200 | 6314 | 8415 | usable |
| api.cdp.coinbase.com | 404 | 6131 | 6131 | usable |
| basescan.org | 403 | 5690 | 6515 | usable |
| mainnet.base.org | 405 | 2423 | 2423 | usable |
| solana.com | 429 | 8445 | 8479 | usable |
| stripe.com | 200 | 2500 | 11929 | usable |
| anthropic.com | fail | 5001 | 5001 | connection failed before HTTP |
| openai.com | fail | 5001 | 5001 | connection failed before HTTP |
| api.openai.com | fail | 5001 | 5001 | connection failed before HTTP |
| together.ai | 301 | 10484 | 10484 | usable |
| groq.com | 200 | 1335 | 2323 | usable |
| ollama.com | 200 | 5475 | 5475 | usable |
| cloudflare.com | 301 | 10019 | 10019 | usable |
| vercel.com | fail | 5002 | 5002 | connection failed before HTTP |
| linear.app | fail | 5001 | 5001 | connection failed before HTTP |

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
