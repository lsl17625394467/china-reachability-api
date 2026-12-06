# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T13:31:07.780Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 909 | 2369 | usable |
| gofrantic.com | 200 | 1919 | 3464 | usable |
| thecolony.ai | 200 | 1208 | 3975 | usable |
| make.fun | 200 | 817 | 1842 | usable |
| github.com | 200 | 1400 | 2301 | usable |
| api.github.com | 200 | 705 | 705 | usable |
| npmjs.com | 301 | 960 | 960 | usable |
| huggingface.co | 200 | 861 | 6064 | usable |
| x402.org | 200 | 1025 | 2841 | usable |
| agentic.market | 200 | 1624 | 2943 | usable |
| api.cdp.coinbase.com | 404 | 1203 | 1203 | usable |
| basescan.org | 403 | 916 | 929 | usable |
| mainnet.base.org | 405 | 1218 | 1218 | usable |
| solana.com | 429 | 2099 | 2259 | usable |
| stripe.com | 307 | 879 | 879 | usable |
| anthropic.com | fail | 561 | 561 | connection failed before HTTP |
| openai.com | fail | 487 | 487 | connection failed before HTTP |
| api.openai.com | fail | 928 | 928 | connection failed before HTTP |
| together.ai | 301 | 918 | 918 | usable |
| groq.com | 200 | 982 | 2228 | usable |
| ollama.com | 200 | 884 | 909 | usable |
| cloudflare.com | 301 | 611 | 611 | usable |
| vercel.com | 200 | 648 | 7608 | usable |
| linear.app | 200 | 1256 | 6020 | usable |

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
