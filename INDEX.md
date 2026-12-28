# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-28T04:20:57.962Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 524 | 1232 | usable |
| gofrantic.com | 200 | 742 | 1196 | usable |
| thecolony.ai | 200 | 2229 | 2867 | usable |
| make.fun | 200 | 1570 | 1799 | usable |
| github.com | 200 | 5933 | 11149 | usable |
| api.github.com | 200 | 1124 | 1124 | usable |
| npmjs.com | 301 | 496 | 497 | usable |
| huggingface.co | 200 | 2621 | 3546 | usable |
| x402.org | 200 | 771 | 945 | usable |
| agentic.market | 200 | 1275 | 1601 | usable |
| api.cdp.coinbase.com | 404 | 1579 | 1579 | usable |
| basescan.org | 403 | 555 | 556 | usable |
| mainnet.base.org | 405 | 234 | 234 | usable |
| solana.com | 429 | 5031 | 5552 | usable |
| stripe.com | 307 | 848 | 848 | usable |
| anthropic.com | 301 | 485 | 486 | usable |
| openai.com | 200 | 279 | 494 | usable |
| api.openai.com | 421 | 2520 | 2520 | usable |
| together.ai | 200 | 7791 | 9137 | usable |
| groq.com | 200 | 2673 | 3334 | usable |
| ollama.com | 200 | 903 | 1187 | usable |
| cloudflare.com | 301 | 483 | 483 | usable |
| vercel.com | 200 | 212 | 379 | usable |
| linear.app | 200 | 958 | 1250 | usable |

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
