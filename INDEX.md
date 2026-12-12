# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-12T19:46:52.837Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 522 | 1046 | usable |
| gofrantic.com | 200 | 780 | 1373 | usable |
| thecolony.ai | 200 | 738 | 1263 | usable |
| make.fun | 200 | 935 | 1111 | usable |
| github.com | 200 | 510 | 919 | usable |
| api.github.com | 200 | 501 | 501 | usable |
| npmjs.com | 301 | 542 | 543 | usable |
| huggingface.co | 200 | 826 | 1080 | usable |
| x402.org | 200 | 708 | 868 | usable |
| agentic.market | 200 | 1448 | 1685 | usable |
| api.cdp.coinbase.com | 404 | 699 | 699 | usable |
| basescan.org | 403 | 595 | 595 | usable |
| mainnet.base.org | 405 | 226 | 226 | usable |
| solana.com | 429 | 500 | 551 | usable |
| stripe.com | 307 | 450 | 451 | usable |
| anthropic.com | 301 | 471 | 471 | usable |
| openai.com | 200 | 292 | 502 | usable |
| api.openai.com | 421 | 765 | 765 | usable |
| together.ai | 301 | 690 | 690 | usable |
| groq.com | 200 | 277 | 339 | usable |
| ollama.com | 200 | 592 | 633 | usable |
| cloudflare.com | 301 | 453 | 453 | usable |
| vercel.com | 200 | 470 | 720 | usable |
| linear.app | 200 | 616 | 904 | usable |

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
