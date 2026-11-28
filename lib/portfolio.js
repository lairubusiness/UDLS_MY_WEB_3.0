/* All interactive behaviour of the portfolio, ported 1:1 from the original <script>.
   Runs once in the browser (called from components/Effects.js) and returns a cleanup
   function that removes every listener, timer and animation loop it started. */
import { PROJECTS, PHOTO, LOGO } from "@/data/content";

export function initPortfolio() {
"use strict";
var alive = true, cleanups = [];
function on(t, ev, fn, o) { t.addEventListener(ev, fn, o); cleanups.push(function () { t.removeEventListener(ev, fn, o) }) }
function later(fn, ms) { var id = setTimeout(function () { if (alive) fn() }, ms); cleanups.push(function () { clearTimeout(id) }); return id }

var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---------------- static renders ---------------- */
$("#yr").textContent=new Date().getFullYear();

/* ---------------- images with graceful fallback ---------------- */
$$("[data-logo]").forEach(function(img){
  var box=img.parentNode; img.onload=function(){if(img.naturalWidth>0)box.classList.add("has-img")};
  img.onerror=function(){box.classList.remove("has-img");img.removeAttribute("src")};
  img.src=LOGO;
});
(function(){var img=$("#portraitImg"),box=$("#portrait");
  img.onload=function(){if(img.naturalWidth>0)box.classList.add("ok")};
  img.onerror=function(){box.classList.remove("ok")};
  img.src=PHOTO;
})();

/* ---------------- pixel buttons ---------------- */
function buildButtons(){
  $$(".pbtn").forEach(function(b){
    var px=$(".px",b); if(!px){px=document.createElement("span");px.className="px";b.insertBefore(px,b.firstChild)}
    var w=b.offsetWidth,h=b.offsetHeight; if(!w)return;
    var T=+b.dataset.px||10, cols=Math.max(2,Math.round(w/T)), rows=Math.max(2,Math.round(h/T));
    var key=cols+"x"+rows; if(px.dataset.k===key)return; px.dataset.k=key;
    px.style.gridTemplateColumns="repeat("+cols+",1fr)"; px.style.gridTemplateRows="repeat("+rows+",1fr)";
    var r=rng(cols*31+rows),html="";
    for(var y=0;y<rows;y++)for(var x=0;x<cols;x++){var base=x/cols;
      html+='<i style="--d:'+(base*.3+r()*.22).toFixed(3)+'s;--d2:'+(base*.3+r()*.22).toFixed(3)+'s"></i>'}
    px.innerHTML=html;
  });
}

/* ---------------- project covers + pixel dissolve ---------------- */
var W=960,H=540,SC=[];
function drawCover(p,i){
  var c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d"),r=rng(i*97+13);
  var gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,p.bg[0]);gr.addColorStop(1,p.bg[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.strokeStyle=p.ac;g.fillStyle=p.ac;g.lineWidth=2;g.globalAlpha=.55;
  var k,x,y,w,h,j;
  if(i===0){var pts=[];for(k=0;k<22;k++)pts.push([r()*W,60+r()*300]);
    pts.forEach(function(a,n){var b=pts[(n*7+3)%pts.length];g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()});
    pts.forEach(function(a){g.beginPath();g.arc(a[0],a[1],6+r()*8,0,7);g.fill()})}
  else if(i===1){g.strokeRect(150,50,660,300);g.beginPath();g.moveTo(150,92);g.lineTo(810,92);g.stroke();
    for(k=0;k<3;k++){g.beginPath();g.arc(176+k*24,71,6,0,7);g.fill()}
    g.fillRect(180,130,260,26);g.fillRect(180,176,380,12);g.fillRect(180,200,320,12);g.fillRect(180,260,130,40);g.strokeRect(600,130,170,190)}
  else if(i===2){g.lineWidth=6;g.beginPath();g.moveTo(0,300);g.bezierCurveTo(240,60,520,360,W,120);g.stroke();
    for(k=0;k<6;k++){var t=k/5,px=t*W,py=300+(120-300)*t-Math.sin(t*Math.PI)*70;g.beginPath();g.arc(px,py,11,0,7);g.fill()}
    g.fillRect(560,150,120,44)}
  else if(i===3){g.lineWidth=3;for(k=1;k<9;k++){g.beginPath();g.arc(W*.7,H*.95,k*50,Math.PI,Math.PI*2);g.stroke()}
    for(k=0;k<10;k++){g.beginPath();g.arc(120+r()*500,80+r()*240,10+r()*26,0,7);g.fill()}}
  else if(i===4){for(k=0;k<10;k++){w=56+r()*40;h=70+r()*220;g.fillRect(50+k*85,370-h,w,h)}
    g.globalAlpha=.9;g.fillRect(0,370,W,4)}
  else if(i===5){g.lineWidth=5;g.beginPath();g.roundRect?g.roundRect(160,110,420,210,90):g.rect(160,110,420,210);g.stroke();
    g.fillRect(230,190,70,18);g.fillRect(256,164,18,70);
    [[470,160],[520,205],[470,250],[420,205]].forEach(function(q){g.beginPath();g.arc(q[0],q[1],17,0,7);g.fill()})}
  else if(i===6){g.beginPath();g.arc(330,210,150,0,7);g.stroke();
    for(k=0;k<8;k++){g.beginPath();g.moveTo(330,210);g.lineTo(330+Math.cos(k*.785)*150,210+Math.sin(k*.785)*150);g.stroke()}
    for(k=0;k<12;k++){g.beginPath();g.arc(330+(r()-.5)*190,210+(r()-.5)*190,9,0,7);g.fill()}}
  else if(i===7){for(k=0;k<3;k++)for(j=0;j<9;j++){g.fillRect(70+k*290,70+j*30,r()>.2?250-r()*70:120,j===0?20:9)}}
  else if(i===8){for(k=0;k<4;k++){g.save();g.translate(560-k*70,70+k*44);g.strokeRect(0,0,260,170);g.fillRect(20,28,170,12);g.fillRect(20,60,210,8);g.fillRect(20,86,190,8);g.restore()}}
  else if(i===9){for(y=0;y<9;y++)for(x=0;x<16;x++){if(r()<.1+y*.09){g.globalAlpha=.25+r()*.6;g.fillRect(x*60,y*40,56,36)}}}
  else{for(k=0;k<3;k++){x=100+k*230;g.strokeRect(x,50,170,320);g.fillRect(x+16,70,138,56);g.fillRect(x+16,142,60,60);g.fillRect(x+88,142,66,60);g.fillRect(x+16,222,138,14);g.fillRect(x+16,250,100,14)}}
  g.globalAlpha=1;
  /* label */
  var num=(i+1<10?"0":"")+(i+1)+" / "+PROJECTS.length;
  g.fillStyle="rgba(255,255,255,.75)";g.font="500 20px 'JetBrains Mono',monospace";g.fillText(num,40,52);
  g.textAlign="right";g.fillText(p.s.toUpperCase(),W-40,52);g.textAlign="left";
  g.fillStyle="#fff";g.font="700 58px Rubik,sans-serif";g.fillText(p.c,40,H-78);
  g.fillStyle="rgba(255,255,255,.8)";g.font="500 21px 'JetBrains Mono',monospace";g.fillText(p.t.join("  ·  "),40,H-36);
  return c;
}
function Dissolver(cv,T){
  this.cv=cv;cv.width=W;cv.height=H;this.ctx=cv.getContext("2d");this.T=T;
  this.cols=Math.ceil(W/T);this.rows=Math.ceil(H/T);this.a=0;this.b=0;this.p=0;
  var r=rng(W+T);this.thr=[];
  for(var y=0;y<this.rows;y++)for(var x=0;x<this.cols;x++)this.thr.push((1-y/(this.rows-1))*.35+r()*.5);
  this.render();
}
Dissolver.prototype.render=function(){
  var c=this.ctx,T=this.T;c.globalAlpha=1;c.drawImage(SC[this.a],0,0);
  if(this.b===this.a||this.p<=0)return;
  for(var y=0;y<this.rows;y++)for(var x=0;x<this.cols;x++){
    var al=clamp((this.p-this.thr[y*this.cols+x])/.15,0,1);
    if(al>0){c.globalAlpha=al;c.drawImage(SC[this.b],x*T,y*T,T,T,x*T,y*T,T,T)}
  }
  c.globalAlpha=1;
};
Dissolver.prototype.go=function(to){
  var self=this;if(to===self.target&&self.running)return;
  if(reduce){self.a=to;self.b=to;self.p=0;self.render();return}
  var base=self.p>.5?self.b:self.a; if(base===to&&self.p===0&&!self.running)return;
  cancelAnimationFrame(self.raf);
  self.a=base;self.b=to;self.p=0;self.target=to;self.running=true;
  var t0=performance.now(),ms=800;
  var step=function(n){if(!alive)return;var t=clamp((n-t0)/ms,0,1),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;self.p=e;self.render();
    if(t<1)self.raf=requestAnimationFrame(step);else{self.a=to;self.b=to;self.p=0;self.running=false;self.render()}};
  self.raf=requestAnimationFrame(step);
};

var pscroll=$("#pscroll"),plistWrap=$("#plistWrap"),pbar=$("#pbar"),listEl=$("#plist");
var ITEM=78,PSTEP=420,PS=1,pcur=0,pitems=[],pdis;
var pinned=function(){return innerWidth>980};
function detail(i){var p=PROJECTS[i];
  $("#pType").textContent=p.s;$("#pTitle").textContent=p.n;$("#pDesc").textContent=p.d;
  $("#pTech").innerHTML=p.t.map(function(t){return "<span>"+esc(t)+"</span>"}).join("");
  $("#pLinks").innerHTML=p.l.map(function(l,n){return '<a class="pbtn sm'+(n?"":" solid")+'" href="'+esc(l[1])+'" target="_blank" rel="noopener"><span class="lbl"><i class="ar ar-out">↗</i><i class="ar ar-in">→</i><b>'+esc(l[0])+"</b></span></a>"}).join("");
  $$(".pitem",listEl).forEach(function(b,n){b.classList.toggle("on",n===i)});
  buildButtons();
}
function select(i){if(i===pcur)return;pcur=i;detail(i);pdis.go(i)}
function goProject(i){
  if(!pinned()){select(i);return}
  var top=pscroll.getBoundingClientRect().top+scrollY;
  scrollTo({top:top-96+i*PSTEP+1,behavior:reduce?"auto":"smooth"});
}
function resetP(){
  listEl.style.transform="";
  pitems.forEach(function(o){o.li.style.opacity="";o.li.style.transform="";o.li.style.visibility="";o.ch.forEach(function(c){c.style.transform=""})});
}
function measureP(){
  PSTEP=Math.max(300,Math.round(innerHeight*.42));PS=(PROJECTS.length-1)*PSTEP;
  if(pinned()){pscroll.style.height=($("#psticky").offsetHeight+PS)+"px"}else{pscroll.style.height="";resetP()}
  applyProjects();
}
/* Scroll position drives the list. Two sine waves with different frequencies ripple the titles sideways,
   and two more ripple the letters up and down; both shift with scroll, so the text moves as you scroll. */
function applyProjects(){
  if(!pinned()||!pitems.length)return;
  var r=pscroll.getBoundingClientRect(),f=clamp((96-r.top)/PS,0,1),af=f*(PROJECTS.length-1);
  plistWrap.scrollTop=0;
  listEl.style.transform="translateY("+(plistWrap.clientHeight/2-ITEM/2-af*ITEM).toFixed(1)+"px)";
  pbar.style.setProperty("--f",f.toFixed(3));
  var idx=Math.round(af);if(idx!==pcur)select(idx);
  pitems.forEach(function(o,i){
    var d=i-af,ad=Math.abs(d);
    if(ad>4.6){o.li.style.visibility="hidden";return}
    o.li.style.visibility="visible";
    var m=Math.min(1,ad),op=clamp(1-ad*.22,.1,1),sc=1-Math.min(ad,3)*.045;
    var x=26+(reduce?0:m*(22*Math.sin(d*1.15)+10*Math.sin(d*2.8-af*1.7)));
    o.li.style.opacity=op.toFixed(3);
    o.li.style.transform="translateX("+x.toFixed(1)+"px) scale("+sc.toFixed(3)+")";
    if(!reduce&&ad<3.6){for(var j=0;j<o.ch.length;j++){
      var y=m*(2.6*Math.sin(j*.5+af*2.4)+1.6*Math.sin(j*1.15-af*3.3));
      o.ch[j].style.transform="translateY("+y.toFixed(2)+"px)"}}
  });
}
function initProjects(){
  SC=PROJECTS.map(drawCover);
  pdis=new Dissolver($("#cvProj"),30);
  cleanups.push(function(){cancelAnimationFrame(pdis.raf)});
  /* the list items are rendered by React (components/Projects.js) */
  pitems=$$("li",listEl).map(function(li){return{li:li,ch:$$(".ch",li)}});
  $$(".pitem",listEl).forEach(function(b){
    on(b,"click",function(){goProject(+b.dataset.i)});
    on(b,"focus",function(){if(pinned())goProject(+b.dataset.i);else select(+b.dataset.i)});
  });
  on(plistWrap,"scroll",function(){if(pinned())plistWrap.scrollTop=0});
  detail(0);measureP();
}

/* ---------------- page curtain + navigation ---------------- */
var pt=$("#pt"),ptl=$("#ptl"),busy=false,TITLES={home:"Home",about:"About",services:"Services",skills:"Skills",experience:"Experience",projects:"Projects",education:"Education",contact:"Contact"};
function buildPT(){
  var size=Math.ceil(innerWidth/(innerWidth<700?7:16)),cols=Math.ceil(innerWidth/size),rows=Math.ceil(innerHeight/size),r=rng(11),html="";
  pt.style.gridTemplateColumns="repeat("+cols+",1fr)";pt.style.gridTemplateRows="repeat("+rows+",1fr)";
  for(var y=0;y<rows;y++)for(var x=0;x<cols;x++){var ny=y/Math.max(1,rows-1);html+='<i style="--d:'+((1-ny)*.35+r()*.2).toFixed(3)+'s"></i>'}
  pt.innerHTML=html;
}
var wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
function jump(id){var el=document.getElementById(id);if(!el)return;
  var y=id==="home"?0:el.getBoundingClientRect().top+scrollY-8;scrollTo(0,y);
  try{history.replaceState(history.state,"","#"+id)}catch(e){try{location.hash=id}catch(e2){}}
}
async function navTo(id){
  if(busy||!document.getElementById(id))return;
  closeMenu();
  if(reduce){jump(id);return}
  busy=true;pt.classList.add("busy");ptl.textContent=TITLES[id]||id;
  pt.classList.add("on");await wait(120);ptl.classList.add("on");
  await wait(650);jump(id);await wait(180);
  ptl.classList.remove("on");pt.classList.remove("on");
  await wait(780);pt.classList.remove("busy");busy=false;
}
on(document,"click",function(e){
  var a=e.target.closest("[data-nav]");if(!a)return;e.preventDefault();navTo(a.dataset.nav);
});

/* active link */
var links=$$(".links a");
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){if(a.dataset.nav===en.target.id)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")})}})},{rootMargin:"-45% 0px -50% 0px"});
  $$("main section").forEach(function(s){io.observe(s)});
  cleanups.push(function(){io.disconnect()});
}

/* ---------------- portrait travels from the name into the black circle on scroll ---------------- */
var portrait=$("#portrait"),orb=$("#orb"),M=null;
/* Mobile (stacked layout): no circle; on scroll the portrait turns to dust and fades away instead of travelling. */
var mobileMQ=window.matchMedia("(max-width:980px)");
function mobP(){return clamp(scrollY/Math.max(240,innerHeight*.6),0,1)}
var ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
function docRect(el){var r=el.getBoundingClientRect();return{x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height}}
function measure(){
  portrait.style.transform="none";portrait.style.clipPath="none";
  var a=docRect(portrait),o=docRect(orb);
  var Wf=o.w,Hf=o.w*a.h/a.w;
  M={x0:a.x,y0:a.y,W0:a.w,H0:a.h,xf:o.x+o.w/2-Wf/2,yf:o.y+o.h-Hf,sf:Wf/a.w};
  M.D=Math.max(200,M.yf-M.y0);window.__M=M;if(SD){SD.st=-1;if(SD.P)layoutParticles()}
  applyPortrait();
}
function applyPortrait(po){
  if(!M||(SD.on&&po===undefined))return;
  var p=mobileMQ.matches?0:po!==undefined?po:clamp(scrollY/M.D,0,1),e=ease(p);
  var tx=(M.xf-M.x0)*e,ty=(M.yf-M.y0)*p,s=1+(M.sf-1)*e;
  if(mobileMQ.matches&&!SD.on)portrait.style.opacity=(1-mobP()).toFixed(3);
  portrait.style.transform="translate("+tx.toFixed(1)+"px,"+ty.toFixed(1)+"px) scale("+s.toFixed(4)+")";
  var q=ease(clamp((p-.5)/.5,0,1)),R0=Math.hypot(M.W0,M.H0)/2+6,R=R0+(M.W0/2-R0)*q,cy=M.H0/2+((M.H0-M.W0/2)-M.H0/2)*q;
  portrait.style.clipPath=q>0?"circle("+R.toFixed(1)+"px at "+(M.W0/2).toFixed(1)+"px "+cy.toFixed(1)+"px)":"none";
  portrait.style.setProperty("--f",(18*(1-q)).toFixed(1)+"%");
}
var tick=false;
on(window,"scroll",function(){
  if(tick)return;tick=true;
  requestAnimationFrame(function(){tick=false;if(!alive)return;applyPortrait();applyProjects();if(scrollY<240)links.forEach(function(a){a.removeAttribute("aria-current")})});
},{passive:true});


/* ---------------- stardust portrait ----------------
   The photo is sampled into tens of thousands of coloured grains.
   1) On first load the grains swirl in from a cloud and gather into the portrait.
   2) They drift, shimmer and shy away from the cursor.
   3) On scroll the portrait turns to dust, flows down the page and rebuilds inside the black circle. */
var SD=window.__SD={on:false,started:false,start:0,mx:-1e4,my:-1e4,P:null,clear:true,dtAvg:16,active:0};
var SINT=new Float32Array(1024);for(var si=0;si<1024;si++)SINT[si]=Math.sin(si/1024*6.2831853);
var INTRO_TOTAL=3200;
function stardustPrep(){
  if(reduce||!document.createElement("canvas").getContext)return Promise.resolve(false);
  return new Promise(function(resolve){
    var im=new Image();
    im.onerror=function(){resolve(false)};
    im.onload=function(){if(!alive){resolve(false);return}try{buildParticles(im);sdResize();portrait.style.opacity="0";SD.on=true;requestAnimationFrame(sdFrame);resolve(true)}catch(e){SD.on=false;resolve(false)}};
    im.src=PHOTO;
  });
}
function buildParticles(im){
  var cw=im.naturalWidth,ch=im.naturalHeight,c=document.createElement("canvas");c.width=cw;c.height=ch;
  var g=c.getContext("2d");g.drawImage(im,0,0);var d=g.getImageData(0,0,cw,ch).data;
  var opaque=0,i,x,y;for(i=3;i<d.length;i+=4)if(d[i]>140)opaque++;
  var target=innerWidth>900?(((navigator.hardwareConcurrency||8)<=4)?80000:125000):40000;
  var prob=Math.min(1,target/opaque),cap=Math.ceil(opaque*prob*1.1)+64;
  var P={n:0},F=["U","V","Ax","Ay","Bx","By","Sx","Sy","dl","dI","rB","rC","rD","sp","ph","fo","bf","ox","oy","vx","vy"];
  F.forEach(function(k){P[k]=new Float32Array(cap)});
  P.R=new Uint8Array(cap);P.G=new Uint8Array(cap);P.B=new Uint8Array(cap);P.spk=new Uint8Array(cap);
  var n=0;
  for(y=0;y<ch;y++)for(x=0;x<cw;x++){
    i=(y*cw+x)*4;if(d[i+3]<=140||Math.random()>prob||n>=cap)continue;
    P.U[n]=(x+Math.random())/cw;P.V[n]=(y+Math.random())/ch;
    P.R[n]=d[i];P.G[n]=d[i+1];P.B[n]=d[i+2];
    var ang=Math.random()*6.2832,rad=380+Math.random()*640;
    P.Sx[n]=Math.cos(ang)*rad;P.Sy[n]=Math.sin(ang)*rad*.7+240;
    P.dI[n]=Math.random();P.rB[n]=Math.random();P.rC[n]=Math.random();P.rD[n]=Math.random();
    P.sp[n]=.25+Math.random()*.9;P.ph[n]=Math.random()*6.28;P.spk[n]=Math.random()<.035?1:0;
    n++;
  }
  P.n=n;SD.P=P;SD.active=n;layoutParticles();
}
function layoutParticles(){
  var P=SD.P;if(!P||!M)return;
  var Wf=M.W0*M.sf,Hf=M.H0*M.sf,cx=M.xf+Wf/2,cy=M.yf+Hf-Wf/2,R=Wf/2;
  for(var i=0;i<P.n;i++){
    var u=P.U[i],v=P.V[i];
    P.Ax[i]=M.x0+u*M.W0;P.Ay[i]=M.y0+v*M.H0;
    P.Bx[i]=M.xf+u*Wf;P.By[i]=M.yf+v*Hf;
    var rr=Math.hypot(P.Bx[i]-cx,P.By[i]-cy)/R;
    P.fo[i]=clamp(1-(rr-.94)/.1,0,1);
    P.bf[i]=clamp((v-.8)/.2,0,1);
    P.dl[i]=.4*(.55*(1-v)+.45*P.rB[i]);
  }
}
function sdResize(){
  if(!SD.P)return;
  var c=$("#dust");SD.canvas=c;SD.s=Math.min(window.devicePixelRatio||1,1.5);
  SD.w=Math.round(innerWidth*SD.s);SD.h=Math.round(innerHeight*SD.s);c.width=SD.w;c.height=SD.h;
  SD.ctx=c.getContext("2d");SD.img=SD.ctx.createImageData(SD.w,SD.h);SD.d32=new Uint32Array(SD.img.data.buffer);
}
on(window,"pointermove",function(e){SD.mx=e.clientX;SD.my=e.clientY});
["pointerleave","pointercancel","blur"].forEach(function(ev){on(window,ev,function(){SD.mx=-1e4;SD.my=-1e4})});
on(document,"pointerleave",function(){SD.mx=-1e4;SD.my=-1e4});
function sdFrame(now){
  if(!alive)return;
  requestAnimationFrame(sdFrame);
  if(!SD.on||!SD.started||!M||!SD.ctx)return;
  var t0=performance.now(),P=SD.P,w=SD.w,h=SD.h,s=SD.s,sy=scrollY,mob=mobileMQ.matches,p=mob?mobP():clamp(sy/M.D,0,1);
  var ti=now-SD.start;
  /* The solid photo shows at rest (top of page and inside the circle). Dust only appears while it moves. */
  var sol=(mob||p<.5)?clamp((ti-2300)/700,0,1)*(1-clamp(p/.06,0,1)):clamp((p-.88)/.12,0,1);
  var st=(mob||p<.5)?0:1;if(st!==SD.st){SD.st=st;applyPortrait(st)}
  if(Math.abs(sol-(SD.lastSol||0))>.002||sol===0||sol===1){SD.lastSol=sol;portrait.style.opacity=sol.toFixed(3)}
  var pa=1-sol,orbBottom=M.yf+M.H0*M.sf;
  if(pa<.02||(mob&&p>=1)||(!mob&&p>=1&&(orbBottom-sy<-200||M.yf-sy>innerHeight+200))){if(!SD.clear){SD.ctx.clearRect(0,0,w,h);SD.clear=true}return}
  SD.clear=false;
  var T=now/1000,d32=SD.d32;d32.fill(0);
  var ez=clamp(p*1.2,0,1);ez=ez<.5?4*ez*ez*ez:1-Math.pow(-2*ez+2,3)/2;
  var dsz=Math.max(1,Math.round((2-.5*ez)*s)),den=.6,mx=SD.mx,my=SD.my,RAD=95,R2=RAD*RAD,n=SD.active;
  var minX=w,minY=h,maxX=0,maxY=0,intro=ti<INTRO_TOTAL;
  for(var i=0;i<n;i++){
    var tp=(p-P.dl[i])/den,e=0;
    if(tp>0){if(tp>1)tp=1;e=tp<.5?4*tp*tp*tp:1-4*(1-tp)*(1-tp)*(1-tp)}
    var x=P.Ax[i],y=P.Ay[i],ia=1,sw=0;
    if(intro){
      var it=(ti-P.dI[i]*1300)/1600;
      if(it<=0)continue;
      if(it<1){
        var ie=1-(1-it)*(1-it)*(1-it),w1=1-ie,wq=w1*w1,th=w1*2.3*(P.rD[i]>.5?1:-1);
        var k0=((th*162.97)|0),co=SINT[(k0+256)&1023],si2=SINT[k0&1023];
        x+=(P.Sx[i]*co-P.Sy[i]*si2)*wq;y+=(P.Sx[i]*si2+P.Sy[i]*co)*wq;
        ia=it*2.5>1?1:it*2.5;sw=Math.max(sw,SINT[((w1*512)|0)&1023]);
      }
    }
    if(e>0&&mob){
      /* mobile: grains scatter sideways and float up as they fade */
      x+=(P.rC[i]-.5)*420*e+P.Sx[i]*.25*e;y+=(P.rD[i]-.5)*160*e-(120+220*P.rB[i])*e;
      sw=Math.max(sw,SINT[((e*512)|0)&1023]);
    }else if(e>0){
      var dx=P.Bx[i]-P.Ax[i],dy=P.By[i]-P.Ay[i];
      var sv=SINT[((e*512)|0)&1023],k1=(P.rB[i]-.5)*.55*sv;
      x+=dx*e+(P.rC[i]-.5)*240*sv-dy*k1;y+=dy*e+(P.rD[i]-.5)*240*sv+dx*k1;
      if(sv>sw)sw=sv;
    }
    var k=((T*P.sp[i]+P.ph[i])*162.97)|0;
    x+=SINT[k&1023]*1.1;y+=SINT[(k+256)&1023]*1.1-sy;
    var ox=P.ox[i],oy=P.oy[i],vxx=P.vx[i],vyy=P.vy[i],ddx=x+ox-mx,ddy=y+oy-my,d2=ddx*ddx+ddy*ddy;
    if(d2<R2){var dd=Math.sqrt(d2)+.001,f=1-dd/RAD;f=f*f*2.4;vxx+=ddx/dd*f;vyy+=ddy/dd*f}
    vxx=(vxx-ox*.05)*.87;vyy=(vyy-oy*.05)*.87;ox+=vxx;oy+=vyy;P.ox[i]=ox;P.oy[i]=oy;P.vx[i]=vxx;P.vy[i]=vyy;
    var a=mob?pa*ia*(1-P.bf[i]*(1-e))*(1-e):pa*ia*(1-P.bf[i]*(1-e))*(1-(1-P.fo[i])*e);
    if(a<.03)continue;
    var tw=.84+.16*SINT[(k*3+128)&1023],r=P.R[i]*tw,g=P.G[i]*tw,b=P.B[i]*tw;
    if(P.spk[i]){var sp2=SINT[(k+512)&1023];if(sp2>.85){var m=(sp2-.85)/.15;r+=(255-r)*m;g+=(240-g)*m;b+=(255-b)*m}}
    if(sw>0){var vio=sw*.6;r+=(155-r)*vio;g+=(116-g)*vio;b+=(255-b)*vio}
    var X=((x+ox)*s)|0,Y=((y+oy)*s)|0;
    if(X<0||Y<0||X>=w-dsz||Y>=h-dsz)continue;
    var col=(((a*255)|0)<<24)|((b>255?255:b|0)<<16)|((g>255?255:g|0)<<8)|(r>255?255:r|0);
    if(dsz===1)d32[Y*w+X]=col;
    else for(var yy=0;yy<dsz;yy++){var row=(Y+yy)*w+X;for(var xx=0;xx<dsz;xx++)d32[row+xx]=col}
    if(X<minX)minX=X;if(Y<minY)minY=Y;if(X>maxX)maxX=X;if(Y>maxY)maxY=Y;
  }
  SD.ctx.clearRect(0,0,w,h);
  if(maxX>=minX)SD.ctx.putImageData(SD.img,0,0,minX,minY,maxX-minX+dsz,maxY-minY+dsz);
  var dt=performance.now()-t0;SD.dtAvg=SD.dtAvg*.95+dt*.05;SD.dt=SD.dtAvg;
  if(SD.dtAvg>14&&SD.active>SD.P.n*.4){SD.active=Math.floor(SD.active*.85);SD.dtAvg=8}
}
var readyDone=false;
function onReady(){
  if(readyDone||!alive)return;readyDone=true;
  document.documentElement.classList.remove("loading");
  var ld=$("#loader");if(ld){ld.classList.add("done");later(function(){ld.style.display="none"},800)}
  SD.start=performance.now()+250;SD.started=true;
  var h=location.hash.slice(1);if(h&&document.getElementById(h)&&h!=="home")jump(h);
}

/* mobile menu */
var burger=$("#burger"),menu=$("#links");
function closeMenu(){menu.classList.remove("open");burger.setAttribute("aria-expanded","false")}
on(burger,"click",function(){var o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o?"true":"false")});
on(document,"keydown",function(e){if(e.key==="Escape")closeMenu()});

/* ---------------- forms + copy ---------------- */
function flash(el,msg){el.textContent=msg}
$$("[data-copy]").forEach(function(b){on(b,"click",function(){
  var v=b.dataset.copy,old=b.textContent;
  var done=function(){b.textContent="Copied";setTimeout(function(){b.textContent=old},1600)};
  try{navigator.clipboard.writeText(v).then(done,function(){b.textContent="Select it";setTimeout(function(){b.textContent=old},1600)})}catch(e){b.textContent="Select it";setTimeout(function(){b.textContent=old},1600)}
})});
on($("#form"),"submit",function(e){
  e.preventDefault();var n=$("#fName").value.trim(),m=$("#fEmail").value.trim(),t=$("#fMsg").value.trim(),st=$("#status");
  if(!n||!m||!t){flash(st,"Fill in your name, email and project details.");return}
  if(!/^\S+@\S+\.\S+$/.test(m)){flash(st,"Check your email address.");return}
  var body="Hi Lahiru,\n\n"+t+"\n\nFrom: "+n+" ("+m+")";
  var url="mailto:udlsandaruwan@gmail.com?subject="+encodeURIComponent("Project enquiry from "+n)+"&body="+encodeURIComponent(body);
  try{navigator.clipboard.writeText("To: udlsandaruwan@gmail.com\n\n"+body)}catch(err){}
  flash(st,"Opening your email app. If it does not open, your message is copied: paste it into an email to udlsandaruwan@gmail.com.");
  try{location.href=url}catch(err2){}
});
on($("#gform"),"submit",function(e){
  e.preventDefault();var v=$("#gEmail").value.trim();if(v)$("#fEmail").value=v;navTo("contact");
});

/* glass sheen follows the pointer */
var glass=$("#glass");
on(glass,"pointermove",function(e){var r=glass.getBoundingClientRect();glass.style.setProperty("--mx",(e.clientX-r.left)+"px");glass.style.setProperty("--my",(e.clientY-r.top)+"px")});
/* same sheen on the liquid glass skill cards */
$$(".skill").forEach(function(card){on(card,"pointermove",function(e){var r=card.getBoundingClientRect();card.style.setProperty("--mx",(e.clientX-r.left)+"px");card.style.setProperty("--my",(e.clientY-r.top)+"px")})});

/* ---------------- boot ---------------- */
var booted=false;
function boot(){
  if(booted||!alive)return;booted=true;
  initProjects();buildPT();buildButtons();measure();
  var onLoad=function(){measure();measureP()};
  if(document.readyState==="complete")later(onLoad,0);else on(window,"load",onLoad);
  var rt;on(window,"resize",function(){clearTimeout(rt);rt=later(function(){if(!busy)buildPT();buildButtons();measure();measureP();sdResize()},200)});
  Promise.all([stardustPrep(),new Promise(function(r){setTimeout(r,1300)})]).then(onReady,onReady);
}
var fontsReady=(document.fonts&&document.fonts.load)?Promise.all([document.fonts.load("700 58px Rubik"),document.fonts.load("500 20px 'JetBrains Mono'")]).catch(function(){}):Promise.resolve();
fontsReady.then(boot);
later(function(){if(!SC.length)boot()},2500);
later(onReady,8000);

return function cleanup(){
  alive=false;
  cleanups.forEach(function(fn){try{fn()}catch(e){}});
  cleanups=[];
};
}
