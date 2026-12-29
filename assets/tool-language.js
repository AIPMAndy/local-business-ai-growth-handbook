// Only used on tool pages. Keep form values, imported rows and downloaded data intact.
(() => {
  const key='local-business-ai-growth-handbook/locale';
  const root=document.documentElement;
  const shared=new URLSearchParams(location.search).get('lang');
  const valid=x=>x==='zh'||x==='en';
  let saved;
  try {saved=localStorage.getItem(key)} catch {}
  const device=(navigator.languages||[navigator.language]).find(x=>/^(en|zh)\b/i.test(x));
  let english=(valid(shared)?shared:valid(saved)?saved:/^zh/i.test(device||navigator.language)?'zh':'en')==='en';
  const originalTitle=document.title;
  const labels=new Map(Object.entries({
  "首页": "Home",
  "30天计划": "30-day plan",
  "测算工具": "Tools",
  "AI 提示词": "AI prompts",
  "口播脚本": "Scripts",
  "行业案例": "Cases",
  "官方来源": "Sources",
  "免费下载 PDF": "Free PDF",
  "企业服务 ↗": "Services ↗",
  "业务合作 · 星觉科技": "Xingjue Technology",
  "企业官网：www.a6no1.cn ↗": "Company · www.a6no1.cn ↗",
  "微信：": "WeChat",
  "复制微信号": "Copy ID",
  "复制微信号 AIPMAndy": "Copy ID AIPMAndy",
  "先测算，再花钱。": "Check costs before you spend",
  "不看单条爆款带来多少“可能收入”；只用你输入的订单数据算边际贡献。": "Use actual orders and costs to assess the contribution from your marketing.",
  "获客与利润测算器": "Local marketing calculator",
  "计算公式公开可复核：净贡献 = 订单 × (实收 - 变动成本) - 线索 × 单条获客成本 - 额外推广费 - 新增人力成本。": "Net contribution = orders × (payment − variable cost) − lead costs − added spending − labor.",
  "每笔真实实收（元）": "Payment per order (CNY)",
  "单笔变动成本（元）": "Variable cost per order (CNY)",
  "每条线索获客成本（元）": "Cost per lead (CNY)",
  "本月合格咨询（条）": "Qualified leads this month",
  "到店数（次）": "Store visits",
  "实际成交（单）": "Orders",
  "其他固定新增营销费（元）": "Extra fixed marketing costs (CNY)",
  "新增营销人力工时（小时）": "Extra hours worked",
  "每小时新增人力成本（元）": "Labor cost per hour (CNY)",
  "默认数字均为": "The initial figures are",
  "教学假设": "fictional examples",
  "，不是行业平均和任何真实门店的成绩。可点击「清空，录入真实数据」开始填写；未知数留空，不发生的成本明确填 0。无效输入不能导出旧结果。测算未含房租等既有固定成本，也不代表会计净利润。": ". Clear them to enter your own data. They do not represent typical or actual results.",
  "单笔贡献毛利": "Contribution per order",
  "获客线索 → 成交率": "Lead to order rate",
  "本期新增净贡献": "Net contribution this period",
  "每单新增获客总成本": "Acquisition cost per order",
  "导出测算说明 TXT ↗": "Save estimate (.txt) ↗",
  "恢复教学示例": "Restore demo",
  "清空，录入真实数据": "Clear to enter your figures",
  "门店 10 项体检": "10-point store review",
  "完成后建议优先修复最影响真实咨询的断点，而非盲目增加内容数量。": "Start with the issue that most directly prevents an enquiry.",
  "能在高德找到店": "Listed on Amap",
  "能在百度地图找到店": "Listed on Baidu Maps",
  "地址/营业时间正确": "Correct address and opening hours",
  "有可信的门头与服务图片": "Real storefront and service photos",
  "价格边界可读": "Clear pricing",
  "真实客户问题至少10条": "At least ten customer questions",
  "有至少3条可证明内容": "At least three verifiable examples",
  "主页3步内能咨询": "Enquiry within three steps",
  "有线索来源台账": "Lead sources recorded",
  "有权限/隐私检查": "Permissions and privacy checked",
  "已通过": "Complete",
  "下载门店体检 TXT": "Download review (.txt)",
  "重置体检": "Reset review",
  "所有勾选只保存在当前浏览器；下载包含你自己的体检选项，不含订单/客户数据。默认未勾选不等于检查不合格。": "Checks stay in this browser. The file includes your answers.",
  "广告 · 作者商业服务": "Ad · Optional services",
  "星觉科技 · 企业 AI + IP 获客": "Xingjue Technology · Lead generation",
  "企业 AI + IP 获客｜把专业经验变成咨询与成交。免费手册教通用方法；如需定制诊断与落地协助，可进一步沟通。": "Turn your experience into content, enquiries and sales conversations.",
  "查看企业获客服务 ↗": "Explore business services ↗",
  "星觉科技官网 ↗": "Company website ↗",
  "AI酋长Andy 官网 ↗": "Andy’s website ↗",
  "复制作者微信 AIPMAndy": "Copy WeChat ID AIPMAndy",
  "AI酋长Andy": "Andy",
  "本地生意 AI 获客保姆级攻略 · 免费开源": "Local growth guide · Free and open source",
  "先修好生意链路，再用 AI 提效。": "Improve the buying process before automating it.",
  "© 2026 AI酋长Andy · MIT · 版本 1.0.0 · 更新 2026-11-10": "© 2026 Andy · MIT",
  "隐私与数据边界": "Privacy",
  "GitHub 仓库": "GitHub",
  "作者官网": "Personal website",
  "企业 AI+IP 获客咨询": "Consulting",
  "星觉科技": "Xingjue Technology",
  "AIPMAndy（复制）": "Copy AIPMAndy",
  "到店数不能大于合格咨询数": "Visits cannot exceed qualified leads.",
  "成交数不能大于到店数": "Orders cannot exceed visits.",
  "咨询/到店/成交必须为整数": "Enter whole numbers for leads, visits and orders.",
  "数值超出可计算范围，请缩小输入": "Check the amounts. These figures exceed the calculation range.",
  "不适用": "N/A",
  "请先修正输入。": "Check the input fields.",
  "单笔贡献不为正：应先修复服务经济模型，再考虑获客。": "Contribution is zero or negative. Check the service costs first.",
  "在这些假设下，本期新增净贡献为负，建议缩小预算并复核线索质量。": "Net contribution is negative. Review the budget and quality of leads.",
  "按你输入的数字，新增净贡献为非负；仍需要实际订单与交付记录验证。": "Net contribution is zero or positive. Confirm against actual orders and delivery records.",
  "已复制到剪贴板": "Copied",
  "复制失败，请手动选择文本": "Select the text to copy it manually."
}));
  const original=new WeakMap();
  function translate(s){
    if(labels.has(s))return labels.get(s);
    if(s.includes('必须是非负数字')||s.includes('；'))return s.split('；').map(t=>labels.get(t)||t.replace(' 必须是非负数字',' must be nonnegative')).join(' ');
    return s;
  }
  const actions=document.createElement('div');
  actions.className='tool-locale';
  const back=document.createElement('a'), toggle=document.createElement('button');
  toggle.type='button';
  const home=location.protocol==='file:'?'index.html':'./';
  actions.append(back,toggle);
  const main=document.querySelector('main');
  (main||document.body).before(actions);
  const css=document.createElement('style');
  css.textContent='.tool-locale{display:flex;justify-content:space-between;align-items:center;gap:8px;max-width:1120px;margin:0 auto;padding:5px clamp(16px,4vw,34px);font:600 15px/1.4 system-ui,sans-serif;color:#22344b}.tool-locale a,.tool-locale button{display:inline-flex;align-items:center;min-height:44px;font:inherit;color:#153e83}.tool-locale a{text-decoration:underline;text-underline-offset:4px}.tool-locale button{cursor:pointer;width:auto;background:#fff;border:1px solid #8191ab;border-radius:10px;padding:5px 15px;white-space:nowrap}.tool-locale :focus-visible{outline:3px solid #136edd;outline-offset:2px}html:lang(en) body{overflow-wrap:anywhere}html:lang(en) main :is(select,input,textarea){max-width:100%;min-width:0}html:lang(en) main :is(label,button){white-space:normal;line-height:1.45}';
  document.head.append(css);
  function localize(node){
    if(!english){
      if(original.has(node)){node.nodeValue=original.get(node);original.delete(node)}
      return;
    }
    if(original.has(node))return;
    const value=node.nodeValue.trim(), parent=node.parentElement;
    if(!value||!parent||!/[一-龥]/.test(value)||parent.closest('pre,script,style,code,textarea,.tool-locale,tbody,#serpTitle,#serpDesc'))return;
    const result=translate(value);
    if(!result||result===value)return;
    if(parent.localName==='option'&&!parent.hasAttribute('value'))parent.value=parent.textContent;
    original.set(node,node.nodeValue);
    node.nodeValue=node.nodeValue.replace(value,()=>result);
  }
  function render(el){
    if(el.nodeType===Node.TEXT_NODE)return localize(el);
    if(el.nodeType!==Node.ELEMENT_NODE)return;
    const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    while(walk.nextNode())localize(walk.currentNode);
  }
  const attributes=[];
  for(const name of ['placeholder','aria-label']){
    document.querySelectorAll('['+name+']').forEach(el=>{
      const initial=el.getAttribute(name);
      if(labels.has(initial)) attributes.push(()=>el.setAttribute(name,english?labels.get(initial):initial));
    });
  }
  function apply(){
    root.lang=english?'en':'zh-CN';
    back.textContent=english?'← Handbook':'← 返回手册';
    toggle.textContent=english?'中文':'English';
    toggle.lang=english?'zh-CN':'en';
    back.href=home+'?lang='+(english?'en':'zh');
    render(document.body);
    attributes.forEach(f=>f());
    document.title=english?(document.querySelector('h1')?.innerText.trim()||'Handbook')+' · Andy':originalTitle;
  }
  toggle.addEventListener('click',()=>{
    english=!english;
    const lang=english?'en':'zh';
    try{localStorage.setItem(key,lang)}catch{}
    if(shared&&location.protocol!=='file:'){
      const url=new URL(location.href);
      url.searchParams.set('lang',lang);
      history.replaceState(history.state,'',url);
    }
    apply();
  });
  apply();
  new MutationObserver(entries=>{
    if(english)entries.forEach(e=>e.addedNodes.forEach(render));
  }).observe(document.body,{childList:true,subtree:true});
  document.querySelectorAll('#diagnosisForm,#quote-form').forEach(form=>{
    form.addEventListener('submit',()=>{
      const target=document.querySelector('#diagOutput,#quote-status');
      if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});}
    });
  });
})();
