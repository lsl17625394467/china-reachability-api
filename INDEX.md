# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-28T08:20:49.871Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 529 | 2280 | usable |
| gofrantic.com | 200 | 1006 | 1564 | usable |
| thecolony.ai | 200 | 747 | 2256 | usable |
| make.fun | 200 | 772 | 1207 | usable |
| github.com | 200 | 504 | 10873 | usable |
| api.github.com | 200 | 4060 | 4060 | usable |
| npmjs.com | 301 | 2556 | 2556 | usable |
| huggingface.co | 200 | 2640 | 4148 | usable |
| x402.org | 200 | 883 | 2355 | usable |
| agentic.market | 200 | 1697 | 1795 | usable |
| api.cdp.coinbase.com | 404 | 5658 | 5658 | usable |
| basescan.org | 403 | 756 | 923 | usable |
| mainnet.base.org | 405 | 234 | 235 | usable |
| solana.com | 429 | 3231 | 3339 | usable |
| stripe.com | 307 | 896 | 896 | usable |
| anthropic.com | 301 | 674 | 1324 | usable |
| openai.com | 200 | 305 | 499 | usable |
| api.openai.com | 421 | 1358 | 1358 | usable |
| together.ai | 200 | 3157 | 5757 | usable |
| groq.com | 200 | 1355 | 1811 | usable |
| ollama.com | 200 | 3851 | 4087 | usable |
| cloudflare.com | 301 | 684 | 684 | usable |
| vercel.com | 200 | 191 | 362 | usable |
| linear.app | 200 | 591 | 890 | usable |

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
