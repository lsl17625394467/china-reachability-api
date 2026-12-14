# China Reachability Index

Measured from a real Windows 11 workstation on a **mainland-China residential connection** (no VPN, no CDN edge).
Generated: 2026-12-14T10:32:53.536Z · method: `curl -w` per target, single run, DNS/TCP/TLS/TTFB/total in ms.

Summary: **24/24 usable**, 0 blocked or slow.

| Target | HTTP | TTFB ms | total ms | verdict |
|---|---|---|---|---|
| openrouter.ai | 200 | 508 | 1636 | usable |
| gofrantic.com | 200 | 910 | 2082 | usable |
| thecolony.ai | 200 | 659 | 1550 | usable |
| make.fun | 200 | 859 | 1193 | usable |
| github.com | 200 | 1276 | 3782 | usable |
| api.github.com | 200 | 299 | 299 | usable |
| npmjs.com | 301 | 1075 | 1075 | usable |
| huggingface.co | 200 | 1937 | 2524 | usable |
| x402.org | 200 | 701 | 1517 | usable |
| agentic.market | 200 | 1018 | 1250 | usable |
| api.cdp.coinbase.com | 404 | 2920 | 2920 | usable |
| basescan.org | 403 | 1796 | 1799 | usable |
| mainnet.base.org | 405 | 234 | 234 | usable |
| solana.com | 429 | 3818 | 4178 | usable |
| stripe.com | 307 | 862 | 862 | usable |
| anthropic.com | 301 | 649 | 649 | usable |
| openai.com | 200 | 391 | 625 | usable |
| api.openai.com | 421 | 1345 | 1345 | usable |
| together.ai | 301 | 796 | 796 | usable |
| groq.com | 200 | 666 | 859 | usable |
| ollama.com | 200 | 577 | 749 | usable |
| cloudflare.com | 301 | 838 | 838 | usable |
| vercel.com | 200 | 654 | 2848 | usable |
| linear.app | 200 | 1819 | 2114 | usable |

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
