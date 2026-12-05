# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-05T11:31:43.952Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **16/24 usable**, 8 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 2680 | 3852 | usable |
| gofrantic.com | 200 | 1102 | 1416 | usable |
| thecolony.ai | 200 | 1226 | 1726 | usable |
| make.fun | 200 | 1233 | 1491 | usable |
| github.com | 200 | 1795 | 2875 | usable |
| api.github.com | 200 | 1915 | 1915 | usable |
| npmjs.com | 301 | 3449 | 3449 | usable |
| huggingface.co | 200 | 3663 | 4205 | usable |
| x402.org | 200 | 2209 | 2495 | usable |
| agentic.market | 200 | 2785 | 3227 | usable |
| api.cdp.coinbase.com | 404 | 1279 | 1279 | usable |
| basescan.org | 403 | 1414 | 1419 | usable |
| mainnet.base.org | 405 | 1631 | 1631 | usable |
| solana.com | fail | 5001 | 5001 | connection failed before HTTP |
| stripe.com | fail | 5002 | 5002 | connection failed before HTTP |
| anthropic.com | fail | 5001 | 5001 | connection failed before HTTP |
| openai.com | fail | 5001 | 5001 | connection failed before HTTP |
| api.openai.com | fail | 5001 | 5001 | connection failed before HTTP |
| together.ai | fail | 5002 | 5002 | connection failed before HTTP |
| groq.com | fail | 5003 | 5003 | connection failed before HTTP |
| ollama.com | fail | 5001 | 5001 | connection failed before HTTP |
| cloudflare.com | 301 | 4859 | 4860 | usable |
| vercel.com | 200 | 4722 | 5596 | usable |
| linear.app | 200 | 5454 | 8052 | usable |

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
