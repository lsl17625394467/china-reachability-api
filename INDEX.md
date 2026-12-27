# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-27T17:20:25.603Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 511 | 3307 | usable |
| gofrantic.com | 200 | 1000 | 3639 | usable |
| thecolony.ai | 200 | 1224 | 2543 | usable |
| make.fun | 200 | 849 | 1223 | usable |
| github.com | 200 | 443 | 12003 | usable |
| api.github.com | 200 | 686 | 687 | usable |
| npmjs.com | 301 | 658 | 658 | usable |
| huggingface.co | 200 | 885 | 1144 | usable |
| x402.org | 200 | 726 | 1198 | usable |
| agentic.market | 200 | 1518 | 1837 | usable |
| api.cdp.coinbase.com | 404 | 880 | 880 | usable |
| basescan.org | 403 | 1337 | 1544 | usable |
| mainnet.base.org | 405 | 222 | 223 | usable |
| solana.com | 429 | 1654 | 1788 | usable |
| stripe.com | 307 | 512 | 512 | usable |
| anthropic.com | 301 | 1076 | 2131 | usable |
| openai.com | 200 | 259 | 470 | usable |
| api.openai.com | 421 | 1100 | 1100 | usable |
| together.ai | 301 | 835 | 835 | usable |
| groq.com | 200 | 1369 | 1434 | usable |
| ollama.com | 200 | 567 | 902 | usable |
| cloudflare.com | 301 | 1044 | 1044 | usable |
| vercel.com | 200 | 183 | 351 | usable |
| linear.app | 200 | 644 | 945 | usable |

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
