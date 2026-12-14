# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T17:32:57.372Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 704 | 1797 | usable |
| gofrantic.com | 200 | 814 | 1481 | usable |
| thecolony.ai | 200 | 917 | 2605 | usable |
| make.fun | 200 | 891 | 1383 | usable |
| github.com | 200 | 5722 | 8427 | usable |
| api.github.com | 200 | 1207 | 1207 | usable |
| npmjs.com | 301 | 796 | 796 | usable |
| huggingface.co | 200 | 1984 | 2930 | usable |
| x402.org | 200 | 820 | 1623 | usable |
| agentic.market | 200 | 1109 | 1354 | usable |
| api.cdp.coinbase.com | 404 | 1024 | 1024 | usable |
| basescan.org | 403 | 1170 | 1171 | usable |
| mainnet.base.org | 405 | 224 | 224 | usable |
| solana.com | 429 | 3158 | 3159 | usable |
| stripe.com | 307 | 1169 | 1169 | usable |
| anthropic.com | 301 | 673 | 1725 | usable |
| openai.com | 200 | 314 | 519 | usable |
| api.openai.com | 421 | 1028 | 1028 | usable |
| together.ai | 301 | 633 | 633 | usable |
| groq.com | 200 | 754 | 1350 | usable |
| ollama.com | 200 | 535 | 575 | usable |
| cloudflare.com | 301 | 1473 | 2257 | usable |
| vercel.com | 200 | 902 | 12013 | usable |
| linear.app | 200 | 669 | 946 | usable |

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
