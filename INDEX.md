# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-16T23:32:58.680Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 568 | 1106 | usable |
| gofrantic.com | 200 | 770 | 1010 | usable |
| thecolony.ai | 200 | 631 | 1071 | usable |
| make.fun | 200 | 794 | 994 | usable |
| github.com | 200 | 281 | 686 | usable |
| api.github.com | 200 | 283 | 284 | usable |
| npmjs.com | 301 | 479 | 479 | usable |
| huggingface.co | 200 | 2443 | 4907 | usable |
| x402.org | 200 | 510 | 676 | usable |
| agentic.market | 200 | 2533 | 2669 | usable |
| api.cdp.coinbase.com | 404 | 2495 | 2495 | usable |
| basescan.org | 403 | 799 | 800 | usable |
| mainnet.base.org | 405 | 222 | 222 | usable |
| solana.com | 429 | 6069 | 7633 | usable |
| stripe.com | 307 | 438 | 438 | usable |
| anthropic.com | 301 | 479 | 479 | usable |
| openai.com | 200 | 262 | 482 | usable |
| api.openai.com | 421 | 1670 | 1670 | usable |
| together.ai | 301 | 635 | 635 | usable |
| groq.com | 200 | 278 | 342 | usable |
| ollama.com | 200 | 594 | 863 | usable |
| cloudflare.com | 301 | 448 | 448 | usable |
| vercel.com | 200 | 302 | 561 | usable |
| linear.app | 200 | 803 | 1080 | usable |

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
