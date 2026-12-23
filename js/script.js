/* ---------------------------------------------------------------
   GOOGLE PAY QR CODE: the picture shown in the gifts section.
   --------------------------------------------------------------- */
const LINKS = {
  qrImage: "images/gpay-qr.jpg"    // Google Pay QR code picture
};

{
const b=document.body,$=id=>document.getElementById(id);
if('scrollRestoration' in history)history.scrollRestoration='manual';
scrollTo(0,0);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(matchMedia('(hover: none)').matches)$('tap').textContent='Tap to open';
const later=[...document.querySelectorAll('[data-inert]')];
later.forEach(e=>e.inert=true);

/* Google Pay QR code picture */
if(LINKS.qrImage){const img=new Image();img.src=LINKS.qrImage;img.alt='';$('qr').replaceChildren(img)}

/* karakusa: Japanese scrolling vines for the frame corners */
const F=n=>+n.toFixed(1);
const curl=(x,y,h,L,k0,k1,dir,n=56)=>{const p=[[x,y]],ds=L/n;for(let i=0;i<n;i++){const s=(i+.5)/n,k=k0+(k1-k0)*s*s;h+=dir*k*ds;x+=Math.cos(h)*ds;y+=Math.sin(h)*ds;p.push([x,y])}return p};
const pth=p=>'M'+p.map(q=>F(q[0])+' '+F(q[1])).join('L');
const leaf=(x,y,a,l,w,cl='lf')=>{const c=Math.cos(a),s=Math.sin(a),P=(u,v)=>F(x+u*c-v*s)+' '+F(y+u*s+v*c);return`<path d="M${P(0,0)}C${P(l*.25,-w*1.1)} ${P(l*.7,-w)} ${P(l,-w*.15)}C${P(l*.7,w*.35)} ${P(l*.3,w*.6)} ${P(0,0)}Z" class="${cl}"/>`};
const swap=s=>s.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g,(m,a,c)=>c+' '+a);
const arm=len=>{
  if(len<80)return'';
  const out=[],lam=96,u0=58,amp=7,base=17,end=Math.max(u0+6,len-46);
  const ph=u=>(u-u0)/lam*2*Math.PI,v=u=>base+amp*Math.sin(ph(u)),dv=u=>amp*2*Math.PI/lam*Math.cos(ph(u));
  const stem=[];for(let u=u0;u<=end;u+=2)stem.push([u,v(u)]);
  const e=stem[stem.length-1];
  out.push(`<path d="${pth(stem.concat(curl(e[0],e[1],Math.atan(dv(end)),58,.02,.32,1).slice(1)))}" class="st"/>`);
  for(let u=u0+lam/4;u<end-24;u+=lam/2){
    const sc=1-.45*(u-u0)/(end-u0),p=[u,v(u)];
    if(Math.sin(ph(u))>0){
      out.push(`<path d="${pth(curl(p[0],p[1],.9,96*sc,.012/sc,.24/sc,-1))}" class="td"/>`);
      out.push(leaf(p[0]+2,p[1]+1,.15,22*sc,5*sc));
      out.push(leaf(p[0]-1,p[1]+1,2.6,17*sc,4.4*sc));
    }else{
      out.push(`<path d="${pth(curl(p[0],p[1],-.2,34*sc,.03/sc,.4/sc,1))}" class="td"/>`);
      out.push(leaf(p[0],p[1],1.1,16*sc,4*sc));
    }
  }
  return out.join('');
};
const blossom=(x,y,r)=>{let s='';for(let i=0;i<5;i++){const a=i*2*Math.PI/5-Math.PI/2+Math.PI/4,c=Math.cos(a),n=Math.sin(a),P=(u,w)=>F(x+u*c-w*n)+' '+F(y+u*n+w*c);
  s+=`<path d="M${P(r*.18,0)}C${P(r*.45,-r*.55)} ${P(r*1.05,-r*.55)} ${P(r,-r*.12)}L${P(r*.86,0)}L${P(r,r*.12)}C${P(r*1.05,r*.55)} ${P(r*.45,r*.55)} ${P(r*.18,0)}Z" class="pt"/>`}
  return s+`<circle cx="${x}" cy="${y}" r="${F(r*.2)}" class="ctr"/>`};
const corner=(top,side)=>{
  const d=Math.PI/4;
  const pair=`<path d="${pth(curl(30,30,d,96,.01,.22,-1))}" class="st"/><path d="${pth(curl(30,30,d,96,.01,.22,1))}" class="st"/>`+leaf(30,30,d,26,6.5)+leaf(26,26,d+2.3,14,3.6)+leaf(26,26,d-2.3,14,3.6);
  const link=`<path d="M38 16Q50 15 58 17" class="st"/><path d="M16 38Q15 50 17 58" class="st"/>`;
  return arm(top)+swap(arm(side))+link+pair+blossom(17,17,15);
};
const wide=corner(330,330),narrow=corner(100,330),tiny=corner(0,330);
document.querySelectorAll('.cw').forEach(s=>s.innerHTML=wide);
document.querySelectorAll('.cn').forEach(s=>s.innerHTML=narrow);
document.querySelectorAll('.cx').forEach(s=>s.innerHTML=tiny);
const L=curl(0,0,Math.PI+.25,74,.012,.3,1),R=curl(0,0,-.25,74,.012,.3,-1);
const motif=`<path d="${pth(L)}" class="st"/><path d="${pth(R)}" class="st"/>`+leaf(0,0,-Math.PI/2,20,5.5)+leaf(0,0,-Math.PI/2-1.1,13,3.4)+leaf(0,0,-Math.PI/2+1.1,13,3.4)+`<circle cx="0" cy="6" r="2.2" class="lf"/>`;
$('cue').innerHTML=motif;

/* gold frame around the opening screen: corners, edges and centre ornaments are cut from
   the frame picture at their natural shape, and fine gold stems join them on longer sides */
const GF={W:854,H:1280,B:200,tL:[381,70,4],tR:[464,70,4],bL:[383,1213.5,5],bR:[462,1213,4],lT:[469,36.5,4.5],lB:[832,36.5,4.5],rT:[469,809,4.5],rB:[833,808,4.5]};
const gf=$('gframe');
const px=n=>n.toFixed(2)+'px';
const piece=(x0,y0,x1,y1,X,Y,s)=>`<i style="left:${px(X)};top:${px(Y)};width:${px((x1-x0)*s)};height:${px((y1-y0)*s)};background-size:${px(GF.W*s)} ${px(GF.H*s)};background-position:${px(-x0*s)} ${px(-y0*s)}"></i>`;
const stem=(X,Y,w,h)=>w>.5&&h>.5?`<b style="left:${px(X)};top:${px(Y)};width:${px(w)};height:${px(h)}"></b>`:'';
const frame=()=>{
  const g=GF,vw=gf.clientWidth,vh=gf.clientHeight;if(!vw||!vh)return;
  const s=Math.min(vw/g.W,vh/g.H),cx=vw/2,cy=vh/2,gx=vw/2-g.W/2*s,gy=vh/2-g.H/2*s,t=n=>Math.max(1.2,n*s);
  let h='';
  h+=piece(0,0,g.tL[0],g.lT[0],0,0,s);
  h+=piece(g.tR[0],0,g.W,g.rT[0],vw-(g.W-g.tR[0])*s,0,s);
  h+=piece(0,g.lB[0],g.bL[0],g.H,0,vh-(g.H-g.lB[0])*s,s);
  h+=piece(g.bR[0],g.rB[0],g.W,g.H,vw-(g.W-g.bR[0])*s,vh-(g.H-g.rB[0])*s,s);
  h+=piece(g.tL[0],0,g.tR[0],g.B,cx+(g.tL[0]-g.W/2)*s,0,s);
  h+=piece(g.bL[0],g.H-g.B,g.bR[0],g.H,cx+(g.bL[0]-g.W/2)*s,vh-g.B*s,s);
  h+=piece(0,g.lT[0],g.B,g.lB[0],0,cy+(g.lT[0]-g.H/2)*s,s);
  h+=piece(g.W-g.B,g.rT[0],g.W,g.rB[0],vw-g.B*s,cy+(g.rT[0]-g.H/2)*s,s);
  h+=stem(g.tL[0]*s,g.tL[1]*s-t(g.tL[2])/2,gx,t(g.tL[2]));
  h+=stem(cx+(g.tR[0]-g.W/2)*s,g.tR[1]*s-t(g.tR[2])/2,gx,t(g.tR[2]));
  h+=stem(g.bL[0]*s,vh-(g.H-g.bL[1])*s-t(g.bL[2])/2,gx,t(g.bL[2]));
  h+=stem(cx+(g.bR[0]-g.W/2)*s,vh-(g.H-g.bR[1])*s-t(g.bR[2])/2,gx,t(g.bR[2]));
  h+=stem(g.lT[1]*s-t(g.lT[2])/2,g.lT[0]*s,t(g.lT[2]),gy);
  h+=stem(g.lB[1]*s-t(g.lB[2])/2,cy+(g.lB[0]-g.H/2)*s,t(g.lB[2]),gy);
  h+=stem(vw-(g.W-g.rT[1])*s-t(g.rT[2])/2,g.rT[0]*s,t(g.rT[2]),gy);
  h+=stem(vw-(g.W-g.rB[1])*s-t(g.rB[2])/2,cy+(g.rB[0]-g.H/2)*s,t(g.rB[2]),gy);
  gf.innerHTML=h;
};
const gfo=new ResizeObserver(frame);gfo.observe(gf);frame();

/* countdown to the wedding ceremony (2:00 pm, 8 February 2027, India time) */
const wed=new Date('2027-02-08T14:00:00+05:30').getTime(),dayEnd=new Date('2027-02-09T00:00:00+05:30').getTime();
const unit=(id,n,word,two)=>{$(id).textContent=two?String(n).padStart(2,'0'):n;$(id+'l').textContent=n===1?word:word+'s'};
let timer=0;
const tick=()=>{
  const now=Date.now(),left=Math.floor((wed-now)/1000);
  if(left<=0){$('cd').hidden=true;const t=$('cd-done');t.hidden=false;t.textContent=now<dayEnd?'Today is the day':'Just married';clearInterval(timer);return}
  unit('cd-d',Math.floor(left/86400),'day');unit('cd-h',Math.floor(left%86400/3600),'hour',1);
  unit('cd-m',Math.floor(left%3600/60),'minute',1);unit('cd-s',left%60,'second',1);
};
tick();timer=setInterval(tick,1000);

/* wax seal outline: a slightly uneven circle with two small drips */
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const pts=[];
for(let i=0;i<30;i++){const a=i/30*Math.PI*2;let r=44+rnd()*3.2;if(i===7||i===19)r+=3.5;pts.push([50+Math.cos(a)*r,50+Math.sin(a)*r])}
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],f=n=>n.toFixed(2);
let d='M'+mid(pts[pts.length-1],pts[0]).map(f).join(' ');
pts.forEach((p,i)=>{const m=mid(p,pts[(i+1)%pts.length]);d+=`Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`});
$('blob').setAttribute('d',d+'Z');

/* opening sequence: seal, flap, card, then the welcome screen fades into the landing page */
let opened=false;
const open=()=>{
  if(opened)return;opened=true;
  const end=reduce?500:3900;
  const steps=reduce?[[0,'s-open s-flapped s-rise s-fade'],[400,'s-done']]:[[0,'s-open'],[780,'s-flapped'],[1300,'s-rise'],[2600,'s-fade'],[end,'s-done']];
  steps.forEach(([t,c])=>setTimeout(()=>b.classList.add(...c.split(' ')),t));
  setTimeout(()=>{later.forEach(e=>e.inert=false);b.classList.remove('locked');$('home-title').focus({preventScroll:true})},end);
};
$('opener').addEventListener('click',open);
$('tap').addEventListener('click',open);
}
