# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T14:31:06.330Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 980 | 3039 | usable |
| gofrantic.com | 200 | 2844 | 3434 | usable |
| thecolony.ai | 200 | 5043 | 5499 | usable |
| make.fun | 200 | 2321 | 2793 | usable |
| github.com | 200 | 1963 | 4569 | usable |
| api.github.com | 200 | 1219 | 1219 | usable |
| npmjs.com | 301 | 1743 | 1743 | usable |
| huggingface.co | 200 | 1526 | 2040 | usable |
| x402.org | 200 | 1307 | 2116 | usable |
| agentic.market | 200 | 3832 | 4484 | usable |
| api.cdp.coinbase.com | 404 | 1073 | 1073 | usable |
| basescan.org | 403 | 1256 | 1256 | usable |
| mainnet.base.org | 405 | 1901 | 1901 | usable |
| solana.com | 429 | 2980 | 3224 | usable |
| stripe.com | 307 | 1861 | 1861 | usable |
| anthropic.com | fail | 1105 | 1105 | connection failed before HTTP |
| openai.com | fail | 747 | 747 | connection failed before HTTP |
| api.openai.com | fail | 3804 | 3804 | connection failed before HTTP |
| together.ai | 301 | 3263 | 3263 | usable |
| groq.com | 200 | 4912 | 5190 | usable |
| ollama.com | 200 | 7976 | 8156 | usable |
| cloudflare.com | 301 | 4296 | 4296 | usable |
| vercel.com | 200 | 1292 | 2979 | usable |
| linear.app | 200 | 1998 | 5975 | usable |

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
