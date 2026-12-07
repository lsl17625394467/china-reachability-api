# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-07T10:33:09.248Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **16/24 usable**, 8 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1581 | 6866 | usable |
| gofrantic.com | 200 | 2812 | 5553 | usable |
| thecolony.ai | 200 | 905 | 3224 | usable |
| make.fun | fail | 4830 | 4830 | connection failed before HTTP |
| github.com | 200 | 2693 | 10101 | usable |
| api.github.com | 200 | 3524 | 3524 | usable |
| npmjs.com | 403 | 2404 | 2405 | usable |
| huggingface.co | 200 | 1669 | 4174 | usable |
| x402.org | 200 | 4804 | 4840 | usable |
| agentic.market | 200 | 6138 | 6288 | usable |
| api.cdp.coinbase.com | 404 | 2068 | 2068 | usable |
| basescan.org | 403 | 4561 | 4562 | usable |
| mainnet.base.org | 405 | 276 | 276 | usable |
| solana.com | 429 | 600 | 642 | usable |
| stripe.com | 307 | 898 | 898 | usable |
| anthropic.com | fail | 467 | 467 | connection failed before HTTP |
| openai.com | fail | 445 | 445 | connection failed before HTTP |
| api.openai.com | fail | 253 | 253 | connection failed before HTTP |
| together.ai | fail | 4392 | 4392 | connection failed before HTTP |
| groq.com | fail | 5002 | 5002 | connection failed before HTTP |
| ollama.com | fail | 5001 | 5001 | connection failed before HTTP |
| cloudflare.com | 200 | 3741 | 11292 | usable |
| vercel.com | 200 | 2390 | 3811 | usable |
| linear.app | fail | 4816 | 4816 | connection failed before HTTP |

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
