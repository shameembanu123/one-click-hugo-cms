// Original cartoon Bengal tiger, drawn in code. Faces right, feet on y=0.
const INK='#2a1712', LW=6;
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=t=>{t=clamp(t);return t*t*(3-2*t)}, back=t=>{t=clamp(t);const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function spline(pts,closed=true){const p=new Path2D(),n=pts.length,g=i=>pts[closed?(i+n)%n:clamp(i,0,n-1)];p.moveTo(...pts[0]);
 for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=.17;p.bezierCurveTo(b[0]+(c[0]-a[0])*k,b[1]+(c[1]-a[1])*k,c[0]-(d[0]-b[0])*k,c[1]-(d[1]-b[1])*k,c[0],c[1])}
 if(closed)p.closePath();return p}
function capsule(x1,y1,r1,x2,y2,r2){const p=new Path2D(),a=Math.atan2(y2-y1,x2-x1),d=Math.hypot(x2-x1,y2-y1)||1,b=Math.acos(clamp((r1-r2)/d,-1,1));
 p.arc(x1,y1,r1,a+b,a-b+Math.PI*2);p.arc(x2,y2,r2,a-b,a+b);p.closePath();return p}
function ik(hx,hy,fx,fy,a,b,dir){let dx=fx-hx,dy=fy-hy,d=Math.min(Math.hypot(dx,dy),(a+b)*.998);const t=Math.atan2(dy,dx),c=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1));
 const k=t+dir*c;return[hx+Math.cos(k)*a,hy+Math.sin(k)*a,hx+Math.cos(t)*d,hy+Math.sin(t)*d]}
// a tapered stripe along a quadratic curve
let SPOT=false;
function stripe(x0,y0,cx,cy,x1,y1,w){if(SPOT){const p=new Path2D(),L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(L/20));for(let i=0;i<n;i++){const t=(i+.5)/n,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1+(i%2?6:-6),y=u*u*y0+2*u*t*cy+t*t*y1,r=3.2+w*.22;p.moveTo(x+r,y);p.ellipse(x,y,r,r*.8,0,0,7)}return p}const p=new Path2D(),N=10,L=[],R=[];for(let i=0;i<=N;i++){const t=i/N,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1,
 dx=2*u*(cx-x0)+2*t*(x1-cx),dy=2*u*(cy-y0)+2*t*(y1-cy),m=Math.hypot(dx,dy)||1,h=w*Math.pow(Math.sin(Math.PI*clamp(.12+t*.88)),.75)*.5;L.push([x-dy/m*h,y+dx/m*h]);R.unshift([x+dy/m*h,y-dx/m*h])}
 [...L,...R].forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();return p}
const TIGER={coat:'#e8862e',far:'#b9621f',belly:'#fbe9cf',dark:INK,rim:null};
function gaitFoot(ph,stride,lift,duty){ph=((ph%1)+1)%1;if(ph<duty){const t=ph/duty;return[lerp(stride,-stride,t),0,0]}const t=(ph-duty)/(1-duty),e=ease(t);return[lerp(-stride,stride,e),-Math.sin(Math.PI*t)*lift,Math.sin(Math.PI*t)]}

function tiger(c,o){ // o:{x,y,s,flip,phase,gait,mouth,blink,head,pal,cub,look,t,ears}
 const P={...TIGER,...(o.pal||{})},s=o.s||1,cub=!!o.cub,g=o.gait||'stand',ph=o.phase||0,t=o.t||0;
 c.save();c.translate(o.x,o.y);c.scale((o.flip?-1:1)*s,s);c.lineJoin='round';c.lineCap='round';
 const sh=c.createRadialGradient(0,4,10,0,4,230);sh.addColorStop(0,'rgba(20,8,10,.42)');sh.addColorStop(1,'rgba(20,8,10,0)');
 c.save();c.scale(1,.11);c.fillStyle=sh;c.beginPath();c.arc(10,30,235,0,7);c.fill();c.restore();
 let H=cub?150:196,bob=0,pitch=0;const br=Math.sin(t*2.2)*1.5;
 const walk=g==='walk',run=g==='run',lie=g==='lie';
 if(walk)bob=Math.sin(ph*4*Math.PI)*3.5;if(run){bob=-Math.abs(Math.sin(ph*Math.PI*2))*26;pitch=Math.sin(ph*Math.PI*2+.6)*.085}
 if(lie)H=78;if(g==='crouch')H-=38;
 c.translate(0,bob*(run?1:.6));const up=cub?72:96,lo=cub?72:92;
 // hips/shoulders
 const sx=cub?78:112,hx=cub?-84:-128,Y=-H+34;
 const L=[];const add=(near,front,off)=>{const bx=front?sx:hx;let fx=0,fy=0,k=0;
  if(walk){[fx,fy,k]=gaitFoot(ph+off,cub?40:56,cub?20:26,.62)}
  else if(run){[fx,fy,k]=gaitFoot(ph+off,cub?84:122,58,.42)}
  else if(!lie){fx=front?(near?-6:16):(near?8:-20)}
  L.push({near,front,bx,by:Y,fx:bx+fx+(front?6:-4),fy:fy-(bob*(run?1:.6))-10,k})};
 if(run){add(false,true,.10);add(false,false,.55);add(true,false,.47);add(true,true,0)}else{add(false,true,.5);add(false,false,.25);add(true,false,.75);add(true,true,0)}
 const w1f=cub?25:31,w1h=cub?31:43,w2=cub?16:19,w3=cub?15:17;
 const limb=l=>{if(lie)return null;const col=l.near?P.coat:P.far;let kx,ky,ex,ey;
  if(l.front){[kx,ky,ex,ey]=ik(l.bx,l.by,l.fx-4,l.fy-4,up,lo,1);const wx=ex,wy=ey;return{col,segs:[[l.bx,l.by,w1f,kx,ky,w2+3],[kx,ky,w2+3,wx,wy,w3]],paw:[wx,wy,l.k*.6],near:l.near}}
  const hk=[l.fx-22-l.k*14,l.fy-(cub?34:44)-l.k*8];[kx,ky,ex,ey]=ik(l.bx,l.by,hk[0],hk[1],up*.86,lo*.72,-1);
  return{col,segs:[[l.bx,l.by,w1h,kx,ky,w2+9],[kx,ky,w2+9,ex,ey,w2-3],[ex,ey,w2-3,l.fx-2,l.fy-4,w3-1]],paw:[l.fx-2,l.fy-4,l.k*.7],near:l.near}};
 const pawPath=q=>{const p=new Path2D(),[x,y,r]=q,w=cub?25:29,h=cub?13:15;const m=new DOMMatrix().translate(x,y).rotate(r*38);const b=new Path2D();b.moveTo(-w*.55,-h*.9);b.bezierCurveTo(w*.3,-h*1.5,w*1.25,-h*.7,w*1.2,h*.55);b.bezierCurveTo(w*1.1,h*1.05,-w*.5,h*1.05,-w*.62,h*.6);b.closePath();p.addPath(b,m);return p};
 const outline=(p,w=LW)=>{c.strokeStyle=P.dark;c.lineWidth=w*2;c.stroke(p)};
 const limbStripes=(q)=>{c.fillStyle=P.dark;q.segs.forEach((g,i)=>{const[x1,y1,r1,x2,y2,r2]=g,d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d,n=i==0?3:3;for(let k=0;k<n;k++){const u=(i==0?.42:.2)+k*.26,r=lerp(r1,r2,u),x=x1+(x2-x1)*u,y=y1+(y2-y1)*u,side=(k+i)%2?1:-1;
   c.fill(stripe(x-uy*r*side*1.05,y+ux*r*side*1.05,x+ux*5,y+uy*5,x+uy*r*side*.25,y-ux*r*side*.25,cub?6:8))}})};
 const drawLimb=q=>{if(!q)return;const ps=q.segs.map(g=>capsule(...g)),pw=pawPath(q.paw);ps.forEach(p=>outline(p));outline(pw);c.fillStyle=q.col;ps.forEach(p=>c.fill(p));
   c.save();const cl=new Path2D();ps.forEach(p=>cl.addPath(p));c.clip(cl);limbStripes(q);c.restore();c.fillStyle=q.near?P.belly:P.far;c.fill(pw);if(q.near){c.strokeStyle=P.dark;c.lineWidth=3;const[x,y,r]=q.paw,w=cub?25:29;c.save();c.translate(x,y);c.rotate(r*38*Math.PI/180);for(const k of[.45,.8]){c.beginPath();c.moveTo(w*k,2);c.lineTo(w*k+2,10);c.stroke()}c.restore()}};
 const legs=L.map(limb);
 // tail
 const tb=cub?[-112,-H+10]:[-176,-H+2],sw=Math.sin(t*2.4+ph*6.28)*(run?10:18),T=run?[[tb[0],tb[1]],[tb[0]-60,tb[1]-26+sw*.4],[tb[0]-120,tb[1]-20+sw],[tb[0]-172,tb[1]-48+sw*1.3]]:
  lie?[[tb[0]+8,tb[1]+38],[tb[0]-50,-16],[tb[0]-116,-14],[tb[0]-158,-34+sw*.5]]:[[tb[0],tb[1]],[tb[0]-40,tb[1]+44],[tb[0]-50+sw*.5,tb[1]+108],[tb[0]-88+sw,tb[1]+122]];
 const k=cub?.66:1;T.forEach((q,i)=>{if(i){q[0]=T[0][0]+(q[0]-T[0][0])*k;q[1]=T[0][1]+(q[1]-T[0][1])*k}});const tp=spline(T,false),tw=cub?13:17;
 legs.forEach((q,i)=>{if(!L[i].near)drawLimb(q)});
 c.lineCap='round';c.strokeStyle=P.dark;c.lineWidth=tw+LW*2;c.stroke(tp);c.strokeStyle=P.coat;c.lineWidth=tw;c.stroke(tp);c.save();c.lineCap='butt';c.strokeStyle=P.dark;c.lineWidth=tw;c.setLineDash(cub?[7,15]:[10,20]);c.lineDashOffset=-14;c.stroke(tp);c.restore();
 // body
 c.save();c.translate(0,-H+60);c.rotate(pitch);c.translate(0,H-60);
 const B=cub?[[104,-H-36],[40,-H-34],[-30,-H-32],[-88,-H-26],[-118,-H+8],[-112,-H+52],[-70,-H+66],[0,-H+76+br],[62,-H+74],[112,-H+48],[128,-H+2]]
  :[[150,-H-50],[96,-H-62],[36,-H-44],[-44,-H-40],[-118,-H-46],[-170,-H-20],[-184,-H+28],[-150,-H+66],[-84,-H+62],[0,-H+80+br],[80,-H+88+br],[146,-H+68],[186,-H+14],[186,-H-28]];
 const bp=spline(B),thigh=lie?spline([[hx-44,-H+34],[hx,-H+6],[hx+58,-H+22],[hx+72,-18],[hx+30,-6],[hx-44,-8]]):null;
 const near=legs.filter((q,i)=>L[i].near&&q);
 if(lie){const f=-16;for(const[dx,col]of[[26,P.far],[0,P.coat]]){const a=capsule(sx+10+dx,-34,24,sx+112+dx,f,15),pw=pawPath([sx+118+dx,f+2,0]);outline(a);outline(pw);c.fillStyle=col;c.fill(a);c.save();c.clip(a);c.fillStyle=P.dark;for(let i=0;i<4;i++)c.fill(stripe(sx+34+dx+i*19,f-26,sx+38+dx+i*19,f-10,sx+34+dx+i*19,f+2,8));c.restore();c.fillStyle=dx?P.far:P.belly;c.fill(pw)}}
 outline(bp);near.forEach(q=>{outline(capsule(...q.segs[0]),LW*.9)});
 c.fillStyle=P.coat;c.fill(bp);
 c.save();c.clip(bp);const bg=c.createLinearGradient(0,-H+26,0,-H+84);bg.addColorStop(0,'rgba(251,233,207,0)');bg.addColorStop(.35,P.belly);c.fillStyle=bg;c.beginPath();c.ellipse(cub?10:26,-H+88,cub?104:150,cub?36:42,0,0,7);c.fill();
 const sg=c.createLinearGradient(0,-H-60,0,-H+90);sg.addColorStop(0,'rgba(255,225,150,.28)');sg.addColorStop(.4,'rgba(255,200,120,0)');sg.addColorStop(1,'rgba(70,20,10,.22)');c.fillStyle=sg;c.fillRect(-260,-H-90,520,220);
 c.restore();
 c.restore();
 {c.save();c.translate(0,-H+60);c.rotate(pitch);c.translate(0,H-60);near.forEach(q=>{c.fillStyle=P.coat;c.fill(capsule(...q.segs[0]))});const cl=new Path2D();cl.addPath(bp);c.clip(cl);c.fillStyle=P.dark;const R=rng(o.seed||7),n=cub?9:13,x0=cub?-104:-166,x1=cub?92:140;for(let i=0;i<n;i++){const x=lerp(x0,x1,i/(n-1)),len=(cub?52:78)*(.72+R()*.45),lean=-10+R()*26,w=(cub?8:12)*(.8+R()*.5);
  c.fill(stripe(x,-H-66,x+lean,-H-20,x+lean*.4-6,-H-52+len,w));if(i%2)c.fill(stripe(x+lean+10,-H-6,x+lean+6,-H+14,x+lean-4,-H+30+R()*10,w*.72));
  if(i%3!=1)c.fill(stripe(x+6,-H+92,x+10,-H+70,x+16+R()*8,-H+46+R()*10,w*.7))}c.restore()}
 if(thigh){outline(thigh);c.fillStyle=P.coat;c.fill(thigh);c.save();c.clip(thigh);c.fillStyle=P.dark;for(let i=0;i<5;i++)c.fill(stripe(hx-44+i*24,-H+8,hx-34+i*24,-H+34,hx-46+i*24,-22,9));c.restore();const pw=pawPath([hx+66,-14,0]);outline(pw);c.fillStyle=P.belly;c.fill(pw)}
 near.forEach(q=>{ // leg over body, thigh blends into coat
   const ps=q.segs.map(g=>capsule(...g)),pw=pawPath(q.paw);ps.slice(1).forEach(p=>outline(p));outline(pw);c.fillStyle=P.coat;ps.slice(1).forEach(p=>c.fill(p));{const[a,b,r,d,e,f]=q.segs[0];c.fill(capsule(lerp(a,d,.45),lerp(b,e,.45),lerp(r,f,.45),d,e,f))}
   c.save();const cl=new Path2D();ps.forEach(p=>cl.addPath(p));c.clip(cl);limbStripes(q);c.restore();c.fillStyle=P.belly;c.fill(pw);c.strokeStyle=P.dark;c.lineWidth=3;const[x,y,r]=q.paw,w=cub?25:29;c.save();c.translate(x,y);c.rotate(r*38*Math.PI/180);for(const k of[.45,.8]){c.beginPath();c.moveTo(w*k,2);c.lineTo(w*k+2,10);c.stroke()}c.restore()});
 // head
 const hd=o.head||0,hxp=(cub?126:204)+(run?8:0),hyp=-H-(cub?62:60)+(lie?-26:0)+hd*-34+(walk?Math.sin(ph*4*Math.PI+1)*2.5:0)+pitch*-120;
 c.translate(hxp,hyp);c.rotate((o.tilt||0)+(run?.06:0));const hs=cub?1.06:1.06;c.scale(hs,hs);head(c,P,o,cub);
 c.restore()}

function head(c,P,o,cub){const m=clamp(o.mouth||0),out=p=>{c.strokeStyle=P.dark;c.lineWidth=LW*2/1.06;c.stroke(p)};const er=(o.ears||0)*-.5;
 const ear=(x,y,r,col,inn)=>{c.save();c.translate(x,y);c.rotate(er);const e=spline([[-r*.95,r*.7],[-r*.95,-r*.35],[-r*.2,-r*1.02],[r*.7,-r*.62],[r*.95,r*.6]]);out(e);c.fillStyle=col;c.fill(e);if(inn){c.fillStyle=P.dark;c.beginPath();c.ellipse(-r*.1,-r*.1,r*.62,r*.66,0,0,7);c.fill();c.fillStyle=P.belly;c.beginPath();c.ellipse(-r*.02,r*.05,r*.34,r*.42,0,0,7);c.fill()}c.restore()};
 const er1=cub?25:23;ear(20,-50,er1*.9,P.far,false);
 // neck ruff
 const ruff=spline([[-34,-46],[-60,-18],[-66,16],[-48,30],[-50,52],[-26,50],[-16,68],[4,52],[20,46],[10,0]]);out(ruff);c.fillStyle=P.coat;c.fill(ruff);
 // jaw
 c.save();c.translate(10,22);c.rotate(m*.5);const jaw=spline([[-6,0],[30,2],[56,0],[59,8],[48,17],[22,21],[-2,18]]);out(jaw);c.fillStyle=P.belly;c.fill(jaw);if(m>.15){c.fillStyle='#fff';for(const x of[56,44]){c.beginPath();c.moveTo(x-4,6);c.lineTo(x,-8*m-3);c.lineTo(x+4,6);c.fill()}}c.restore();
 if(m>.12){const mo=new Path2D();mo.moveTo(14,20);mo.lineTo(76,18);mo.lineTo(66,18+30*m);mo.lineTo(24,24+14*m);mo.closePath();c.fillStyle='#7d1f22';c.fill(mo);c.fillStyle='#d9666a';c.beginPath();c.ellipse(44,24+20*m,20,6*m+2,.3*m,0,7);c.fill();c.fillStyle='#fff';for(const[x,l]of[[70,15],[58,9]]){c.beginPath();c.moveTo(x-5,17);c.lineTo(x,17+l);c.lineTo(x+5,17);c.fill()}}
 const sk=spline([[-38,12],[-44,-18],[-26,-48],[4,-58],[30,-46],[50,-26],[74,-16],[86,-6],[86,8],[76,19],[48,24],[14,30],[-16,38]]);out(sk);c.fillStyle=P.coat;c.fill(sk);
 c.save();c.clip(sk);c.fillStyle=P.belly;c.beginPath();c.ellipse(66,16,34,17,-.12,0,7);c.fill();c.beginPath();c.ellipse(-2,32,34,20,-.3,0,7);c.fill();c.beginPath();c.ellipse(24,-28,17,10,.5,0,7);c.fill();
 c.fillStyle=P.dark;for(const a of[[-4,-62,0,-48,-6,-36,8],[10,-62,13,-50,8,-40,7],[-20,-56,-14,-44,-22,-30,8],[-46,-26,-30,-22,-20,-12,8],[-48,-6,-32,-2,-20,6,8],[-44,14,-30,14,-20,22,7],[-12,2,-4,12,-10,26,6],[4,8,9,17,4,30,5]])c.fill(stripe(...a));c.restore();
 // nose
 c.fillStyle='#e58a86';c.strokeStyle=P.dark;c.lineWidth=3.5;const ns=spline([[72,-17],[88,-10],[89,-1],[80,3],[74,-4]]);c.fill(ns);c.stroke(ns);
 c.lineWidth=3.5;c.beginPath();c.moveTo(81,3);c.quadraticCurveTo(80,14,62,18);if(m<.12)c.quadraticCurveTo(44,22,34,17);c.stroke();
 c.fillStyle=P.dark;for(const[x,y]of[[60,4],[66,9],[54,10],[60,14]]){c.beginPath();c.arc(x,y,1.9,0,7);c.fill()}
 // eye
 const ey=cub?1.32:1,bl=clamp(o.blink||0);c.save();c.translate(27,-16);c.scale(ey,ey);c.rotate(.12);const e=new Path2D();e.ellipse(0,0,10.5,8.5*(1-bl*.92),0,0,7);c.fillStyle=P.dark;c.beginPath();c.ellipse(0,0,14,11.5*(1-bl*.8),0,0,7);c.fill();c.fillStyle='#f6c445';c.fill(e);c.save();c.clip(e);c.fillStyle='#1a0e0c';c.beginPath();c.arc(2.5+(o.look||0)*3,0,cub?6.2:4.8,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(5,-3,2,0,7);c.fill();c.restore();
 if(!cub||o.angry){c.strokeStyle=P.dark;c.lineWidth=5;c.beginPath();const q=o.angry?4:0;c.moveTo(-14,-14+ -q);c.quadraticCurveTo(0,-15+q,15,-6+q);c.stroke()}else if(o.sad){c.strokeStyle=P.dark;c.lineWidth=4;c.beginPath();c.moveTo(-13,-10);c.quadraticCurveTo(0,-20,12,-19);c.stroke()}c.restore();
 ear(-16,-50,er1,P.coat,true);
 c.strokeStyle='rgba(255,250,240,.9)';c.lineWidth=2;for(const[a,b]of[[6,-6],[10,4],[14,14]]){c.beginPath();c.moveTo(58,a+2);c.quadraticCurveTo(36,a+b*.3-2,14,a+b+4);c.stroke()}}

// front view head+chest for the stare shot
function tigerFront(c,o){const P={...TIGER,...(o.pal||{})},s=o.s||1,m=clamp(o.mouth||0);c.save();c.translate(o.x,o.y);c.scale(s,s);c.lineJoin='round';c.lineCap='round';const out=(p,w=12)=>{c.strokeStyle=P.dark;c.lineWidth=w;c.stroke(p)},t=o.t||0,br=Math.sin(t*2)*2;
 const body=spline([[-96,-250],[-128,-170+br],[-118,-70],[-96,0],[96,0],[118,-70],[128,-170+br],[96,-250]]);out(body);c.fillStyle=P.coat;c.fill(body);c.save();c.clip(body);c.fillStyle=P.belly;c.beginPath();c.ellipse(0,-120,54,110,0,0,7);c.fill();c.fillStyle=P.dark;for(const q of[-1,1])for(let i=0;i<7;i++)c.fill(stripe(q*136,-232+i*34,q*100,-226+i*34,q*(58+i%2*10),-212+i*34,13));c.restore();
 for(const q of[-1,1]){const l=capsule(q*58,-120,38,q*60,-20,31);out(l);c.fillStyle=P.coat;c.fill(l);c.save();c.clip(l);c.fillStyle=P.dark;for(let i=0;i<4;i++){c.fill(stripe(q*96,-106+i*25,q*78,-100+i*25,q*56,-100+i*25,9))}c.restore();const p=spline([[q*60-42,-20],[q*60-30,-36],[q*60+30,-36],[q*60+42,-20],[q*60+38,2],[q*60-38,2]]);out(p);c.fillStyle=P.belly;c.fill(p);c.lineWidth=4;c.strokeStyle=P.dark;for(const k of[-12,12]){c.beginPath();c.moveTo(q*60+k,-14);c.lineTo(q*60+k,0);c.stroke()}}
 c.translate(0,-300+br*.6);c.rotate(o.tilt||0);if(o.cub)c.scale(1.16,1.16);
 for(const q of[-1,1]){const e=spline([[q*40,-62],[q*52,-106],[q*82,-112],[q*104,-82],[q*88,-38]]);out(e);c.fillStyle=P.coat;c.fill(e);c.fillStyle=P.dark;c.beginPath();c.ellipse(q*76,-78,18,20,q*.5,0,7);c.fill();c.fillStyle=P.belly;c.beginPath();c.ellipse(q*73,-72,9,12,q*.5,0,7);c.fill()}
 const f=[];const pr=[[0,-98],[48,-92],[84,-58],[98,-12],[122,10],[104,26],[116,50],[90,56],[88,80],[58,76],[36,98]];const pts=[...pr,[0,104],...pr.slice(1).reverse().map(([x,y])=>[-x,y])];const fp=spline(pts);out(fp);c.fillStyle=P.coat;c.fill(fp);c.save();c.clip(fp);c.fillStyle=P.belly;
 for(const q of[-1,1]){c.beginPath();c.ellipse(q*84,42,42,34,q*-.4,0,7);c.fill();c.beginPath();c.ellipse(q*42,-36,25,15,q*.3,0,7);c.fill();c.beginPath();c.ellipse(q*25,46,33,26,0,0,7);c.fill()}c.beginPath();c.ellipse(0,82,30,22,0,0,7);c.fill();
 c.fillStyle=P.dark;for(const a of[[0,-102,0,-84,0,-58,11]])c.fill(stripe(...a));for(const q of[-1,1])for(const a of[[18,-100,20,-80,10,-66,9],[40,-98,40,-80,26,-66,9],[8,-58,18,-50,14,-38,7],[104,-20,82,-18,70,-6,11],[112,8,88,6,72,14,11],[108,34,84,28,70,34,10],[92,58,76,48,62,54,9],[88,-50,74,-46,66,-34,9]])c.fill(stripe(q*a[0],a[1],q*a[2],a[3],q*a[4],a[5],a[6]));c.restore();
 if(m>.1){const mo=spline([[-28,58],[0,52],[28,58],[22,66+34*m],[0,70+40*m],[-22,66+34*m]]);c.fillStyle='#7d1f22';c.fill(mo);out(mo,8);c.fillStyle='#fff';for(const q of[-1,1]){c.beginPath();c.moveTo(q*24,57);c.lineTo(q*18,57+22*m);c.lineTo(q*11,56);c.fill()}}
 const n=spline([[-19,14],[0,10],[19,14],[10,28],[0,34],[-10,28]]);c.fillStyle='#e58a86';c.fill(n);out(n,6);c.lineWidth=5;c.strokeStyle=P.dark;c.beginPath();c.moveTo(0,34);c.lineTo(0,46);c.moveTo(-34,54);c.quadraticCurveTo(-10,64,0,46);c.quadraticCurveTo(10,64,34,54);c.stroke();
 c.fillStyle=P.dark;for(const q of[-1,1])for(const[x,y]of[[22,40],[32,46],[40,38],[30,34]]){c.beginPath();c.arc(q*x,y,2.4,0,7);c.fill()}
 const bl=clamp(o.blink||0);for(const q of[-1,1]){c.save();c.translate(q*43,-12);c.rotate(q*-.16);if(o.cub)c.scale(1.32,1.32);c.fillStyle=P.dark;c.beginPath();c.ellipse(0,0,21,16*(1-bl*.8),0,0,7);c.fill();const e=new Path2D();e.ellipse(0,0,15.5,11.5*(1-bl*.95),0,0,7);c.fillStyle='#f6c445';c.fill(e);c.save();c.clip(e);c.fillStyle='#1a0e0c';c.beginPath();c.arc((o.look||0)*4,0,6.5,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(3,-4,2.8,0,7);c.fill();c.restore();c.strokeStyle=P.dark;c.lineWidth=7;c.beginPath();if(o.cub&&!o.angry){c.lineWidth=5;c.moveTo(q*-15,-25);c.quadraticCurveTo(0,-27,q*19,-15)}else{c.moveTo(q*-20,(o.angry?-6:-16));c.quadraticCurveTo(0,-21,q*23,-15)};c.stroke();c.restore()}
 c.strokeStyle='rgba(255,250,240,.85)';c.lineWidth=2.5;for(const q of[-1,1])for(const[a,b]of[[36,26],[43,42],[50,60]]){c.beginPath();c.moveTo(q*40,a);c.quadraticCurveTo(q*90,a-4,q*140,b);c.stroke()}
 c.restore()}
