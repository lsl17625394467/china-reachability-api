# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-06T00:31:06.387Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **21/24 usable**, 3 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 567 | 864 | usable |
| gofrantic.com | 200 | 891 | 1272 | usable |
| thecolony.ai | 200 | 583 | 808 | usable |
| make.fun | 200 | 806 | 933 | usable |
| github.com | 200 | 669 | 965 | usable |
| api.github.com | 200 | 630 | 630 | usable |
| npmjs.com | 301 | 787 | 787 | usable |
| huggingface.co | 200 | 878 | 1101 | usable |
| x402.org | 200 | 816 | 996 | usable |
| agentic.market | 200 | 1846 | 2071 | usable |
| api.cdp.coinbase.com | 404 | 803 | 803 | usable |
| basescan.org | 403 | 588 | 596 | usable |
| mainnet.base.org | 405 | 799 | 799 | usable |
| solana.com | 429 | 813 | 894 | usable |
| stripe.com | 307 | 872 | 872 | usable |
| anthropic.com | fail | 448 | 448 | connection failed before HTTP |
| openai.com | fail | 626 | 626 | connection failed before HTTP |
| api.openai.com | fail | 445 | 445 | connection failed before HTTP |
| together.ai | 301 | 862 | 862 | usable |
| groq.com | 200 | 870 | 995 | usable |
| ollama.com | 200 | 1419 | 1440 | usable |
| cloudflare.com | 301 | 543 | 543 | usable |
| vercel.com | 200 | 816 | 1232 | usable |
| linear.app | 200 | 1233 | 1617 | usable |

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
