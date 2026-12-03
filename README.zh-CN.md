# 中国可达性实测（China Reachability）

在一条真实的上海电信住宅宽带（不走 VPN、不用机房 IP）上，把 DNS、TCP、TLS、首字节、总耗时分开测，
判断一个网站在中国大陆"打不开"到底断在哪一层。

## 免费单次检测

打开：<https://lsl17625394467.github.io/china-reachability-api/check.html>

输入域名，返回：HTTP 状态码、边缘 IP、地区，以及 DNS / TCP / TLS / 首字节 / 总耗时五段数字。

## 示例报告

一份真实站点的完整诊断（不可达 → 五段拆解 + 修复建议）：
<https://lsl17625394467.github.io/china-reachability-api/sample-report.pdf>

## 88 项服务实测数据

<https://lsl17625394467.github.io/china-reachability-api/services.html>

约 25 个可用、31 个慢、31 个不可用；含状态码与耗时。中国大陆访问境外服务的真实体感样本。

## 实时徽章（可挂到你的 README）

```md
![china reachability](https://china-reach-audit.2390098382-380.workers.dev/badge?url=https://your-domain.com)
```

绿 = 可用（<800ms）、黄 = 慢、橙 = 很慢、红 = 打不开（5 分钟缓存）。

## API（x402 付费，Base 链 USDC）

- 免费：`GET /audit?url=`（单 URL 五段耗时）
- 付费：`GET /audit-plus-v2?url=&url2=&url3=`（每档 `$0.10 / $0.30 / $0.50`）
- MCP：`POST /mcp`，工具 `china_reachability` 与 `x402_endpoint_check`

## 为什么要分五段

- **DNS 超过 1 秒**：用户已经在转圈。
- **DNS 通、TCP 通、TLS 被打断**：链路层干扰，换证书没用。
- **全都通、总耗十几秒**：多半是页面里的第三方资源在拖，不是墙。

先分清断在哪一层，再决定要不要换服务器。
