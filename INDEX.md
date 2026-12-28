# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-28T06:20:40.553Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 717 | 2487 | usable |
| gofrantic.com | 200 | 897 | 1609 | usable |
| thecolony.ai | 200 | 733 | 1586 | usable |
| make.fun | 200 | 689 | 1064 | usable |
| github.com | 200 | 2121 | 3023 | usable |
| api.github.com | 200 | 409 | 409 | usable |
| npmjs.com | 301 | 474 | 474 | usable |
| huggingface.co | 200 | 6509 | 7686 | usable |
| x402.org | 200 | 1038 | 1401 | usable |
| agentic.market | 200 | 1756 | 2084 | usable |
| api.cdp.coinbase.com | 404 | 4803 | 4803 | usable |
| basescan.org | 403 | 705 | 706 | usable |
| mainnet.base.org | 405 | 257 | 257 | usable |
| solana.com | 429 | 1225 | 1821 | usable |
| stripe.com | 307 | 2595 | 2595 | usable |
| anthropic.com | 301 | 503 | 504 | usable |
| openai.com | 200 | 288 | 509 | usable |
| api.openai.com | 421 | 1879 | 1879 | usable |
| together.ai | 301 | 1661 | 1661 | usable |
| groq.com | 200 | 1003 | 1257 | usable |
| ollama.com | 200 | 633 | 1831 | usable |
| cloudflare.com | 301 | 711 | 711 | usable |
| vercel.com | 200 | 178 | 365 | usable |
| linear.app | 200 | 629 | 907 | usable |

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
