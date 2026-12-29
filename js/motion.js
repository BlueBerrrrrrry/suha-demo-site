'use strict';
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const rootStyle=getComputedStyle(document.documentElement);
 const rail=document.createElement('span');
 rail.id='rail';rail.setAttribute('aria-hidden','true');
 $('#worlds').append(rail);
 function position(){
  const active=$('.thumb[aria-pressed=true]');
  rail.style.transform='translateX('+active.offsetLeft+'px)';
 }
 new ResizeObserver(position).observe($('#worlds'));position();
 const clips=new WeakMap();
 const play=(element,frames,type='glide',delay=0,ratio=1)=>{
  if(!element||reduce.matches||!element.animate)return;
  const prev=clips.get(element);prev?.cancel();
  const ease=rootStyle.getPropertyValue('--spring-'+type).trim();
  const duration=parseFloat(rootStyle.getPropertyValue('--spring-'+type+'-duration'))*ratio;
  const effect=element.animate(frames,{easing:CSS.supports('animation-timing-function',ease)?ease:'ease-out',duration,delay,fill:'backwards'});
  clips.set(element,effect);return effect;
 };
 const slide=(element,x,delay=0)=>play(element,[{opacity:.4,translate:x+'px 0'},{opacity:1,translate:'0px 0'}],'glide',delay,.78);
 let goBack=false;
 let pointer={x:innerWidth/2,y:innerHeight/2};
 document.addEventListener('click',e=>{
  goBack=!!e.target.closest('#back'); if(!dialog.open&&e.target.closest('button')){
   const {left,top,width,height}=e.target.closest('button').getBoundingClientRect();
   pointer={x:left+width/2,y:top+height/2};
  }
 },true);
 const viewer=$('#viewer');
 $('#viewer img').src=$('#panes img').src;
 const galleryTitles=['黑神话：悟空 · 序章','赛博朋克 2077 · 夜之城','GTA VI · 罪城','博德之门 3 · 遗忘国度','动物井 · 井下秘境','英雄联盟全球总决赛'];
 function large(direction){
  const source=$$('#panes img')[current],dest=$('#viewer img');
  dest.src=source.src;dest.alt=source.alt;
  $('#viewer p').textContent=two(current+1)+' / 06　'+galleryTitles[current];
  slide(dest,direction*20);
 }
 $('#gallery').onclick=()=>{viewer.showModal();large(0)};
 $('#viewer .leave').onclick=()=>viewer.close();
 $('#prior').onclick=()=>world(current-1);
 $('#later').onclick=()=>world(current+1);
 viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();world(current+(e.key==='ArrowLeft'?-1:1))}
 });
 let touch;
 viewer.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
 viewer.addEventListener('touchend',e=>{
  if(!touch||e.touches.length)return;
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.4)world(current+(dx<0?1:-1));
  touch=null;
 },{passive:true});
 function scene(before,after){
  const step=(after-before+6)%6<=3?1:-1;
  const imgs=$$('#panes img');
  position();
  imgs.forEach((img,i)=>{
   img.setAttribute('aria-hidden',String(i!==after));
   clips.get(img)?.cancel();
  });
  if(viewer.open){large(step);return}
  if(reduce.matches)return;
  const edge=step>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)';
  play(imgs[before],[{opacity:1},{opacity:1}],'flow');
  play(imgs[after],[{zIndex:1,clipPath:edge},{zIndex:1,clipPath:'inset(0 0 0 0)'}],'flow');
  slide($('.scene'),step*22,55);
  slide($('.stage-copy p'),step*15,55);
  play($('#count'),[{opacity:.3,translate:'0 6px'},{opacity:1,translate:'0 0'}],'snap');
 }
 function panel(wasOpen){
  if(!wasOpen){
   const r=dialog.getBoundingClientRect();
   const limit=v=>Math.min(95,Math.max(5,v))+'%';
   dialog.style.transformOrigin=limit((pointer.x-r.left)*100/r.width)+' '+limit((pointer.y-r.top)*100/r.height);
  }else slide($('#dialog-content'),goBack?-14:14);
 }
 function tab(name,step){
  const school=name==='school';
  const photo=$(school?'.school-photo':'.day-image'),copy=$(school?'.school-detail':'.day-copy');
  play(photo,[{opacity:.55,clipPath:step>0?'inset(0 4% 0 0)':'inset(0 0 0 4%)'},{opacity:1,clipPath:'inset(0)'}],'glide');
  slide(copy,step>0?16:-16,44);
 }
 function reward(i,on,done){
  const control=done?$('#finish'):dialog.open?$('dialog [data-star]'):$('.mark[data-star="'+i+'"] svg');
  play(control,[{scale:.93},{scale:1}],'pop');
  if(!on)return;
  if(!dialog.open)play($('.passport svg'),[{rotate:'-15deg',scale:1.18},{rotate:'0deg',scale:1}],'pop',100);
  else play(done?$('#save-state'):control,[{color:'#ffe056',translate:'0 4px'},{translate:'0 0'}],'pop');
 }
 function grid(){requestAnimationFrame(()=>$$('.project-grid article').forEach((el,i)=>slide(el,12,Math.min(3,i)*35)))}
 $('#more-projects').addEventListener('click',grid);
 window.studioMotion={scene,tab,panel,reward,grid};
})();
