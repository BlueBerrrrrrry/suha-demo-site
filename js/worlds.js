'use strict';
const steam=id=>'https://store.steampowered.com/app/'+id+'/';
const briefs=[
 ['山门前的三次引导','黑神话：悟空','wukong','world',2,'古寺藏在山背后。玩家经过竹林、石阶和断桥时，你怎样让他们知道自己没走错？','选一处只在远景可见的地标。|在第二段遮住地标，换一种声音接力。|让地标在第三段重新出现，检验方向感。','用三行写下每段路的所见、所闻和下一步。',steam(2358720)],
 ['最后一拍，留给玩家','影之刃零','blade','game',1,'给一段连续的武侠身法设计可以中断的时刻。过早会显得轻飘，过晚又让人觉得按键失灵。','把翻身、落地、起步画成三格。|标出接受下一次按键的第一格。|把这个时机前移一格，比较两种感觉。','写下你选择的时机，以及玩家能看到的提示。',steam(4115450)],
 ['决赛之夜的十秒钟','英雄联盟全球总决赛','arena','esports',0,'一场虚构校园联赛刚刚决出冠军。你是导播，手里有游戏画面、选手近景和观众全景。','先决定观众需要看清哪个结果。|用十秒串起三个镜头，给每段分配时长。|假设近景信号消失，准备一个替代镜头。','列出时间码、景别和备用切换方案。','https://www.riotgames.com/en/work-with-us/offices/london'],
 ['重构夜之城','赛博朋克 2077','city-at-night','world',2,'同一条街，清晨是菜市，深夜是维修站。怎样让玩家一眼看出两种生活在这里交替？','选择两个时段共用的道具。|改变灯光和人流，保留上个时段留下的痕迹。|给街角的小店编一段只靠陈设就能读懂的往事。','写下两个时段的差别，以及贯穿其中的道具。',steam(1091500)],
 ['绕路去海边','GTA VI','neon','world',4,'从公寓到海滩只有三个街区，如何让玩家主动放弃导航给出的最短路线？','安排一条直路和一条经过球场的小路。|设计一个从直路也能感知到的事件。|让绕路带来新发现，同时允许玩家随时返回。','描述两条路线的取舍，写下让人转弯的瞬间。','https://www.rockstargames.com/VI/media/screenshots'],
 ['失约的同伴','博德之门 3','gate','game',3,'同伴错过船期，却说自己从未收到信。你可以相信他，或者当众拆穿他。','为两种选择各写一句台词。|给两条支线安排不同的关系变化。|让队伍在港口重逢，用同一件物品表现前面的选择。','写下两个分支，以及重逢时的不同细节。',steam(1086940)],
 ['井底的第二条路','动物井','well','game',1,'玩家已学会用回声找到出口。试着在同一间房里藏一条只有回头才听得见的路。','用两个不同的声音标出两条路。|明确隐藏声音出现的条件。|关闭声音，用光点或波纹提供等价提示。','写出触发条件、声音反馈和静音时的替代方案。',steam(813230)],
 ['没有路标的山谷','塞尔达传说 旷野之息','wild','world',3,'玩家从山顶看见远方的塔。下到谷底后，塔被山坡遮住了。','选择一处能在近景接力的自然景物。|安排一条爬高观察的路线。|设计一次迷路也值得的发现。','画面里哪些线索会让玩家抬头、停下或转向？','https://zelda.nintendo.com/media/'],
 ['少拿一张牌','杀戮尖塔','spire','game',4,'牌库里有十张牌，其中两张可以回复体力。每轮抽五张，现在可以加入一张强力但不回复体力的牌。','比较加入前后首轮抽到回复牌的机会。|给新牌加一个代价，让跳过也有意义。|分别为残血与满血的玩家做选择。','说明两种状态下的选牌决定，写下你想验证的猜想。',steam(646570)]
].map(([name,game,img,type,school,story,steps,prompt,url])=>({name,game,img,type,school,story,steps:steps.split('|'),prompt,url}));
const worlds=[
 ['大圣迎天','prologue',0,'《黑神话：悟空》序章，孙悟空迎战天庭','#ffdb40',8,50],
 ['夜之城','night-city',3,'未来城市中的跑车与天际线','#8bf5e5',46,52],
 ['霓虹罪城','neon',4,'GTA VI 暮色中棕榈树与霓虹街道','#ff9ce9',62,76],
 ['遗忘国度','gate',5,'遥望山谷的冒险小队','#ffdb99',46,54],
 ['井下秘境','well',6,'像素迷宫里的神秘动物','#b3b4ff',54,69],
 ['巅峰赛场','arena',2,'蓝色灯光下的英雄联盟赛事现场','#9edaff',55,58]
];
const two=n=>String(n).padStart(2,'0');
let current=0;
$('#worlds').innerHTML=worlds.map(([name,img],i)=>`<button class="thumb" data-world="${i}" aria-label="切换到${name}" data-label="${name}"><img src="assets/${img}-sm.webp" alt=""></button>`).join('');
worlds.slice(1).forEach(([,file,,alt,,desktop,mobile])=>{
 const img=new Image();img.alt=alt;img.fetchPriority='low';img.src='assets/'+file+'.webp';
 for(const [prop,x] of Object.entries({point:desktop,narrow:mobile,mobile}))img.style.setProperty('--'+prop,x+'%');
 $('#panes').append(img);
});
function world(i){
 const previous=current;
 current=(i+worlds.length)%worlds.length;
 const [name,,id,,color]=worlds[current];
 $('.stage').dataset.active=current;
 $('.stage').style.setProperty('--accent',color);
 $$('#panes img').forEach((img,n)=>img.classList.toggle('shown',n===current));
 $$('.thumb').forEach((b,n)=>b.setAttribute('aria-pressed',n===current));
 $('#count').textContent=two(current+1);
 $('.stage-copy p').textContent=['从热爱游戏，到亲手创造一个世界。','用一条街道，讲述一座城市的过去。','设计一条让人情愿绕远的路。','让玩家的一句话，改变重逢的结局。','藏起第二条路，留下一声回响。','从选手到观众，导演夺冠的十秒钟。'][current];
 $('#scene-name').textContent='WORLD '+two(current+1)+'  /  '+['黑神话：悟空','赛博朋克','GTA VI','奇幻叙事','像素解谜','电子竞技'][current];
 $('#scene-action').innerHTML=name+'<b>↗</b>';
 if(previous!==current)window.studioMotion?.scene(previous,current);
 $('#scene-action').setAttribute('aria-label',name+'，进入课题 '+briefs[id].name);
}
world(0);
$('#prev').onclick=()=>world(current-1);
$('#next').onclick=()=>world(current+1);
$('#scene-action').onclick=()=>project(worlds[current][2]);
$$('.thumb').forEach((b,i)=>b.onclick=()=>world(i));
setupTabs('.thumb',world);
let start;
$('.stage').addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
$('.stage').addEventListener('touchend',e=>{
 if(!start)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)world(current+(dx<0?1:-1));
},{passive:true});
function locationState(){
 $('.site-header').classList.toggle('scrolled',scrollY>34||!mobileNav.hidden);
 const a=$$('.desktop-nav a');
 const selected=a.filter(l=>$(l.hash).getBoundingClientRect().top<innerHeight*.35).pop()||a[0];
 for(const link of [...a,...$$('#mobile-nav a')]){
 if(link.hash===selected.hash)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
 }
 const y=$('.campus-panorama').getBoundingClientRect().top;
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('.campus-panorama img').style.transform='scale(1.15) translateY('+Math.min(5,Math.max(-5,(y/innerHeight-.35)*13))+'%)';
}
addEventListener('scroll',locationState,{passive:true});
addEventListener('resize',locationState);
locationState();
document.addEventListener('click',e=>{
 if(!mobileNav.hidden&&!e.target.closest('.menu-button'))setMenu(false);
 locationState();
});
selectSchool(0);
const storageKey='eu-studio-v3';
let record={saved:[],answers:{},done:[],path:null},storageOK=true;
try{
 const d=JSON.parse(localStorage.getItem(storageKey));
 if(d&&Array.isArray(d.saved)&&Array.isArray(d.done)&&d.answers&&typeof d.answers==='object'){
  record.saved=d.saved.filter(i=>Number.isInteger(i)&&briefs[i]);
  record.done=d.done.filter(i=>Number.isInteger(i)&&briefs[i]&&typeof d.answers[i]==='string'&&d.answers[i].trim());
  if(Number.isInteger(d.path)&&schools[d.path])record.path=d.path;
  briefs.forEach((_,i)=>{if(typeof d.answers[i]==='string')record.answers[i]=d.answers[i].slice(0,3000)});
 }
}catch{storageOK=false}
function storeRecord(){
 try{localStorage.setItem(storageKey,JSON.stringify(record));storageOK=true}catch{storageOK=false}
 const warn=$('#storage-warning');if(warn)warn.hidden=storageOK;
}
function panel(k,title,body){
 const wasOpen=dialog.open;
 showDialog(k,`<h2 id="dialog-title" tabindex="-1">${title}</h2><p id="storage-warning" ${storageOK?'hidden':''}>浏览器无法持久保存，刷新前请从我的档案导出笔记。</p>`+body);
 $('#dialog-title').focus({preventScroll:true});
 window.studioMotion?.panel(wasOpen);
}
const btn=(text,attr,kind='tour')=>`<button class="${kind}" ${attr}>${text}</button>`;
const actions=(...buttons)=>'<div class="dialog-actions">'+buttons.join('')+'</div>';
const go=(i)=>btn('查看学院','data-go="'+i+'"');
const find=()=>btn('我的档案','data-archive');
const pick=(i)=>btn(briefs[i].name+' ↗','data-project="'+i+'"','gilt');
let filter='all',more=false;
function draw(){
 const items=briefs.map((b,i)=>[b,i]).filter(([b])=>filter==='all'||b.type===filter);
 const list=filter==='all'&&!more?items.slice(0,3):items;
 $('.project-grid').innerHTML=list.map(([b,i])=>`<article><button data-project="${i}" class="project-card"><div class="project-visual"><img fetchpriority="low" src="assets/${b.img}.webp" alt=""></div><small>${b.game} · ${['赛事制作','游戏开发','环境叙事','交互体验','玩法设计'][b.school]}</small><h3>${b.name} ↗</h3></button><button class="mark" aria-label="收藏课题 ${b.name}" data-star="${i}"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg></button></article>`).join('');
 $('#more-projects').hidden=filter!=='all';
 $('#more-projects').textContent=more?'收起课题 ↑':'查看全部 9 个课题 ↓';
 sync();
}
function sync(){
 $$('[data-star]').forEach(b=>{
 const yes=record.saved.includes(+b.dataset.star);
 b.setAttribute('aria-pressed',yes);
 if(!b.classList.contains('mark'))b.textContent=yes?'已收藏 ✓':'收藏课题';
 });
}
draw();
$('#more-projects').onclick=()=>{more=!more;draw();if(!more)$('#projects').scrollIntoView()};
$$('[data-filter]').forEach(b=>b.onclick=()=>{
 filter=b.dataset.filter;window.studioMotion?.grid();$$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw();
});
function toggle(list,i){if(list.includes(i))list.splice(list.indexOf(i),1);else list.push(i);storeRecord();sync();window.studioMotion?.reward(i,list.includes(i),list===record.done)}
function project(i){
 const b=briefs[i];
 panel('课题 '+two(i+1)+' / '+b.game,b.name,`
 <img class="topic" src="assets/${b.img}.webp" alt="${b.game}公开画面">
 <p>${b.story}</p><ol>${b.steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
 <label for="answer">${b.prompt}</label>
 <textarea id="answer" maxlength="3000" rows="4" placeholder="在这里写下想法…"></textarea>
 <p id="save-state" role="status"></p>
 ${actions(btn('标记完成','id="finish"','gilt'),btn('收藏课题','data-star="'+i+'"'),find())}
 <div class="notefoot"><button class="text-link" data-route="${b.school}">${schools[b.school].name} · 培养路线 ↗</button><a href="${b.url}" target="_blank" rel="noopener noreferrer">查看官方来源 ↗</a></div>`);
 const box=$('#answer');
 box.value=record.answers[i]||'';
 function status(){
 const done=record.done.includes(i);
 $('#finish').textContent=done?'已完成 · 撤销':'标记完成';
 $('#finish').disabled=!box.value.trim();
 $('#save-state').textContent=(!storageOK?'仅本次会话保留':box.value?'已自动保存到本机':'输入后自动保存到本机')+' · '+box.value.length+'/3000';
 }
 box.oninput=()=>{if(box.value.trim())record.answers[i]=box.value;else{delete record.answers[i];record.done=record.done.filter(n=>n!==i)}
 storeRecord();status()};
 $('#finish').onclick=()=>{toggle(record.done,i);status();$('#save-state').textContent=record.done.includes(i)?'本题已完成 · 共完成 '+record.done.length+' / 9 题':'已恢复为草稿'};
 sync();status();
}
function route(i){
 const s=schools[i],id=[2,1,0,5,8][i];
 panel('LEARNING PATH / 培养路线',s.name,`<p>${s.description}</p><ol>${s.route.map(step=>'<li>'+step+'</li>').join('')}</ol><p>推荐练习 · ${briefs[id].game}</p>`+actions(pick(id),go(i),find()));
}
$('#school-more').onclick=()=>route(currentSchool);
function archive(){
 const ids=[...new Set([...record.saved,...Object.keys(record.answers).map(Number)])];
 panel('ESPORTS UNIVERSITY / 本机存档','我的档案',`
 <p>完成 ${record.done.length} / 9　 ·　 收藏 ${record.saved.length}　 ·　 草稿 ${Object.keys(record.answers).length-record.done.length}</p>
 <progress value="${record.done.length}" max="9"></progress>
 ${record.path!==null?`<button class="text-link" data-route="${record.path}">推荐方向 · ${schools[record.path].name} ↗</button>`:''}
 <div class="entries">${ids.map(i=>`<button data-project="${i}"><strong>${briefs[i].name}</strong><span>${record.saved.includes(i)?'★ ':''}${record.done.includes(i)?'已完成':record.answers[i]?'草稿':'已收藏'} ↗</span></button>`).join('')||'<p>还没有课题。收藏一项练习，或写下一句想法，就能在这里接着做。</p>'}</div>
 ${actions(btn('浏览课题','data-jump="projects"','gilt'),btn(record.path!==null?'重新测试':'专业测试','data-quiz'),ids.length||record.path!==null?btn('导出笔记','id="export"'):'')}
 <p class="dialog-note">记录只保存在当前浏览器和站点。切换设备、清理浏览器数据或更换网址前，请先导出。</p>`);
 if($('#export'))$('#export').onclick=()=>{
 const file=['电子竞技大学 · 创作档案',record.path===null?'':'推荐方向　'+schools[record.path].name,...ids.map(i=>[briefs[i].name+' · '+briefs[i].game,record.done.includes(i)?'已完成':record.answers[i]?'草稿':'已收藏',briefs[i].prompt,record.answers[i]||'',briefs[i].url].join('\n'))].join('\n\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',file],{type:'text/plain;charset=utf-8'}));a.download='电子竞技大学-创作档案.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
 };
}
