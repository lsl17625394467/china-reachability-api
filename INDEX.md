# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-03T23:31:03.668Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1000 | 1762 | usable |
| gofrantic.com | 200 | 1242 | 1934 | usable |
| thecolony.ai | 200 | 1221 | 1817 | usable |
| make.fun | 200 | 1182 | 1520 | usable |
| github.com | 200 | 1060 | 1857 | usable |
| api.github.com | 200 | 1067 | 1067 | usable |
| npmjs.com | 301 | 1177 | 1177 | usable |
| huggingface.co | 200 | 1109 | 1507 | usable |
| x402.org | 200 | 1008 | 1400 | usable |
| agentic.market | 200 | 2031 | 2638 | usable |
| api.cdp.coinbase.com | 404 | 1133 | 1133 | usable |
| basescan.org | 403 | 950 | 960 | usable |
| mainnet.base.org | 405 | 912 | 912 | usable |
| solana.com | 429 | 996 | 1078 | usable |
| stripe.com | 307 | 1235 | 1235 | usable |
| anthropic.com | fail | 750 | 750 | connection failed before HTTP |
| openai.com | fail | 749 | 749 | connection failed before HTTP |
| api.openai.com | fail | 749 | 749 | connection failed before HTTP |
| together.ai | 301 | 1183 | 1183 | usable |
| groq.com | 200 | 1208 | 1541 | usable |
| ollama.com | 200 | 1177 | 1211 | usable |
| cloudflare.com | 301 | 937 | 937 | usable |
| vercel.com | 200 | 1130 | 2002 | usable |
| linear.app | 200 | 1662 | 2662 | usable |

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
