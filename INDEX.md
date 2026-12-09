# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-09T03:31:08.913Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1340 | 12010 | usable |
| gofrantic.com | 200 | 1535 | 4920 | usable |
| thecolony.ai | 200 | 1028 | 2449 | usable |
| make.fun | 200 | 6005 | 6514 | usable |
| github.com | 200 | 2102 | 12006 | usable |
| api.github.com | 403 | 800 | 800 | usable |
| npmjs.com | 301 | 915 | 915 | usable |
| huggingface.co | 200 | 2132 | 7515 | usable |
| x402.org | 200 | 1004 | 1822 | usable |
| agentic.market | 200 | 2552 | 5298 | usable |
| api.cdp.coinbase.com | 404 | 1391 | 1391 | usable |
| basescan.org | 403 | 1112 | 1112 | usable |
| mainnet.base.org | 405 | 832 | 832 | usable |
| solana.com | 429 | 1503 | 2774 | usable |
| stripe.com | 307 | 1074 | 1074 | usable |
| anthropic.com | 301 | 1188 | 1188 | usable |
| openai.com | 200 | 840 | 7206 | usable |
| api.openai.com | 421 | 892 | 892 | usable |
| together.ai | 301 | 1855 | 1855 | usable |
| groq.com | 200 | 2250 | 5536 | usable |
| ollama.com | 200 | 1730 | 1770 | usable |
| cloudflare.com | 301 | 935 | 935 | usable |
| vercel.com | 200 | 1010 | 12001 | usable |
| linear.app | 200 | 3212 | 12013 | usable |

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
