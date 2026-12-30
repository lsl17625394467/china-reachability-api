# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-30T14:41:16.071Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **22/24 usable**, 2 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 659 | 3236 | usable |
| gofrantic.com | 200 | 650 | 1516 | usable |
| thecolony.ai | 200 | 794 | 1822 | usable |
| make.fun | 200 | 1171 | 1778 | usable |
| github.com | 200 | 2469 | 4075 | usable |
| api.github.com | 200 | 1345 | 1771 | usable |
| npmjs.com | 301 | 466 | 466 | usable |
| huggingface.co | 200 | 1819 | 3624 | usable |
| x402.org | 200 | 566 | 1453 | usable |
| agentic.market | 200 | 1824 | 1957 | usable |
| api.cdp.coinbase.com | fail | 323 | 323 | connection failed before HTTP |
| basescan.org | 403 | 1674 | 2925 | usable |
| mainnet.base.org | 405 | 236 | 236 | usable |
| solana.com | fail | 12003 | 12003 | connection failed before HTTP |
| stripe.com | 307 | 445 | 445 | usable |
| anthropic.com | 301 | 495 | 675 | usable |
| openai.com | 200 | 296 | 507 | usable |
| api.openai.com | 421 | 1627 | 1627 | usable |
| together.ai | 301 | 634 | 634 | usable |
| groq.com | 200 | 255 | 321 | usable |
| ollama.com | 200 | 578 | 1097 | usable |
| cloudflare.com | 301 | 1279 | 1279 | usable |
| vercel.com | 200 | 186 | 372 | usable |
| linear.app | 200 | 567 | 846 | usable |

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
