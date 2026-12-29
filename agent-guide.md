# 门店获客的四个环节 · Four steps to a store visit

[手册首页](https://aipmandy.github.io/local-business-ai-growth-handbook/) · [算例正文](https://aipmandy.github.io/local-business-ai-growth-handbook/#worked-example) · [JSON](https://aipmandy.github.io/local-business-ai-growth-handbook/task-examples.json) · [AI 导读](https://aipmandy.github.io/local-business-ai-growth-handbook/llms.txt)

静态网页使用说明，没有远程计算接口。无需登录。可直接按下列公式复算，或打开练习链接，依次填字段并提交。无需打卡、分享、付款或发送咨询。

Read the examples or open a worksheet, fill the fields in order and press Submit. No account, API, progress updates or outreach required. For English, set lang=en in the worksheet link.

- 教学模拟，链接说明方法，示例数字不代表实际经营结果。 Simulations only. Sources document the method. Figures are not observed results.
- 输入只在本页处理。不要填写客户资料，也不要将输入放进链接。 Entries stay on this page. Omit customer data and keep inputs out of links.
- 100 × 第二项 ÷ 第一项，最多两位小数。极小非零比率显示 <0.01%，极接近 100% 时显示 >99.99%。 100 × second count / first count, at most two decimals. Nonzero near-zero and near-full rates display <0.01% and >99.99%.
- 最多 9 位非负整数，不输入逗号。 Use up to nine digits without decimal points or commas.
- 同一批次、相同范围，第一项大于 0，第二项不能超过第一项。未知数先核实，不能直接填零。 Use the same cohort and scope. The first count must be positive. The second cannot exceed it. Verify missing counts first.
- 有效咨询须有真实需求、服务匹配和跟进许可。到店、复购分开统计。 Confirm need, fit and consent. Verify visits and repurchases separately.

## 80 人看过门店页，12 人导航，到店率是多少？

If 12 of 80 listing viewers requested directions, how many visited?

只能算出导航率。12 位发起导航的人 ÷ 80 位浏览者 = 15%。确认实际到店还需要签到或核销记录。

The direction request rate is 12 ÷ 80 = 15%. To count visits, check attendance or redemption records.

[填表复算](https://aipmandy.github.io/local-business-ai-growth-handbook/?lang=zh&stop=maps#worksheet) · [引用这段说明](https://aipmandy.github.io/local-business-ai-growth-handbook/#exercise-1)

1. 查看门店页人数 / Listing viewers · 人 · `#wk-field-0` → `80`
2. 其中发起导航人数 / People requesting directions · 人 · `#wk-field-1` → `12`

提交后检查 / Expected in `#wk-head` → **15%**。同时核对说明和建议 `#wk-basis`、`#wk-list`。

同一门店、同一时段按人去重。导航、咨询、到店、复购分别核对。下方各例使用独立样本，不能相乘。 Deduplicate people for one store and one time window. Verify each event separately. These examples use independent samples. Do not multiply their rates.

依据 / Method · [第 23 章 · 经营指标](https://aipmandy.github.io/local-business-ai-growth-handbook/chapters/23.html)

下一步 / Next · [检查门店利润 / Check store margins](https://aipmandy.github.io/local-business-ai-growth-handbook/tools.html)

## 60 人看服务，9 人询问，都是有效客户吗？

Are all 9 enquiries from 60 service viewers qualified?

9 ÷ 60 = 15% 是发起咨询率。逐条核实后，若仅 5 人提出真实需求、符合服务范围并同意跟进，有效咨询率为 5 ÷ 60 ≈ 8.33%。

9 ÷ 60 = 15% initiated an enquiry. If five have a real need, fit the service area and permit follow-up, the qualified rate is 5 ÷ 60 ≈ 8.33%.

[填表复算](https://aipmandy.github.io/local-business-ai-growth-handbook/?lang=zh&stop=leads#worksheet) · [引用这段说明](https://aipmandy.github.io/local-business-ai-growth-handbook/#exercise-2)

1. 查看服务人数 / Service viewers · 人 · `#wk-field-0` → `60`
2. 其中发起咨询人数 / People who enquired · 人 · `#wk-field-1` → `9`

提交后检查 / Expected in `#wk-head` → **15%**。同时核对说明和建议 `#wk-basis`、`#wk-list`。

去掉重复消息和无关问候。表单第二项填发起咨询人数，有效咨询另记。 Exclude duplicates and unrelated greetings. Enter initiators in field two. Track qualified enquiries separately.

依据 / Method · [第 19 章 · 需求判断](https://aipmandy.github.io/local-business-ai-growth-handbook/chapters/19.html)

下一步 / Next · [检查门店利润 / Check store margins](https://aipmandy.github.io/local-business-ai-growth-handbook/tools.html)

## 约了 20 人，实际来了 14 人，到店怎么算？

Fourteen of 20 booked guests attended. What was the attendance rate?

本期应到的 20 人里，14 人有到店凭证，14 ÷ 20 = 70%。不能用所有导航人数作分母。

Fourteen verified attendees divided by 20 customers due in this period gives 70%. Use bookings due, not total direction requests.

[填表复算](https://aipmandy.github.io/local-business-ai-growth-handbook/?lang=zh&stop=visits#worksheet) · [引用这段说明](https://aipmandy.github.io/local-business-ai-growth-handbook/#exercise-3)

1. 已预约人数 / People with bookings · 人 · `#wk-field-0` → `20`
2. 实际到店人数 / People who arrived · 人 · `#wk-field-1` → `14`

提交后检查 / Expected in `#wk-head` → **70%**。同时核对说明和建议 `#wk-basis`、`#wk-list`。

按预约日核对签到或核销。到店后是否付款另记。 Match check-ins or redemptions to booking dates. Track payment separately.

依据 / Method · [第 23 章 · 经营指标](https://aipmandy.github.io/local-business-ai-growth-handbook/chapters/23.html)

下一步 / Next · [检查门店利润 / Check store margins](https://aipmandy.github.io/local-business-ai-growth-handbook/tools.html)

## 50 位新客里有 8 人再来，能算复购吗？

Do eight repeat visits among 50 first-time visitors mean eight repeat sales?

若 50 人都有完整 30 天观察期，8 人再次到店，回访率为 8 ÷ 50 = 16%。复购还要有第二次实际付款。

With a complete 30-day window, eight returners out of 50 first-time visitors give a 16% return rate. A repeat purchase requires a second payment.

[填表复算](https://aipmandy.github.io/local-business-ai-growth-handbook/?lang=zh&stop=repeat#worksheet) · [引用这段说明](https://aipmandy.github.io/local-business-ai-growth-handbook/#exercise-4)

1. 首次到店人数 / First-time visitors · 人 · `#wk-field-0` → `50`
2. 其中再次到店人数 / People who returned · 人 · `#wk-field-1` → `8`

提交后检查 / Expected in `#wk-head` → **16%**。同时核对说明和建议 `#wk-basis`、`#wk-list`。

只比较观察期完整的首访顾客。不能把同一次到店的两条记录算两次。 Use first-time visitors with complete follow-up. Merge duplicate records of one visit.

依据 / Method · [第 21 章 · 复购](https://aipmandy.github.io/local-business-ai-growth-handbook/chapters/21.html)

下一步 / Next · [检查门店利润 / Check store margins](https://aipmandy.github.io/local-business-ai-growth-handbook/tools.html)

## 错误与边界 / Errors

`#wk-form button[type="submit"]` → `#wk-error` 为空且 `#wk-label` 标明“本次结果”或 “Your result” 时才读取自填结果。

核对标错的字段后重试。错误时仍可见的教学示例不能当作结果。

Read personal results only when `#wk-error` is empty and `#wk-label` says “Your result”. Correct the indicated field and resubmit. Do not read a worked example as the result of a failed calculation.
