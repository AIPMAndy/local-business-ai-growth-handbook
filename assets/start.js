(() => {
  'use strict';
  const start = document.querySelector('#first-task');
  if (!start) return;
  const one = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const meta = document.documentElement;
  const languageKey = 'local-business-ai-growth-handbook/locale';
  const query = new URLSearchParams(location.search);
  const valid = value => ['zh','en'].includes(value) && value;
  let saved;
  try { saved = localStorage.getItem(languageKey); } catch {}
  const preferred = (navigator.languages || [navigator.language]).find(s => /^(en|zh)\b/i.test(s));
  let lang = valid(query.get('lang')) || valid(saved) || (/^zh/i.test(preferred || navigator.language) ? 'zh' : 'en');
  const say = (cn,en) => lang === 'en' ? en : cn;
  const menu = one('.deck-menu');
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  document.addEventListener('click', e => {
    if(!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
  });
  document.addEventListener('focusin', e => { if(!menu.contains(e.target)) menu.open = false; });
  let timer = 0;
  function tell(message) {
    const el = one('#deck-toast');
    el.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => { el.textContent = ''; },3200);
  }
  async function copy(value, success) {
    try { await navigator.clipboard.writeText(value); tell(success); }
    catch {
      const modal = one('#deck-copy'), input = modal.querySelector('textarea');
      input.value = value;
      if (!modal.showModal) { window.prompt(say('请手动复制','Copy manually'),value); return; }
      modal.showModal();
      input.focus(); input.select();
    }
  }
  one('[data-copy-id]')?.addEventListener('click',() => copy('AIPMAndy',say('已复制微信号 AIPMAndy','WeChat ID copied · AIPMAndy')));
  const choices = all('[data-pick]');
  const options = ['maps','leads','visits','repeat'];
  let position = Math.max(0,options.indexOf(query.get('stop')));
  function choose(index) {
    position = index;
    start.dataset.step = index;
    choices.forEach((b,i) => b.setAttribute('aria-pressed',String(i === index)));
    all('[data-panel]').forEach(n => n.hidden = Number(n.dataset.panel) !== index);
    paint();
  }
  choices.forEach((el,i) => el.addEventListener('click',() => choose(i)));
  function publicLink(){
    const target = new URL(one('link[rel="canonical"]').href);
    target.searchParams.set('lang',lang);
    if(options[position]) target.searchParams.set('stop',options[position]);

    return target.toString();
  }
  all('[data-share]').forEach(btn => btn.addEventListener('click',() => copy(publicLink(),say('分享链接已复制','Share link copied'))));
  const localized = ['本地生意 AI 获客 · 从附近搜索到复购','Local discovery · From maps to repeat visits'];
  function language(){
    meta.lang = say('zh-CN','en');
    document.title = localized[Number(lang==='en')];
    one('meta[name="description"]').content = say('按地图、咨询、预约、复购四个环节找出门店流失点，配合 26 章手册、口播脚本和 30 天行动表逐项改进。','Find gaps between local discovery, enquiries, visits and repeat sales with practical lessons and scripts.');
    one('[data-language]').setAttribute('aria-label',say('EN · Switch to English','中文 · 切换至中文'));
    all('[data-english]').forEach(n => {
      if(!n.dataset.chinese) n.dataset.chinese=n.textContent;
      n.textContent = say(n.dataset.chinese,n.dataset.english);
    });
    all('[data-en-placeholder]').forEach(n => {
      if(!n.dataset.zhPlaceholder) n.dataset.zhPlaceholder = n.placeholder;
      n.placeholder = say(n.dataset.zhPlaceholder,n.dataset.enPlaceholder);
    });
    choose(position);
  }
  one('[data-language]').addEventListener('click',() => {
    lang = say('en','zh');
    try { localStorage.setItem(languageKey,lang); } catch {}
    if(query.has('lang') && location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.set('lang',lang); history.replaceState(history.state,'',url);
    }
    language();
  });
  function paint() {}
  language();
})();

// Original evidence, customer disclosures and source documents stay in Chinese.
(() => {
  const strings = new Map(Object.entries({
  "未找到匹配章节": "No lessons found",
  "从被发现到再次到店": "From discovery to repeat visits",
  "没有成交链路，单纯增加浏览量只是在制造忙碌。": "Follow one customer from search to service. Track each handoff.",
  "发现": "Discovery",
  "地图与本地搜索": "Local maps and search",
  "信任": "Trust",
  "口碑与专业内容": "Reviews and evidence",
  "咨询": "Enquiry",
  "明确问题与范围": "Scope and needs",
  "到店": "Visit",
  "预约与交付": "Booking and delivery",
  "成交": "Sale",
  "净贡献与体验": "Contribution and experience",
  "复购": "Repeat visits",
  "持续服务关系": "Ongoing care",
  "开店后，先检查这五件事": "Five checks for a new shop",
  "每一步都有可交付的凭证。你做完了才算通过，而不是“看懂了就算会”。": "Keep a record of what you tested and what changed.",
  "广告 · 作者商业服务": "Consulting · Ad",
  "星觉科技 · 企业 AI + IP 获客": "Xingjue · Marketing for local businesses",
  "让真实的本地生意，被更多需要的人找到。。免费手册教通用方法；如需定制诊断与落地协助，可进一步沟通。": "Optional help applying the guide to your own store.",
  "查看企业获客服务 ↗": "Explore services ↗",
  "星觉科技官网 ↗": "Company site ↗",
  "AI 酋长 Andy 官网 ↗": "Andy · WeChat",
  "复制作者微信 AIPMAndy": "Copy WeChat ID AIPMAndy",
  "先做诊断": "Check your store",
  "知道问题在哪里": "Find the gap",
  "让附近人找到": "Improve discovery",
  "高德/百度/点评": "Maps and reviews",
  "AI做30个选题": "Plan 30 topics",
  "客户原话出发": "Start with real questions",
  "承接有效咨询": "Handle enquiries",
  "不只要点赞": "Ask what people need",
  "算清楚真实回报": "Check the return",
  "订单和利润说话": "Compare sales and costs",
  "按问题找教程": "Find a lesson",
  "教程不是灵感清单，而是可以逐项验收的操作手册。": "Search the 26 lessons. The full source text is in Chinese.",
  "26 章": "26 lessons",
  "清空搜索": "Clear search",
  "门店工具与案例": "Resources for shop owners",
  "30天执行清单": "30-day plan",
  "每天只做一件重要事，自动记录勾选进度。": "A daily task with progress saved on this device.",
  "获客贡献测算器": "Contribution calculator",
  "输入你自己的真实数据，算净贡献而非空喊收入。": "Use your own costs and orders.",
  "18套可复制提示词": "18 AI prompts",
  "定位、地图、拍摄、回复、风控直接复制使用。": "Adapt prompts for listings, filming and replies.",
  "24条口播脚本": "24 video scripts",
  "从真实问题出发，替换为你自己可证明的素材。": "Replace examples with evidence from your shop.",
  "6个行业场景": "Six industries",
  "匿名经验和模拟教学分级。": "Anonymized accounts and simulations are labeled separately.",
  "71 页免费 PDF": "Free PDF · 71 pages",
  "A5 便携阅读版，离线可读；含来源、模板与自选服务联系方式。": "Portable Chinese edition with sources and templates.",
  "家庭生意，只讲方法，不晒隐私。": "Learn from the method while protecting privacy",
  "项目包含一个匿名汽车服务业场景，不披露具体门店、城市、个人信息、客户资料、合同、收入或可反向识别的细节。": "The automotive example omits the shop, location, people, customer records, contract and financial details.",
  "企业 AI + IP 获客｜把专业经验变成咨询与成交。免费手册教通用方法；如需定制诊断与落地协助，可进一步沟通。": "Ask about optional consulting for your business. The guide remains free.",
  "先选一个能赚钱的服务": "Pick a service you can deliver profitably",
  "先算利润，不要先追播放量": "Work out the margin",
  "先做一次门店获客体检": "Audit your storefront",
  "找出客户掏钱之前问的问题": "Collect questions people ask before buying",
  "只看周边真实竞品": "Review nearby alternatives",
  "高德地图：让附近人找得到你": "Verify your Amap listing",
  "百度地图：修好第二个入口": "Check Baidu Maps",
  "大众点评 / 美团：建立可信门面": "Improve Meituan and Dianping listings",
  "抖音来客：先有店，再谈短视频": "Set up Douyin for local sales",
  "小红书：先解决一个同城问题": "Answer a local question on Xiaohongshu",
  "视频号：用店主本人的可信度": "Build trust on WeChat Channels",
  "主页不是简介，是成交入口": "Turn the profile into a booking path",
  "用AI做内容前，先建事实库": "Build a verified fact bank",
  "把10条客户原话变成30个选题": "Turn ten questions into 30 topics",
  "口播结构：先结果，再过程": "Write a short spoken script",
  "六类短视频模板轮换": "Rotate six video formats",
  "一个人一部手机就够拍": "Film with a phone",
  "AI剪辑与复用要有质检": "Check AI edits",
  "私信接待：先判断需求，再报价": "Qualify a private enquiry",
  "产品套餐：不要随意降价": "Price a service bundle",
  "老客户复购：靠服务提醒": "Plan a useful reminder",
  "评价不是刷出来的": "Ask for honest reviews",
  "看正确的6个数字": "Track six business metrics",
  "每周只做一个对照实验": "Compare one change a week",
  "90天放大：先稳定，再复制": "Plan the next 90 days",
  "合规、权限与经营数据隔离": "Separate customer and business records",
  "开始学习 ↗": "Read lesson ↗",
  "打开保姆级步骤": "Read the lesson",
  "复制微信号": "Copy ID",
  "公司官网": "Company",
  "个人官网": "Personal site",
  "微信": "WeChat",
  "个人微信：": "WeChat",
  "作者：AI 酋长 Andy": "By Andy",
  "咨询服务": "Consulting",
  "访问个人官网 ↗": "Personal site ↗",
  "访问星觉科技官网 ↗": "Company site ↗",
  "已复制 ✓": "Copied ✓",
  "标记完成": "Mark complete",
  "不可达到": "Not reachable",
  "已保存到当前浏览器。": "Saved in this browser.",
  "按当前假设每单广告后贡献": "Contribution after advertising",
  "当前假设下每单亏损": "Loss per order",
  "当前假设下每单刚好不亏": "Break-even",
  "这一组假设的单笔贡献为正；下一步核对收款、交付、退货和真实订单成本。": "Positive contribution. Check payment, delivery and returns against actual costs.",
  "当前成本结构不能达到你设定的每单目标利润。": "These costs exceed the target margin.",
  "广告获客费吃掉了贡献：先设损失上限，检查真实报价和渠道转化，不要扩大投放。": "Acquisition exceeds available margin. Check the quotes and actual conversion rate before scaling.",
  "广告前单笔贡献已经不为正：先调整售价、供货、物流或费用结构，广告不能修复负贡献。": "There is no contribution before ads. Review product and delivery costs first.",
  "已复制，可在微信搜索添加": "Search WeChat for this ID.",
  "已复制：AIPMAndy": "ID copied",
  "请手动复制微信号：AIPMAndy": "Select and copy AIPMAndy.",
  "复制失败，请手动复制": "Copy ID again",
  "已复制到剪贴板": "Copied to clipboard",
  "复制失败，请手动选择文本": "Select the text and copy it manually.",
  "复制失败，请手动选取：AIPMAndy": "Copy failed. Select and copy AIPMAndy.",
  "复制失败 · 重试": "Try again"
}));
  const previous = new WeakMap();
  const en = () => document.documentElement.lang === 'en';
  function renderText(node) {
    const value=node.nodeValue.trim();
    if (!value) return;
    if(!en()) {
      if(previous.has(node)) {
        node.nodeValue=previous.get(node);
        previous.delete(node);
      }
      return;
    }
    if (previous.has(node) || !/[\u3400-\u9fff]/.test(value)) return;
    const parent=node.parentElement;
    if(!parent || parent.closest('.deck,.deck-mast,#author-links :is(.lang-cn,.lang-en),#deck-toast,#deck-copy,script,style,textarea,pre,code,dialog')) return;
    let translation=strings.get(value);
    if(!translation) {
      const clean=value
        .replace(/^(\d+)\s*章$/,'$1 lessons').replace(/^第\s*(\d+)\s*章$/,'Lesson $1')
        .replace(/^已完成 (\d+ \/ 30) 天$/,'$1 complete').replace(/^(\d+ \/ \d+) (?:已完成|项已完成|项)$/,'$1 complete')
        .replace(/^(\d+\/\d+) (章|例|个)$/,'$1').replace(/^找到 (.+) 张操作卡$/,'$1 cards')
        .replace(/^(\d+) 单$/,'$1 orders').replace(/^([\d.-]+) 元$/,'CNY $1')
        .replace(/^CHAPTER (\d+).*$/,'Lesson $1').replace(/^CH (\d+) · .+$/,'Lesson $1')
        .replace(/^(\d\d-\d\d) \/ .+$/,'Task $1')
        .replace(/^DAY (\d+) \/ .+$/,'Day $1').replace(/^第 (\d+) 天/,'Day $1')
        .replace(/^(\d+)件样本开卖前预备现金.+$/,'Cash reserve for $1 units. Verify the quotes and payout schedule separately.')
        .replace(/(.+)｜第一步$/,(_,name)=>(strings.get(name)||name)+' · First step')
        .replace(/^(\d+) 个动作 · (\d+) 分钟$/,'$1 actions · $2 min');
      if(clean!==value) translation=clean;
    }
    if (!translation) return;
    if (parent.localName==='option'&&!parent.hasAttribute('value')) parent.value=parent.textContent;
    previous.set(node,node.nodeValue);
    node.nodeValue=node.nodeValue.replace(value,()=>translation);
  }
  function render(tree) {
    if(tree.nodeType===Node.TEXT_NODE){renderText(tree);return;}
    if(tree.nodeType!==Node.ELEMENT_NODE) return;
    const walker=document.createTreeWalker(tree,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) renderText(walker.currentNode);
  }
  function install() {
    document.querySelectorAll('[data-search]').forEach(a=>{
      const title=a.querySelector('h3')?.textContent;
      if(strings.has(title)) a.dataset.search+=' '+strings.get(title).toLowerCase();
    });
    const placeholders={"chapterSearch": "Search maps, repeat visits, video…"};
    function refresh(){
      render(document.querySelector('main'));
      document.querySelectorAll('footer,aside.author-strip,#toast').forEach(render);
      for(const [key,label] of Object.entries(placeholders)) {
        const input=document.getElementById(key);
        if(!input)continue;
        if(!input.dataset.original)input.dataset.original=input.placeholder;
        input.placeholder=en()?label:input.dataset.original;
      }
    }
    refresh();
    document.querySelector('[data-language]').addEventListener('click',refresh);
    const watch = new MutationObserver(records=>{
      if(!en())return;
      records.forEach(record=>record.addedNodes.forEach(render));
    });
    const toast=document.getElementById('toast');
    if(toast) watch.observe(toast,{childList:true});
    watch.observe(document.querySelector('main'),{subtree:true,childList:true});
  }
  if(document.readyState!=='loading') install();
  else window.addEventListener('DOMContentLoaded',install,{once:true});
})();
