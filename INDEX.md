# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-23T16:20:42.647Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 1174 | 2696 | usable |
| gofrantic.com | 200 | 921 | 2472 | usable |
| thecolony.ai | 200 | 736 | 1704 | usable |
| make.fun | 200 | 955 | 1421 | usable |
| github.com | 200 | 484 | 12003 | usable |
| api.github.com | 200 | 702 | 702 | usable |
| npmjs.com | 301 | 779 | 779 | usable |
| huggingface.co | 200 | 3156 | 5191 | usable |
| x402.org | 200 | 565 | 1256 | usable |
| agentic.market | 200 | 1792 | 1897 | usable |
| api.cdp.coinbase.com | 404 | 2487 | 2487 | usable |
| basescan.org | 403 | 824 | 825 | usable |
| mainnet.base.org | 405 | 675 | 675 | usable |
| solana.com | 429 | 2270 | 2535 | usable |
| stripe.com | 307 | 1157 | 1157 | usable |
| anthropic.com | 301 | 1074 | 1074 | usable |
| openai.com | 200 | 562 | 1256 | usable |
| api.openai.com | 421 | 2388 | 2388 | usable |
| together.ai | 200 | 7554 | 13670 | usable |
| groq.com | 200 | 1091 | 2767 | usable |
| ollama.com | 200 | 685 | 1238 | usable |
| cloudflare.com | 301 | 1321 | 1321 | usable |
| vercel.com | 200 | 990 | 12014 | usable |
| linear.app | 200 | 660 | 1035 | usable |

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
