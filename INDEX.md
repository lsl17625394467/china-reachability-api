# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T19:32:50.991Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 557 | 1015 | usable |
| gofrantic.com | 200 | 777 | 1056 | usable |
| thecolony.ai | 200 | 665 | 1146 | usable |
| make.fun | 200 | 805 | 1818 | usable |
| github.com | 200 | 256 | 588 | usable |
| api.github.com | 200 | 306 | 306 | usable |
| npmjs.com | 301 | 512 | 512 | usable |
| huggingface.co | 200 | 2292 | 2737 | usable |
| x402.org | 200 | 621 | 791 | usable |
| agentic.market | 200 | 2576 | 2712 | usable |
| api.cdp.coinbase.com | 404 | 1856 | 1856 | usable |
| basescan.org | 403 | 719 | 720 | usable |
| mainnet.base.org | 405 | 228 | 229 | usable |
| solana.com | 429 | 2183 | 2404 | usable |
| stripe.com | 307 | 450 | 450 | usable |
| anthropic.com | 301 | 485 | 485 | usable |
| openai.com | 200 | 291 | 515 | usable |
| api.openai.com | 421 | 2218 | 2218 | usable |
| together.ai | 301 | 626 | 626 | usable |
| groq.com | 200 | 274 | 339 | usable |
| ollama.com | 200 | 731 | 971 | usable |
| cloudflare.com | 301 | 462 | 462 | usable |
| vercel.com | 200 | 288 | 540 | usable |
| linear.app | 200 | 1665 | 1964 | usable |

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
