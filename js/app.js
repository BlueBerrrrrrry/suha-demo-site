const schools = [
  {name:'电子竞技学院',code:'ESPORTS & COMPETITION',word:'GG.',title:'不只赢下比赛，更读懂比赛。',description:'从战术分析、团队沟通，到赛事导播与俱乐部运营，探索竞技背后的完整生态。',tags:['战术与数据分析','赛事制作','竞技心理'],route:['基础训练：理解游戏机制，建立复盘与团队沟通习惯。','专业探索：用比赛数据分析战术，设计赛事规则与赛程。','协作实践：组建模拟赛事团队，完成解说、导播与视觉包装。','作品输出：交付一份比赛分析报告与一套校园联赛方案。']},
  {name:'游戏开发学院',code:'GAME DEVELOPMENT',word:'</>',title:'把「要是能这样玩」做出来。',description:'从一行代码到一个可玩世界，学习游戏编程、引擎开发与工具制作，探索 3A 游戏制作的协作方式。',tags:['游戏编程','实时引擎','开发工具'],route:['基础训练：理解编程、向量与游戏循环，完成一个小型玩法。','专业探索：学习角色控制、游戏 AI、性能优化与工具开发。','协作实践：和美术、音频同学共同制作一段可玩的垂直切片。','作品输出：完成游戏 Demo、设计文档与一次玩家测试复盘。']},
  {name:'数字艺术学院',code:'DIGITAL ARTS',word:'ART',title:'让尚不存在的世界，被看见。',description:'把灵感变为角色、场景和光影。从概念设计到实时渲染，赋予虚构世界可信的细节和独特的视觉语言。',tags:['角色与场景设计','技术美术','实时光影'],route:['基础训练：用构图、色彩与形态表达一个原创世界观。','专业探索：学习三维资产、材质、灯光与实时渲染流程。','协作实践：围绕统一风格，制作角色或场景的完整资产。','作品输出：完成概念设计集、实时场景与制作过程拆解。']},
  {name:'未来交互学院',code:'FUTURE INTERACTION',word:'XR.',title:'屏幕的边界，不是想象的边界。',description:'探索空间计算、虚拟角色与交互叙事。在现实与数字世界之间，为未来的体验设计新的入口。',tags:['XR 空间交互','交互叙事','虚拟角色'],route:['基础训练：观察人与空间的关系，建立以体验为中心的设计思维。','专业探索：尝试空间界面、分支叙事与虚拟角色交互。','协作实践：制作一段可体验的虚拟展览或交互叙事原型。','作品输出：展示交互原型、用户体验记录与迭代说明。']},
  {name:'玩法设计学院',code:'GAMEPLAY DESIGN',word:'PLAY',title:'好玩的背后，是精心设计的规则。',description:'从核心机制、战斗手感到系统循环，拆解「为什么好玩」，再把你的点子变成能让玩家投入的体验。',tags:['核心玩法设计','战斗与关卡','系统与数值'],route:['基础训练：拆解喜欢的游戏，理解目标、规则、反馈与玩家决策。','专业探索：设计核心机制、战斗节奏、关卡挑战与成长循环。','协作实践：用纸面模型或引擎原型验证想法，观察玩家真实的选择。','作品输出：交付玩法设计案、可玩原型和基于试玩反馈的迭代记录。']}
];
const projects = [
  {title:'重构夜之城',code:'PROJECT 001 / WORLD BUILDING',description:'这是一项世界构建练习：以未来都市为灵感，为一条原创街区设计有因果关系的建筑、交通、商店和居民故事。',steps:['提炼城市的视觉关键词与生活逻辑。','绘制街区地图，安排一条有叙事节奏的探索路线。','制作场景灰盒，用灯光、声音与环境细节引导玩家。'],deliverable:'目标产出：街区设定集 + 可探索场景原型。'},
  {title:'边界之外',code:'PROJECT 002 / GAME DEVELOPMENT',description:'从一个核心机制出发，设计一段十分钟以内的探索体验。以「穿越空间边界」为题，思考规则如何被玩家发现、学习并重新组合。',steps:['确定一个清晰的核心玩法，写出最小规则。','用灰盒搭建教学、变化、挑战三个关卡片段。','邀请同伴试玩，记录卡点并迭代反馈。'],deliverable:'目标产出：可玩 Demo + 关卡图 + 测试复盘。'},
  {title:'下一位，主角',code:'PROJECT 003 / ESPORTS CULTURE',description:'策划一场虚构校园联赛。让台前的每一个精彩时刻，都有公平的规则、顺畅的流程和清晰的视觉表达作为支撑。',steps:['设计比赛规则、分组方式、赛程与争议处理流程。','制作赛事识别、直播界面与内容发布方案。','通过桌面演练检查导播、裁判与选手之间的协作。'],deliverable:'目标产出：赛事策划案 + 视觉包装 + 导播流程。'}
];
const days = [
  {time:'09:00',title:'第一节课，<br>从一个「如果」开始。',description:'如果城市会呼吸，如果 NPC 有自己的记忆，如果游戏没有终点。带着问题走进世界观工作坊，让奇思妙想拥有第一张蓝图。',location:'世界观工作坊 · 创想空间',image:'campus-day',alt:'日光下的未来街区与机械手臂角色',position:'65% 40%'},
  {time:'14:00',title:'把午后的灵感，<br>变成可玩的版本。',description:'白板上画路线，引擎里搭关卡。让队友第一次走进你设计的空间，再从一句「这里好像可以更好玩」开始下一轮迭代。',location:'游戏原型实验室 · 开发工坊',image:'creative-lab',alt:'游戏角色与电子设备环绕的创作空间',position:'55% 45%'},
  {time:'18:00',title:'下课了，<br>今晚玩点什么？',description:'关掉编辑器，打开好友列表。和室友开黑、约朋友打一场合作闯关，或者窝在沙发上围观一局神操作。今晚只管享受游戏。',location:'玩家休闲区 · 好友大厅',image:'after-hours',alt:'紫蓝霓虹中的游戏角色与聚会空间',position:'50% 40%'},
  {time:'22:00',title:'单机漫游，<br>还是再开一局？',description:'去开放世界兜风，在支线故事里闲逛，或和好友再来一局。没有作业，也不用写复盘，玩什么、什么时候下线，都按自己的节奏。',location:'宿舍游戏角 · 自由时间',image:'city-at-night',alt:'灯光亮起的未来城市夜景',position:'50% 65%'}
];
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
let currentSchool = 0;
function selectSchool(index) {
  currentSchool=index; const s=schools[index];
  $$('[data-school]').forEach((button,i)=>{button.setAttribute('aria-selected',String(i===index));button.tabIndex=i===index?0:-1;});
  $('#school-panel').setAttribute('aria-labelledby',`school-tab-${index}`);
  $('#school-word').textContent=s.word;
  $('#school-kicker').textContent=`0${index+1} / ${s.code}`;
  $('#school-title').textContent=s.title;
  $('#school-description').textContent=s.description;
  $('#school-tags').replaceChildren(...s.tags.map(tag=>{const node=document.createElement('span');node.textContent=tag;return node;}));
}
$$('[data-school]').forEach(button=>button.addEventListener('click',()=>selectSchool(Number(button.dataset.school))));
function setupTabs(selector, select) {
  const buttons=$$(selector);
  buttons.forEach((button,index)=>button.addEventListener('keydown',event=>{
    let next=index;
    if(['ArrowRight','ArrowDown'].includes(event.key)) next=(index+1)%buttons.length;
    else if(['ArrowLeft','ArrowUp'].includes(event.key)) next=(index+buttons.length-1)%buttons.length;
    else if(event.key==='Home')next=0;else if(event.key==='End')next=buttons.length-1;else return;
    event.preventDefault();select(next);buttons[next].focus();
  }));
}
setupTabs('[data-school]',selectSchool);
const dialog=$('#detail-dialog');
let returnFocus=null;
function showDialog(kicker,content) {
  returnFocus=document.activeElement;
  $('#dialog-kicker').textContent=kicker;
  $('#dialog-content').innerHTML=content;
  document.body.classList.add('dialog-open');dialog.showModal();dialog.scrollTop=0;
  $('.dialog-close').focus();
}
function closeDialog(){dialog.close();}
$('.dialog-close').addEventListener('click',closeDialog);
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');returnFocus?.focus({preventScroll:true});});
$('#school-more').addEventListener('click',()=>{
  const s=schools[currentSchool];
  showDialog('LEARNING PATH / 概念培养路线',`<h2 id="dialog-title">${s.name}</h2><p>${s.description}</p><ol>${s.route.map(step=>`<li>${step}</li>`).join('')}</ol><p class="dialog-note">以上为虚构校园的课程设想，用于展示专业方向，不代表真实招生或教学安排。</p>`);
});
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  $$('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  $$('[data-category]').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;});
}));
$$('[data-project]').forEach(button=>button.addEventListener('click',()=>{
  const p=projects[Number(button.dataset.project)];
  showDialog(p.code,`<h2 id="dialog-title">${p.title}</h2><p>${p.description}</p><ol>${p.steps.map(step=>`<li>${step}</li>`).join('')}</ol><p>${p.deliverable}</p><p class="dialog-note">创作提案演示，尚非已完成的学生作品。</p>`);
}));
function selectDay(index) {
  const day=days[index];
  $$('[data-day]').forEach((button,i)=>{button.setAttribute('aria-selected',String(i===index));button.tabIndex=i===index?0:-1;});
  $('#day-panel').setAttribute('aria-labelledby',`day-tab-${index}`);
  $('#day-time').textContent=day.time;
  $('#day-label').textContent=`${index<2?'DAYTIME / CREATE':'AFTER CLASS'} / 0${index+1}`;
  $('#day-title').innerHTML=day.title;
  $('#day-description').textContent=day.description;
  $('#day-location').textContent=`↗ ${day.location}`;
  $('.day-image img').src=`assets/${day.image}.webp`;
  $('.day-image img').alt=day.alt;
  $('.day-image img').style.objectPosition=day.position;
}
$$('[data-day]').forEach(button=>button.addEventListener('click',()=>selectDay(Number(button.dataset.day))));
setupTabs('[data-day]',selectDay);
$('[data-tour]').addEventListener('click',()=>{
  showDialog('WORLD_2077 / 校园灵感漫游',`<h2 id="dialog-title">欢迎进入，未来校园。</h2><img class="tour-image" src="assets/night-city.webp" alt="用户提供的完整未来都市图片"><p>把这座城市想象成一张开放校园地图：高楼之间是世界观工作坊，街区里藏着原型实验室，广场可以成为赛事舞台。用游戏的方式，重新想象学习与生活。</p><div class="dialog-options"><button data-jump="schools">01 / 学院区域<br>探索五个成长方向 ↗</button><button data-jump="campus">02 / 生活区域<br>体验未来校园的一天 ↗</button></div><p class="dialog-note">此处为静态图文概念漫游，主视觉是创作灵感图。</p>`);
});
$('#find-path').addEventListener('click',()=>{
  showDialog('FIND YOUR PATH / 兴趣探索',`<h2 id="dialog-title">如果明天有一整天，<br>你最想做什么？</h2><p>从一件让你兴奋的事，找到值得探索的方向。</p><div class="dialog-options"><button data-path="0">研究一场精彩比赛<br>拆解战术，策划赛事 ↗</button><button data-path="1">把想法写成可运行的游戏<br>写代码，开发工具 ↗</button><button data-path="2">创造一个难忘的画面<br>设计角色，塑造场景 ↗</button><button data-path="3">发明一种全新的体验<br>探索 XR 与交互故事 ↗</button><button data-path="4">设计一个让人上头的玩法<br>构思机制，打磨规则与反馈 ↗</button></div>`);
});
$('#dialog-content').addEventListener('click',event=>{
  const path=event.target.closest('[data-path]');
  if(path){
    const index=Number(path.dataset.path),s=schools[index];
    $('#dialog-content').innerHTML=`<div class="dialog-result"><h2 id="dialog-title">从${s.name}，<br>开启你的探索。</h2><p>${s.description}</p><div class="tags">${s.tags.map(tag=>`<span>${tag}</span>`).join('')}</div><p class="dialog-note">这是一条基于你刚才选择的探索建议。兴趣可以交叉，你也可以随时体验其他方向。</p><button class="button primary" data-jump="schools" data-select-school="${index}">看看这条成长路线 <span>↗</span></button></div>`;
    $('[data-select-school]').focus();
    return;
  }
  const jump=event.target.closest('[data-jump]');
  if(jump){
    if(jump.dataset.selectSchool!==undefined)selectSchool(Number(jump.dataset.selectSchool));
    const target=document.getElementById(jump.dataset.jump);
    target.tabIndex=-1;returnFocus=target;
    closeDialog();target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
});
const menuButton=$('.menu-button'),mobileNav=$('#mobile-nav');
function setMenu(open){mobileNav.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'关闭导航菜单':'打开导航菜单');menuButton.textContent=open?'✕':'☰';}
menuButton.addEventListener('click',()=>setMenu(mobileNav.hidden));
mobileNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!mobileNav.hidden){setMenu(false);menuButton.focus();}});
matchMedia('(min-width: 721px)').addEventListener('change',event=>{if(event.matches)setMenu(false);});
