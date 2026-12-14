# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T12:32:55.044Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 741 | 3138 | usable |
| gofrantic.com | 200 | 1186 | 2308 | usable |
| thecolony.ai | 200 | 658 | 2205 | usable |
| make.fun | 200 | 786 | 1522 | usable |
| github.com | 200 | 1324 | 11873 | usable |
| api.github.com | 200 | 384 | 385 | usable |
| npmjs.com | 301 | 704 | 704 | usable |
| huggingface.co | 200 | 1973 | 2939 | usable |
| x402.org | 200 | 752 | 1211 | usable |
| agentic.market | 200 | 1522 | 1603 | usable |
| api.cdp.coinbase.com | 404 | 2488 | 2488 | usable |
| basescan.org | 403 | 1234 | 1517 | usable |
| mainnet.base.org | 405 | 255 | 255 | usable |
| solana.com | 429 | 1459 | 1459 | usable |
| stripe.com | 307 | 884 | 885 | usable |
| anthropic.com | 301 | 1037 | 1037 | usable |
| openai.com | 200 | 297 | 502 | usable |
| api.openai.com | 421 | 1043 | 1043 | usable |
| together.ai | 200 | 4763 | 7769 | usable |
| groq.com | 200 | 758 | 2099 | usable |
| ollama.com | 200 | 1092 | 1148 | usable |
| cloudflare.com | 301 | 640 | 641 | usable |
| vercel.com | 200 | 1360 | 12013 | usable |
| linear.app | 200 | 821 | 1103 | usable |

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
