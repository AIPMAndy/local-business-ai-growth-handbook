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
    try { await navigator.clipboard.writeText(value); tell(success); return true; }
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
    target.searchParams.set('via','share');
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
  // Entries and draft text live in this page only. Event names carry no input values.
  function installWorksheet(config) {
    const panel=one('#worksheet');
    if(!panel)return;
    const by=id=>one('#wk-'+id);
    const inputs=all('#wk-form input');
    const text=v=>Array.isArray(v)?say(...v):v;
    const example=()=>config.example.map(text);
    const form=by('form'), request=by('ask');
    const source=query.get('via')==='share'?'share':!document.referrer?'direct':document.referrer.startsWith(location.origin+'/')?'internal':'referral';
    const events=Object.create(null);
    function record(action){
      events[action]=(events[action]||0)+1;
      panel.dispatchEvent(new CustomEvent('freekit:activity',{bubbles:true,detail:{source,action,count:events[action],tool:config.code}}));
    }
    const invalidLink=query.has('exercise')&&query.get('exercise')!=='1';
    let current=position;
    let usedExample=false, complete=false, changed=false, resultText='';
    const drafts=new Map();
    const labels=()=>Array.isArray(config.form[0][0])?config.form[position]:config.form;
    const label=()=>config.sections?text(config.sections[position]):
      choices[position]?.innerText.replace(/^\d+\s*/,'').trim()||say('单笔成本','Unit costs');
    const choice=()=>text(config.steps[position]);
    const trimValues=()=>inputs.map(input=>input.value.trim());
    function clearError(where){
      by(where===request?'ask-error':'error').textContent='';
      where.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
    }
    function error(where,input,message){
      by(where===request?'ask-error':'error').textContent=message;
      input.setAttribute('aria-invalid','true');input.focus();
    }
    function check(){
      clearError(form);
      const vals=trimValues();
      for(let n=0;n<vals.length;n++){
        const raw=vals[n], name=text(labels()[n]), kind=inputs[n].inputMode;
        if(!raw)return error(form,inputs[n],say('请填写「'+name+'」。','Enter a value for “'+name+'”.'));
        if(kind==='numeric'&&(!/^\d{1,9}$/.test(raw)||(!n&&Number(raw)===0)))
          return error(form,inputs[n],say(n?'请输入不超过九位的非负整数。':'样本数须为大于零的整数，最多九位。',n?'Use zero or a positive whole number, up to nine digits.':'Use a positive sample size, up to nine digits.'));
        if(kind==='decimal'&&(!/^\d{1,8}(?:\.\d{1,2})?$/.test(raw)||((!n||config.operation==='orders')&&Number(raw)===0)))
          return error(form,inputs[n],say('请检查「'+name+'」。金额最多八位整数、两位小数，售价和单笔贡献须为正。','Check “'+name+'”. Use up to eight digits and two decimals. Sale price and contribution must be positive.'));
        if(kind==='text'&&raw.length<2)
          return error(form,inputs[n],say('请把「'+name+'」写得更具体。','Add a little detail to “'+name+'”.'));
      }
      if(config.operation==='rate'&&Number(vals[1])>Number(vals[0]))
        return error(form,inputs[1],say('第二项应是第一项的子集，不能超过总数。','The second count cannot exceed the first.'));
      return true;
    }
    function outcome(values){
      const [a,b,c]=values, next=choice();
      const percent=Number(b)/Number(a)*100;
      const value=percent>0&&percent<.01?'<0.01':percent<100&&percent>99.99?'>99.99':String(Number(percent.toFixed(2)));
      const basis=text(labels()[1])+' '+b+' ÷ '+text(labels()[0])+' '+a;
      return [value+'%',basis,[Number(b)===0?
        say('先核对记录是否完整，再排查没有转化的原因。','Check for missing records before interpreting a zero result.'):
        say('这是本次样本的观察值。下次只改一个条件，按相同口径复查。','This is one sample. Change one thing and repeat with the same definition.'),next]];
    }
    function draw(){
      const vals=complete?trimValues():example();
      const [headline,basis,items]=outcome(vals);
      const kind=complete&&!usedExample?say('本次结果','Your result'):say('教学示例','Worked example');
      by('label').textContent=kind;
      by('head').textContent=headline;
      by('basis').textContent=basis;
      by('meter').style.width=(Number(vals[1])/Number(vals[0])*100)+'%';
      by('list').replaceChildren(...items.map(item=>{
        const li=document.createElement('li');li.textContent=item;return li;
      }));
      by('feedback').textContent=changed?say('输入已改变。重新提交前显示示例。','Inputs changed. Showing the example until you submit again.'):'';
      resultText=[text(config.title),kind+' · '+label(),headline,basis,...items.map((s,i)=>(i+1)+'. '+s),'',say('练习来源','Exercise')+' · '+one('link[rel="canonical"]').href].join('\n');
    }
    function refresh(){
      clearError(form);clearError(request);
      if(current!==position){
        drafts.set(current,{values:trimValues(),usedExample,complete,changed});
        const old=drafts.get(position);current=position;
        usedExample=!!old?.usedExample;complete=!!old?.complete;changed=!!old?.changed;
        inputs.forEach((input,n)=>input.value=old?.values[n]||'');
        resetPreview();
      }
      labels().forEach((name,i)=>{
        by('label-'+i).textContent=text(name);
        inputs[i].placeholder=say('例如，','e.g. ')+example()[i];
        if(usedExample)inputs[i].value=example()[i];
      });
      by('goal').placeholder=text(config.ask);
      by('choice').textContent=label();
      if(query.has('exercise')){
        by('received').hidden=false;
        by('received').textContent=invalidLink?say('这个版本的链接无法识别。可以从当前示例开始。','Unknown link version. Start with the current example.'):
          say('你打开的是公开练习。用下方示例试一次，或直接填自己的信息。','This is a shared exercise. Try the example or use your own inputs.');
      }
      draw();
      if(!by('preview').hidden)draft();
      one('#deck-toast').textContent='';
      const description=one('meta[name="description"]').content;
      const title=document.title;
      for(const [key,value]of Object.entries({'og:title':title,'og:description':description,'og:locale':say('zh_CN','en_US'),'twitter:title':title,'twitter:description':description})){
        const tag=one('meta[property="'+key+'"],meta[name="'+key+'"]');
        if(tag)tag.content=value;
      }
    }
    function show(){
      draw();
      const output=by('output');
      output.focus({preventScroll:true});
      if(output.getBoundingClientRect().bottom>innerHeight-30||output.getBoundingClientRect().top<85)
        output.scrollIntoView({block:'start'});
    }
    form.addEventListener('input',()=>{
      clearError(form);usedExample=false;changed=changed||complete;complete=false;draw();
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!check())return;
      complete=true;changed=false;show();
      record(usedExample?'example':'activation');
      if(!usedExample&&source==='share')record('share_activation');
    });
    by('example').addEventListener('click',()=>{
      clearError(form);
      inputs.forEach((input,i)=>input.value=example()[i]);
      usedExample=true;complete=true;changed=false;show();record('example');
    });
    by('copy').addEventListener('click',async()=>{
      if(await copy(resultText,say('结果已复制','Result copied')))record('result_copy');
    });
    by('download').addEventListener('click',()=>{
      const a=document.createElement('a');
      const file=new Blob(['\uFEFF',resultText],{type:'text/plain;charset=utf-8'});
      const url=URL.createObjectURL(file);
      a.href=url;a.download=languageKey.split('/')[0]+'-exercise.txt';
      a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
      by('feedback').textContent=say('已请求下载。请查看浏览器下载列表。','Download requested. Check your browser downloads.');
      record('result_download_request');
    });
    by('share').addEventListener('click',async()=>{
      const url=new URL(publicLink());
      url.searchParams.set('via','share');
      url.searchParams.set('exercise','1');
      url.hash='worksheet';
      if(await copy(url.href,say('已复制练习链接，未附带输入内容','Exercise link copied without your entries')))record('exercise_link_copied');
    });
    function resetPreview(){
      clearError(request);by('preview').hidden=true;by('text').value='';
    }
    function draft(){
      const time=by('time').selectedOptions[0].textContent.trim();
      by('text').value=[
        say('Andy 你好，我想咨询','Hi Andy, I’d like to discuss ')+text(config.subject)+' · '+label(),
        say('希望解决的问题','My goal')+' — '+by('goal').value.trim(),
        say('希望开始的时间','Preferred start')+' — '+time,
        say('想先确认适合的服务、交付内容、时间与费用。','Could we confirm the scope, deliverables, timing and fees?'),
        say('练习来源','Exercise')+' · '+one('link[rel="canonical"]').href
      ].join('\n');
      by('text').scrollTop=0;
    }
    request.addEventListener('input',resetPreview);
    request.addEventListener('submit',e=>{
      e.preventDefault();resetPreview();
      if(by('goal').value.trim().length<4)
        return error(request,by('goal'),say('请用一句话写下希望解决的问题。','Describe the specific problem in one sentence.'));
      if(!by('time').value)
        return error(request,by('time'),say('请选择希望开始的时间。','Choose a preferred start time.'));
      draft();by('preview').hidden=false;by('text').focus();by('text').setSelectionRange(0,0);by('text').scrollTop=0;record('brief_ready');
    });
    by('copy-request').addEventListener('click',async()=>{
      if(await copy(by('text').value,say('摘要已复制，尚未发送','Request copied, not sent')))record('brief_copied');
    });
    by('copy-id').addEventListener('click',async()=>{
      if(await copy('AIPMAndy',say('微信号已复制','WeChat ID copied')))record('contact_copy');
    });
    by('offer').addEventListener('click',()=>record('service_open'));
    by('service').addEventListener('toggle',()=>{if(by('service').open)record('consult_interest')});
    one('[data-language]').addEventListener('click',refresh);
    new MutationObserver(()=>{if(current!==position)refresh();}).observe(start,{attributes:true,attributeFilter:['data-step']});
    refresh();record('visit');
    if(source==='share')record('share_open');
  }
  installWorksheet({
  "code": "STORE / VISITS",
  "title": [
    "顾客在哪一步离开？",
    "Where did customers drop out?"
  ],
  "operation": "rate",
  "form": [
    [
      [
        "查看门店页人数",
        "Listing viewers"
      ],
      [
        "其中发起导航人数",
        "People requesting directions"
      ]
    ],
    [
      [
        "查看服务人数",
        "Service viewers"
      ],
      [
        "其中发起咨询人数",
        "People who enquired"
      ]
    ],
    [
      [
        "已预约人数",
        "People with bookings"
      ],
      [
        "实际到店人数",
        "People who arrived"
      ]
    ],
    [
      [
        "首次到店人数",
        "First-time visitors"
      ],
      [
        "其中再次到店人数",
        "People who returned"
      ]
    ]
  ],
  "example": [
    "80",
    "12"
  ],
  "subject": [
    "本地门店获客",
    "Local customer acquisition"
  ],
  "ask": [
    "例如，预约后未到店该先核对哪一步",
    "Why do bookings fail to turn into visits?"
  ],
  "steps": [
    [
      "核对地图入口、门头照片和营业时间，再观察导航请求。",
      "Verify the entrance, storefront photo and hours. Track direction requests again."
    ],
    [
      "写明服务范围和预约方式，单独记录有效咨询。",
      "State service coverage and booking steps. Track qualified enquiries separately."
    ],
    [
      "用顾客视角走一遍路线，核实停车、入口和预约提醒。",
      "Walk the route. Check parking, access and booking reminders."
    ],
    [
      "先问上次到店的体验，在顾客同意后再做回访。",
      "Ask about the last visit and get consent before following up."
    ]
  ],
  "sections": null
});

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
    if(!parent || parent.closest('#worksheet,.deck,.deck-mast,#author-links :is(.lang-cn,.lang-en),#deck-toast,#deck-copy,script,style,textarea,pre,code,dialog')) return;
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
