'use strict';
const questions=[
 ['第一次走进一款游戏，你会留意什么？','队友之间如何配合','角色移动和碰撞的细节','光影和场景的构图','角色怎样回应我的选择','玩一局后还想再来的原因'],
 ['周末和朋友做游戏，你想负责哪一块？','组织试玩，记录每场对局','用引擎拼出第一个版本','画出世界和人物的样子','写一段有不同结局的对话','用纸牌测试资源和规则'],
 ['试玩的人中途放弃了，你会先做什么？','回放录像，看看团队何时脱节','排查卡顿和操作延迟','检查场景里的视觉引导','观察他们有没有看懂交互提示','调整挑战难度与奖励节奏'],
 ['给你一个月，你最想完成哪件作品？','一场自己策划的校园联赛','一个能在电脑上运行的原型','一组有故事的场景设定图','一场可以亲手改变结局的演出','一套经得起反复推敲的游戏规则']
];
let answers=[];
function quiz(n){
 if(n===questions.length){
 const scores=schools.map((_,i)=>answers.filter(x=>x===i).length);
 const i=answers.slice().reverse().find(k=>scores[k]===Math.max(...scores));
 record.path=i;storeRecord();
 const s=schools[i];
 panel('兴趣探索 / 方向建议',s.name,`<p>${s.description}</p><div class="tags">${s.tags.map(t=>'<span>'+t+'</span>').join('')}</div><p>你有 ${scores[i]} 个选择指向这个方向。得票相同时，优先参考靠后的实践偏好。</p>${storageOK?'<button class="text-link" data-archive>已保存到本机 · 打开我的档案 ↗</button>':''}`+actions(btn('查看培养路线','data-route="'+i+'"','gilt'),go(i),btn('再测一次','data-quiz')));
 return;
 }
 const q=questions[n];
 panel('专业探索 / '+two(n+1)+' · 04',q[0],`<div class="choices">${q.slice(1).map((v,i)=>`<button data-choice="${i}" aria-pressed="${answers[n]===i}"><span>${String.fromCharCode(i+65)}</span>${v}</button>`).join('')}</div>`+(n?'<button class="text-link" id="back">← 上一题</button>':''));
 if(n)$('#back').onclick=()=>quiz(n-1);
 $$('[data-choice]').forEach(b=>b.onclick=()=>{answers[n]=+b.dataset.choice;quiz(n+1)});
}
function tour(i){
 const [name,file,id,alt]=worlds[i],b=briefs[id];
 panel('校园漫游 / '+two(i+1)+' · 06',name,`<img class="tour-image" src="assets/${file}.webp" alt="${alt}"><p class="eyebrow">${schools[b.school].name} · ${b.game}</p><p>${b.story}</p>`+actions(pick(id),btn('下一站 →','data-stop="'+((i+1)%6)+'"'),btn('切换到此场景','data-set="'+i+'"'))+'<div class="notefoot"><button class="text-link" data-jump="campus">看看校园的一天 ↗</button><button class="text-link" data-jump="schools">探索五大学院 ↗</button></div>');
}
function jump(hash){
 const target=document.getElementById(hash);
 if(dialog.open)closeDialog();returnFocus=target;
 target.tabIndex=-1;
 location.hash=hash;target.scrollIntoView({block:'start'});
}
function credits(){
 panel('CREDITS / 素材索引','图像与灵感来源',`<p>世界 01 为《黑神话：悟空》序章游戏截图，世界 03 为 Rockstar 官方截图。赛博朋克画面沿用旧站素材。其余游戏和赛事画面来自下方公开页面，用于案例研习。各项权利归原权利人所有。</p><div class="entries">${briefs.map(b=>`<a href="${b.url}" target="_blank" rel="noopener noreferrer">${b.game} <span>游戏页面 ↗</span></a>`).join('')}</div><a class="text-link" href="https://i.playground.ru/e/3sWuGsgkLmHMaXOXEM7AGQ.png" target="_blank" rel="noopener noreferrer">序章截图来源 ↗</a>　<a class="text-link" href="assets/OFL.txt" target="_blank">校徽题字 Ma Shan Zheng · SIL OFL 1.1 ↗</a>`);
}
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 const d=t.dataset;
 if('archive'in d)archive();
 else if('quiz'in d){answers=[];quiz(0)}
 else if('star'in d)toggle(record.saved,+d.star);
 else if('project'in d)project(+d.project);
 else if('go'in d){selectSchool(+d.go);jump('schools')}
 else if('route'in d)route(+d.route);
 else if('jump'in d)jump(d.jump);
 else if('tour'in d)tour(current);
 else if('stop'in d)tour(+d.stop);
 else if('set'in d){world(+d.set);jump('home')}
 else if('credits'in d)credits();
});
let ctx,loop,beat=0;
function chime(){
 const time=ctx.currentTime;
 const pitch=[293.66,440,587.33,659.26,880,440,783.99,587.33][beat++%8];
 for(const freq of [pitch,146.83,220]){
  const o=ctx.createOscillator(),v=ctx.createGain();
  o.frequency.value=freq;v.gain.setValueAtTime(0,time);v.gain.linearRampToValueAtTime(freq===pitch?.036:.016,time+.4);v.gain.exponentialRampToValueAtTime(.0001,time+4);
  o.connect(v).connect(ctx.destination);o.start();o.stop(time+4.1);
 }
}
const sound=$('#sound');
sound.onclick=async()=>{
 try{
 if(ctx){clearInterval(loop);ctx.close();ctx=null}
 else{ctx=new AudioContext();await ctx.resume();chime();loop=setInterval(chime,1750)}
 sound.setAttribute('aria-pressed',!!ctx);
 sound.title=ctx?'关闭环境音乐':'开启环境音乐';sound.setAttribute('aria-label',sound.title);
 }catch{sound.title='当前浏览器不支持环境音乐';sound.disabled=true}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ctx)sound.click()});
