// Dry-forest world, camera and shots. All motion is a pure function of time.
const W=1920,Hh=1080;let c,IM={};
const PAL={day:{sky:['#7fb7c9','#f6e3b4'],hill:['#a9b48c','#8a9a68','#6f7f4c'],g:['#d6b569','#a97b3c'],tree:'#7f8f3f',tree2:'#5d6e30',trunk:'#4b3223',cloud:'rgba(255,255,255,.55)',amb:null,sun:'#fff3c4'},
 dusk:{sky:['#274b5e','#f0935a'],hill:['#7b5a68','#5c4256','#443247'],g:['#b9683f','#5f2f2e'],tree:'#5b4a3c',tree2:'#44362f',trunk:'#2b1a1c',cloud:'rgba(255,190,150,.4)',amb:'rgba(120,40,40,.18)',sun:'#ffd08a'},
 night:{sky:['#0a1d2e','#2f6a78'],hill:['#2a5563','#1f4451','#17343f'],g:['#35616a','#12292f'],tree:'#2a5560',tree2:'#1b3d48',trunk:'#0c1c24',cloud:'rgba(150,200,210,.10)',amb:'rgba(10,40,62,.24)',sun:'#dff3f5'},
 dawn:{sky:['#5d8fa6','#ffd6a0'],hill:['#c29a80','#9c7a66','#75604f'],g:['#dba866','#9a6a3a'],tree:'#8c8a48',tree2:'#6a6b38',trunk:'#4a2f25',cloud:'rgba(255,240,220,.6)',amb:null,sun:'#fff0c8'}};
function tree(x,y,s,P,seed,sway=0){const R=rng(seed);c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.lineJoin='round';
 const tr=spline([[-16,6],[-12,-70],[-18,-150],[-6,-220],[8,-220],[10,-140],[16,-70],[20,6]]);c.strokeStyle=INK;c.lineWidth=10;c.stroke(tr);c.fillStyle=P.trunk;c.fill(tr);
 for(const[a,b,d,e]of[[-6,-170,-70,-238],[4,-180,66,-250],[0,-200,-10,-290]]){c.strokeStyle=INK;c.lineWidth=18;c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+d)/2,b-20,d,e);c.stroke();c.strokeStyle=P.trunk;c.lineWidth=9;c.stroke()}
 const bl=[];for(let i=0;i<9;i++)bl.push([(-110+i%5*54+R()*20)+sway*6,-262-(i>4?58:0)-R()*22+(i>4?0:10),44+R()*20]);
 c.fillStyle=INK;bl.forEach(([a,b,r])=>{c.beginPath();c.arc(a,b,r+5,0,7);c.fill()});c.fillStyle=P.tree2;bl.forEach(([a,b,r])=>{c.beginPath();c.arc(a,b,r,0,7);c.fill()});c.fillStyle=P.tree;bl.forEach(([a,b,r])=>{c.beginPath();c.arc(a-5,b-9,r*.78,0,7);c.fill()});c.restore()}
function fort(x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;c.beginPath();c.moveTo(-330,60);c.lineTo(-300,-40);c.lineTo(-250,-58);c.lineTo(-250,-88);for(let i=-250;i<250;i+=26){c.lineTo(i,-88);c.lineTo(i,-100);c.lineTo(i+13,-100);c.lineTo(i+13,-88)}c.lineTo(250,-58);c.lineTo(300,-34);c.lineTo(340,60);c.fill();
 for(const[a,w,h]of[[-250,34,54],[-80,40,70],[90,30,48],[232,36,60]]){c.fillRect(a-w/2,-88-h,w,h+40);c.beginPath();c.ellipse(a,-88-h,w*.62,w*.55,0,Math.PI,0);c.fill();c.fillRect(a-1.5,-88-h-w*.9,3,14)}c.restore()}
function world(P,cam,t,o={}){ // cam.x scrolls with parallax
 const g=c.createLinearGradient(0,0,0,700);g.addColorStop(0,P.sky[0]);g.addColorStop(1,P.sky[1]);c.fillStyle=g;c.fillRect(-400,-400,W+800,1900);const hz=640;
 if(P.sun){c.save();c.globalAlpha=.9;const q=c.createRadialGradient(1380,P===PAL.night?190:470,10,1380,P===PAL.night?190:470,P===PAL.night?150:360);q.addColorStop(0,P.sun);q.addColorStop(P===PAL.night?.34:.16,P.sun);q.addColorStop(P===PAL.night?.36:.18,P===PAL.night?'rgba(200,235,240,.25)':'rgba(255,225,160,.5)');q.addColorStop(1,'rgba(255,225,160,0)');c.fillStyle=q;c.fillRect(600,-300,1500,1200);c.restore()}
 if(P===PAL.night){const R=rng(5);c.fillStyle='#dff';for(let i=0;i<70;i++){c.globalAlpha=.25+.5*Math.abs(Math.sin(t*1.3+i));c.fillRect(R()*2000-40,R()*420-60,3,3)}c.globalAlpha=1}
 c.fillStyle=P.cloud;for(let i=0;i<6;i++){const x=((i*430-cam*.04+t*7)%2500+2500)%2500-300;c.beginPath();c.ellipse(x,120+(i*97)%230,180+(i*53)%110,11+i%3*4,0,0,7);c.fill()}
 const hill=(k,y,amp,col,sd)=>{c.fillStyle=col;c.beginPath();c.moveTo(-400,1000);for(let x=-400;x<=W+400;x+=20){const u=x+cam*k;c.lineTo(x,y-amp*(.5+.5*Math.sin(u*.0021+sd))-amp*.35*Math.sin(u*.0057+sd*2))}c.lineTo(W+400,1000);c.fill()};
 hill(.08,hz-60,190,P.hill[0],1);if(!o.nofort)fort(1040-cam*.1,hz-196,1,P.hill[1]);hill(.14,hz-10,110,P.hill[1],2.6);hill(.22,hz+14,54,P.hill[2],4.4);
 const gg=c.createLinearGradient(0,hz,0,1080);gg.addColorStop(0,P.g[0]);gg.addColorStop(1,P.g[1]);c.fillStyle=gg;c.fillRect(-400,hz,W+800,900);
 for(const[k,y,s,n,gap]of[[.4,hz+12,.5,9,370],[.62,hz+38,.86,6,640]]){for(let i=-2;i<n;i++){const ix=Math.floor(cam*k/gap)+i,x=ix*gap-cam*k+((ix*7919)%97+97)%97*1.6;tree(x,y+(((ix*31)%7+7)%7)*3,s*(.85+(((ix*13)%5+5)%5)*.07),P,ix*17+3,Math.sin(t*1.1+ix))}}
 for(let i=0;i<9;i++){const ix=Math.floor(cam/290)+i-1,h=((ix*5381)%97+97)%97/97,x=ix*290-cam+h*140,y=hz+60+h*300,k=.5+h*.9;c.fillStyle='rgba(60,25,15,.10)';c.beginPath();c.ellipse(x+120,y+8,190*k,13*k,0,0,7);c.fill();if(ix%2&&!o.norock){const r=spline([[x-38*k,y+4],[x-30*k,y-20*k],[x-4*k,y-32*k],[x+26*k,y-22*k],[x+40*k,y+4]]);c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=7*k+2;c.stroke(r);c.fillStyle=P.hill[1];c.fill(r);c.save();c.clip(r);c.fillStyle='rgba(255,240,210,.22)';c.beginPath();c.ellipse(x-10*k,y-26*k,26*k,11*k,-.2,0,7);c.fill();c.restore()}}
 grass(P,cam,t,hz+46,60,1,40)}
function tuft(x,y,s,col,sw){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;for(const[a,h]of[[-16,34],[-7,52],[2,62],[11,46],[20,30]]){c.beginPath();c.moveTo(a-4,0);c.quadraticCurveTo(a+sw*3,-h*.6,a+(a*.5)+sw*9,-h);c.quadraticCurveTo(a+5+sw*3,-h*.5,a+5,0);c.fill()}c.restore()}
function grass(P,cam,t,y,gap,k,n,s=.8,col){for(let i=0;i<n;i++){const ix=Math.floor(cam*k/gap)+i-3,h=((ix*7349)%101+101)%101/101;tuft(ix*gap-cam*k+h*50,y+h*330,s*(.7+h*.9),col||(h>.5?P.tree2:P.hill[2]),Math.sin(t*1.7+ix))}}
function fore(P,cam,t){for(let i=-1;i<9;i++){const ix=Math.floor(cam*1.5/300)+i;tuft(ix*300-cam*1.5+((ix*53)%90+90)%90,1130,3.1,P===PAL.night?'#050d12':P.trunk,Math.sin(t*1.4+ix)*1.2)}}
function label(tx,x,y,col,a){if(a<=0)return;c.save();c.globalAlpha=clamp(a*1.6);c.translate(x,y+(1-back(a))*26);c.font='800 54px BC';c.textAlign='center';c.lineJoin='round';c.strokeStyle='#160b0a';c.lineWidth=13;c.strokeText(tx,0,0);c.fillStyle=col;c.fillText(tx,0,0);const w=13;c.beginPath();c.moveTo(-w,16);c.lineTo(w,16);c.lineTo(0,34);c.closePath();c.lineWidth=9;c.stroke();c.fill();c.restore()}
const GOLD='#ffc93c',WHITE='#fff6e6',RED='#ff6a55';
function big(tx,y,a,sz=120,col=WHITE){if(a<=0)return;c.save();c.globalAlpha=clamp(a*1.5);c.translate(W/2,y);const k=lerp(1.25,1,ease(a*1.3));c.scale(k,k);c.font=`800 ${sz}px BC`;c.textAlign='center';c.lineJoin='round';c.strokeStyle='rgba(22,11,10,.92)';c.lineWidth=sz*.16;c.strokeText(tx,0,0);c.fillStyle=col;c.fillText(tx,0,0);c.restore()}
function zoom(k,cx,cy){c.translate(W/2,Hh/2);c.scale(k,k);c.translate(-cx,-cy)}
function vign(d=.5){const v=c.createRadialGradient(W/2,Hh*.5,520,W/2,Hh*.5,1180);v.addColorStop(0,'rgba(10,4,6,0)');v.addColorStop(1,`rgba(10,4,6,${d})`);c.fillStyle=v;c.fillRect(0,0,W,Hh)}
function amb(P){if(P.amb){c.fillStyle=P.amb;c.fillRect(-500,-500,W+1000,2200)}}
function paper(t){const g=c.createRadialGradient(W/2,480,100,W/2,540,1150);g.addColorStop(0,'#f6e9cb');g.addColorStop(1,'#cdb384');c.fillStyle=g;c.fillRect(0,0,W,Hh);const R=rng(9);c.fillStyle='rgba(90,60,30,.07)';for(let i=0;i<260;i++)c.fillRect(R()*W,R()*Hh,3+R()*9,2)}
const A=(t,s,d=.35)=>clamp((t-s)/d);
// real photo with slow push and credit
function photo(im,t,d,o){const k=lerp(o.k0||1.04,o.k1||1.16,t/d),s=Math.max(W/im.width,Hh/im.height)*k,w=im.width*s,h=im.height*s,fx=lerp(o.x0??.5,o.x1??.5,t/d),fy=lerp(o.y0??.5,o.y1??.5,t/d);c.drawImage(im,-(w-W)*fx,-(h-Hh)*fy,w,h);vign(.45);
 c.font='700 26px BC';c.textAlign='left';c.fillStyle='#fff';c.shadowColor='rgba(0,0,0,.9)';c.shadowBlur=8;if(o.note)c.fillText(o.note,48,Hh-44);c.textAlign='right';if(o.credit)c.fillText(o.credit,W-48,Hh-44);c.shadowBlur=0}
