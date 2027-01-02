// three vertical Shorts cut from the Zalim story. World coordinates as in the episode (feet near y=950), canvas 1080x1920.
const YEL='#ffd61f';
// word captions: up to 3 words, current word yellow
const CAP=(()=>{const L=[];let g=[];window.WORDS.forEach((w,i)=>{const len=g.reduce((a,x)=>a+x[0].length+1,0)+w[0].length;if(g.length&&(g.length>=3||len>15)){L.push(g);g=[]}g.push(w);if(/[.,?!]$/.test(w[0])||/\.\.\.$/.test(w[0])){L.push(g);g=[]}});if(g.length)L.push(g);return L.map((g,i)=>({g,s:g[0][1]-.05,e:Math.min(L[i+1]?L[i+1][0][1]-.05:1e9,g[g.length-1][2]+.45)}))})();
function caps(T){const q=CAP.find(x=>T>=x.s&&T<x.e);if(!q)return;const y=1452,a=ease((T-q.s)/.1),sp=24;let sz=96;const up=w=>w.replace(/\.\.\.$/,'…').toUpperCase().replace(/[.,]$/,'');c.save();c.font=`${sz}px MB`;let ws=q.g.map(w=>c.measureText(up(w[0])).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);if(tot>880){sz*=880/tot;c.font=`${sz}px MB`;ws=q.g.map(w=>c.measureText(up(w[0])).width);tot=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1)}c.translate(W/2-20,y);c.scale(lerp(.86,1,a),lerp(.86,1,a));c.lineJoin='round';c.textAlign='left';let x=-tot/2;q.g.forEach((w,i)=>{c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=18;c.shadowOffsetY=6;c.strokeStyle='#0b0506';c.lineWidth=sz*.24;c.strokeText(up(w[0]),x,0);c.shadowColor='transparent';x+=ws[i]+sp});x=-tot/2;q.g.forEach((w,i)=>{const n=q.g[i+1],on=T>=w[1]-.04&&(!n||T<n[1]-.04);c.fillStyle=on?YEL:'#fff';c.fillText(up(w[0]),x,0);x+=ws[i]+sp});c.restore()}
// big card text in the upper part
function head2(l1,l2,a,y=430,c1='#fff',c2=YEL,s1=150,s2=120){if(a<=0)return;c.save();c.globalAlpha=clamp(a*1.6);c.translate(W/2,y);const k=lerp(1.18,1,ease(a*1.2));c.scale(k,k);c.textAlign='center';c.lineJoin='round';for(const[s,yy,sz,col]of[[l1,0,s1,c1],[l2,s2*1.12,s2,c2]]){if(!s)continue;let z=sz;c.font=`${z}px MB`;const w=c.measureText(s).width;if(w>840){z*=840/w;c.font=`${z}px MB`}c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=26;c.strokeStyle='#0b0506';c.lineWidth=z*.22;c.strokeText(s,0,yy);c.shadowColor='transparent';c.fillStyle=col;c.fillText(s,0,yy)}c.restore()}
const V=(P,o,f)=>{const q={cy:740,norock:1,cam:2100,vg:.42,...o},ks=two(q.k??1),cs=two(q.cy);q.cy=[cs[0]+62/ks[0],cs[1]+62/ks[1]];sc(P,q,f)};
const clip=(v,ss,o={})=>({v,ss,vo:o});
const reeds=(P,y,h,sd,n=170)=>tall(-500,2420,y,h,P,{rows:2,seed:sd,n});
const big1=(x,y,a,b,s)=>lab(a,x,y,b,s);
// Zalim huge, cubs small in front of him
const LOOM=(t,d,T,o={})=>V(PAL.dusk,{cam:2100,k:[1.5,1.02],cx:960,cy:[420,745],zd:1.25,...o},()=>{reeds(PAL.dusk,830,260,9);TF(960,975,2.05,{angry:o.ang??1,look:0,blink:o.bl?blk(1.2):0});TF(735,1050,.66,{pal:CUB1,cub:1,blink:blk(.4),look:.4,tilt:-.04});TF(1185,1062,.66,{pal:CUB2,cub:1,blink:blk(1.5),look:-.4,tilt:.05})});
const WALK3=(t,d,T,o={})=>{const v=120;V(PAL.dusk,{cam:3000,v,k:[.92,.98],cx:960,cy:770,...o},()=>{reeds(PAL.dusk,800,190,9);Z(930,950,1.66,{gait:'walk',phase:pw(t*v,1.66),head:.05});B2(560,1030,.86,{gait:'walk',phase:pw(t*v,.86,1),look:1});B1(1330,1040,.86,{gait:'walk',phase:pw(t*v,.86,1)+.3})})};
const CUBS2=(t,d,T,o={})=>V(PAL.dusk,{cam:2100,k:[1.35,1.5],cx:960,cy:800,...o},()=>{reeds(PAL.dusk,830,260,9);TF(770,985,.95,{pal:CUB1,cub:1,blink:blk(.9),look:.3,tilt:-.05});TF(1150,1000,.95,{pal:CUB2,cub:1,blink:blk(2.1),look:-.3,tilt:.05})});
const MUM=(t,d,T)=>{V(PAL.night,{cam:3500,k:[1.02,1.14],cx:960,cy:770},()=>{reeds(PAL.night,830,210,9);tiger(c,{x:980,y:960,s:1.5,gait:'lie',t:0,pal:{...T5},seed:11,blink:1,head:-.9,ears:1});B2(610,1040,.8,{gait:'lie',sad:1,head:-.1,ears:1});B1(1345,1055,.8,{gait:'stand',flip:1,sad:1,head:-.5,ears:1})});fade(.12+.16*ease(t/d))};
const EYES=(t,d,T,o={})=>V(PAL.dusk,{cam:300,k:[2.3,2.75],cx:960,cy:575,...o},()=>TF(960,985,1.34,{angry:1,...(o.tf||{})}));
const NAME=(t,d,T)=>{V(PAL.dusk,{cam:2500,k:[1.0,1.1],cx:960,cy:625},()=>{reeds(PAL.dusk,830,300,17);TF(960,1010,1.75,{angry:1,blink:0})});head2('ZALIM','',A(T,at('Zalim')-.05,.3),455,YEL,YEL,200)};
const CRUEL=(t,d,T)=>{EYES(t,d,T,{cy:525,k:[2.2,2.5]});head2('"THE CRUEL','ONE"',A(T,at('the cruel')-.05,.3),375,'#ff5340','#ff5340',132,128)};
const dustR=(t,x0,y,n=9,L=330)=>{for(let i=0;i<n;i++){const q=(t*2.2+i/n)%1;c.fillStyle=`rgba(226,196,146,${.5*(1-q)})`;c.beginPath();c.arc(x0-q*L,y-q*70*(i%3),18+q*60,0,7);c.fill()}};
const JEEP=(t,d,T)=>{const v=620;V(PAL.day,{cam:9000,v,k:[.9,.94],cx:[1010,1030],cy:760,shake:2.5},()=>{jeep({x:1330+t*30,y:930,s:1.1,t:T,go:1,roll:t*9,pax:[{x:-120,mood:'shock',flip:1,look:-3},{x:10,mood:'shock',mous:false,shirt:'#8fa3a8',cap:'#c9c3b4'}]});dustR(t,1060,930);Z(730+t*60,1010,1.3,{gait:'run',phase:t*2.5,angry:1,mouth:.5+.3*Math.sin(t*9),ears:1})})};
const BIKE=(t,d,T)=>{const v=700;V(PAL.dawn,{cam:12000,v,k:[.96,1.0],cx:[1010,1040],cy:770,shake:2.5},()=>{bike({x:1290+t*50,y:930,s:1.25,t:T,roll:t*13,mood:'shock'});dustR(t,1130,930,8);Z(740+t*70,1010,1.3,{gait:'run',phase:t*2.7,angry:1,mouth:.4,ears:1})})};
// footprints seen from above, walking up the screen
const TRK=(t,d,T,y0,y1,k,f)=>{const cy=lerp(y0,y1,ease(t/d));ZM={k,x:540,y:cy};c.save();c.translate(W/2,Hh/2);c.scale(k,k);c.translate(-540,-cy);const g=c.createLinearGradient(0,0,1080,0);g.addColorStop(0,'#a8763f');g.addColorStop(.22,'#d4a365');g.addColorStop(.78,'#d4a365');g.addColorStop(1,'#a8763f');c.fillStyle=g;c.fillRect(-600,-2600,2300,6000);const R=rng(77);for(let i=0;i<420;i++){const x=-100+R()*1280,y=-2400+R()*5200;c.fillStyle=R()>.5?'rgba(90,48,22,.22)':'rgba(255,226,176,.3)';c.beginPath();c.ellipse(x,y,4+R()*16,3+R()*5,R(),0,7);c.fill()}for(let i=0;i<50;i++){tuft(40+R()*70,-2300+i*100,2.2,'#8a8a3e',Math.sin(T*1.7+i));tuft(1000+R()*70,-2260+i*100,2.3,'#6f7336',Math.sin(T*1.5+i))}f();c.restore();vign(.5)};
const PRS=(hit)=>{for(let i=0;i<16;i++){paw(300+(i%2)*80,1500-i*170,1.0,(i%3-1)*.06);paw(420+(i%2)*74,1420-i*176,.92,(i%4-1.5)*.05)}for(let i=0;i<9;i++)paw(730+(i%2)*130,1360-i*300,3.0,.02,1,'rgba(62,30,16,.92)')};
const STALK=(t,d,T)=>V(PAL.dusk,{cam:5600,k:[.98,1.08],cx:960,cy:760},()=>{reeds(PAL.dusk,820,230,9);B1(1240,985,.78,{sad:1,look:1});B2(1400,1030,.74,{gait:'lie',sad:1});Z(640+t*45,960,1.55,{gait:'crouch',angry:1,head:-1.1,ears:1});reeds(PAL.dusk,1080,130,31,150)});
// landscape camera-trap photo in a buffer, then a moving crop of it
let PH;const tphoto=()=>{if(PH)return PH;const b=document.createElement('canvas');b.width=1920;b.height=1080;const m=c,w=W,h=Hh,z=ZM;c=b.getContext('2d');W=1920;Hh=1080;c.save();zoom(1.08,960,785);world(PAL.day,4200,2,{nofort:1,norock:1});B2(405,965,.86,{gait:'walk',phase:.42,t:2});Z(960,955,1.2,{gait:'walk',phase:.12,t:1,look:.3});B1(1510,970,.84,{gait:'walk',phase:.1,t:1});c.restore();c=m;W=w;Hh=h;ZM=z;return PH=b};
const PIC=(t,T,k,cx,cy)=>{c.fillStyle='#070b0a';c.fillRect(0,0,W,Hh);const b=tphoto();c.save();c.filter='grayscale(1) contrast(1.25) brightness(.94)';if(k<1.7){c.save();c.globalAlpha=.35;c.filter='grayscale(1) blur(18px) brightness(.6)';c.drawImage(b,-1167,0,3413,1920);c.restore()}c.translate(W/2,lerp(860,Hh/2,clamp((k-.5625)/(1.78-.5625))));c.scale(k,k);c.translate(-cx,-cy);c.drawImage(b,0,0);c.filter='none';c.fillStyle='rgba(120,170,150,.16)';c.fillRect(0,0,1920,1080);const R=rng(Math.floor(T*12));c.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<420;i++)c.fillRect(R()*1920,R()*1080,3,3);if(k<1.7){c.strokeStyle='#e9f5ee';c.lineWidth=10;c.strokeRect(0,0,1920,1080)}c.restore();vign(.35);txt('CAMERA TRAP · 2011',48,206,40,'#e9f5ee',{w:700,st:8});txt('RECONSTRUCTION',48,250,32,'#e9f5ee',{w:700,st:8})};
const TRAP=(t,d,T)=>{c.save();zoom(lerp(1.35,2.1,ease(t/d)),960,540);world(PAL.night,3900,T,{nofort:1});amb(PAL.night);const tr=spline([[700,1700],[730,800],[716,300],[690,-500],[1210,-500],[1190,300],[1206,800],[1240,1700]]);c.strokeStyle='#050b0f';c.lineWidth=16;c.stroke(tr);c.fillStyle='#2f4144';c.fill(tr);c.save();c.clip(tr);c.strokeStyle='rgba(10,20,22,.55)';c.lineWidth=7;for(let i=0;i<9;i++){c.beginPath();for(let y=-500;y<1700;y+=50)c.lineTo(725+i*58+Math.sin(y*.012+i*2)*14,y);c.stroke()}c.restore();c.fillStyle='#151f1c';c.fillRect(690,470,530,46);ol(rr(800,330,320,350,34),'#4c5a3a',12);ol(rr(828,356,264,298,22),'#3d4a2f',12);for(let i=0;i<24;i++){c.fillStyle='#5b2a2a';c.beginPath();c.arc(858+(i%8)*29,384+Math.floor(i/8)*24,7,0,7);c.fill()}for(const[r,col]of[[62,'#0a0f0d'],[42,'#1d3a44']]){c.fillStyle=col;c.beginPath();c.arc(960,530,r,0,7);c.fill()}c.fillStyle='#8fd0dc';c.beginPath();c.arc(944,514,11,0,7);c.fill();c.fillStyle=(T*2%1<.5)?'#ff3b30':'#4a1512';c.beginPath();c.arc(1060,628,9,0,7);c.fill();c.restore();vign(.5)};
// walking away into the sun
const SUNSET=(t,d,T,f)=>{const g=c.createLinearGradient(0,0,0,1150);g.addColorStop(0,'#2f3152');g.addColorStop(1,'#f0935a');c.fillStyle=g;c.fillRect(0,0,W,Hh);c.save();zoom(1.12-t*.015,960,720);sunDisc(960,540,190);c.fillStyle='#5c3a4c';c.beginPath();c.moveTo(-200,760);for(let x=-200;x<=2120;x+=24)c.lineTo(x,660-Math.sin(x*.0031+2)*60);c.lineTo(2120,1900);c.lineTo(-200,1900);c.fill();const q=c.createLinearGradient(0,690,0,1500);q.addColorStop(0,'#c4673c');q.addColorStop(1,'#4a2426');c.fillStyle=q;c.fillRect(-200,690,2400,1300);tree(520,860,1.5,PAL.dusk,8,Math.sin(T));tree(1420,850,1.4,PAL.dusk,21,Math.sin(T+1));f(1-t*.055);c.restore();c.fillStyle=PAL.dusk.amb;c.fillRect(0,0,W,Hh);vign(.45)};
const GO3=(t,d,T)=>SUNSET(t,d,T,s=>{tigerBack({x:960,y:950-t*12,s:1.1*s,phase:t*.85,t:T});tigerBack({x:690,y:1010-t*12,s:.66*s,phase:t*1.1+.2,t:T+1,pal:CUB2});tigerBack({x:1230,y:1005-t*12,s:.66*s,phase:t*1.1+.55,t:T+2,pal:CUB1})});
const GO2=(t,d,T)=>SUNSET(t,d,T,s=>{tigerBack({x:860,y:960-t*12,s:1.15*s,phase:t*.85,t:T});tigerBack({x:1170,y:985-t*12,s:.78*s,phase:t*1.1+.2,t:T+1,pal:CUB1})});
const BUFF=(t,d,T)=>{const v=560;V(PAL.dawn,{cam:14000,v,k:[.9,.95],cx:[1000,1020],cy:760,shake:2.5},()=>{buffalo({x:1290-t*30,y:935,s:.95,gait:'run',phase:t*2.1,scared:1});dustR(t,1110,940);Z(660+t*70,1000,1.36,{gait:'run',phase:t*2.5,angry:1,ears:1,mouth:.3})})};
const LEAVE=(t,d,T)=>V(PAL.dusk,{cam:5200,k:[1.02,1.1],cx:960,cy:770},()=>{Z(1180,905,1.25,{gait:'lie',flip:1,head:.2,blink:blk(1)});reeds(PAL.dusk,930,90,12,120);ol(spline([[700,1040],[740,905],[880,850],[1060,856],[1180,935],[1220,1040]]),'#5a5059',13);c.fillStyle='rgba(255,235,220,.12)';c.beginPath();c.ellipse(920,888,120,22,-.1,0,7);c.fill();const a=back(A(t,.1,.35)),b=back(A(t,.45,.35));if(a>0)B1(lerp(360,590,a),1060,.84,{gait:'crouch',head:-.5,tilt:.3,look:1});if(b>0)B2(lerp(1560,1340,b),1075,.84,{flip:1,gait:'crouch',head:-.4,tilt:.25})});
const DNA=(t,d,T)=>{paper(t);const a=back(A(t,.05,.35)),b=back(A(T,at('ever proved')-.1,.35));c.save();c.strokeStyle=INK;c.lineWidth=16;c.setLineDash([30,26]);c.beginPath();c.moveTo(540,640);c.lineTo(330,1010);c.moveTo(540,640);c.lineTo(750,1010);c.stroke();c.restore();if(a>0){hicon(540,560,190*a,{},1,{ring:GOLD});hicon(310,1060,140*a,CUB1,1,{cub:1,ring:GOLD});hicon(770,1060,140*a,CUB2,1,{cub:1,ring:GOLD})}if(b>0){c.save();c.translate(540,850);c.scale(b,b);txt('?',0,70,230,'#c43a2c',{al:'center',st:22});c.restore()}vign(.4)};
// face-off pieces
const WATER2=(T)=>{const p=spline([[560,1120],[700,1060],[960,1035],[1260,1050],[1420,1110],[1440,1500],[520,1500]]);ol(p,'#3f6f83',13);c.save();c.clip(p);const g=c.createLinearGradient(0,1030,0,1500);g.addColorStop(0,'rgba(255,170,110,.6)');g.addColorStop(1,'rgba(40,80,100,0)');c.fillStyle=g;c.fillRect(400,1000,1200,600);c.strokeStyle='rgba(255,230,200,.4)';c.lineWidth=5;for(let i=0;i<12;i++){const y=1080+i*32,x=640+((i*173)%560)+Math.sin(T+i)*18;c.beginPath();c.moveTo(x,y);c.lineTo(x+90+i*9,y);c.stroke()}c.restore()};
const POOL2=(t,d,T)=>{V(PAL.dusk,{cam:2050,k:[1.0,1.08],cx:960,cy:790},()=>{Z(760,960,1.3,{gait:'lie',blink:blk(1)});B1(1230,985,.95,{gait:'lie',flip:1,blink:blk(.3)});WATER2(T)});head2('2012','INDIA',A(t,.1,.3),400,'#fff',YEL,170,96)};
const WANDER=(t,d,T)=>{const v=150,x=1000+t*v*.5;V(PAL.dusk,{cam:2050,v:v*.5,k:[1.02,1.1],cx:[940,1060],cy:770},()=>{reeds(PAL.dusk,820,200,9);Z(560-t*70,905,1.15,{gait:'lie',blink:t>.5?1:0,head:-.1});B1(x,1010,1.25,{gait:'walk',phase:pw(t*v,1.25,1),head:.1})})};
const BEHIND=(t,d,T)=>V(PAL.dusk,{cam:2100,k:[1.06,1.22],cx:[960,930],cy:[770,750]},()=>{reeds(PAL.dusk,770,330,9);S17(770,905,1.5,{gait:'crouch',angry:1,head:-1.1,ears:1,phase:0});reeds(PAL.dusk,985,230,17);TF(1235,1070,.98,{pal:CUB1,cub:1,blink:blk(1.1),look:.5})});
const LOW2=(t,d,T,o={})=>V(PAL.dusk,{cam:2300,k:[1.3,1.5],cx:[1040,1080],cy:770,...o},()=>{reeds(PAL.dusk,850,300,9);S17(lerp(860,930,ease(t/d)),970,1.55,{gait:'crouch',angry:1,head:-1.5,ears:1,phase:0});reeds(PAL.dusk,1040,170,31)});
const SFACE=(t,d,T)=>V(PAL.dusk,{cam:2300,k:[1.5,1.8],cx:960,cy:640},()=>{reeds(PAL.dusk,900,520,17);TF(960,1010,1.7,{pal:T17,angry:1,mouth:.15});reeds(PAL.dusk,1150,300,7,150)});
const OPENS=(t,d,T)=>{const o=ease((T-at('grass opens')+.1)/.9);V(PAL.dusk,{cam:2500,k:[1.02,1.14],cx:960,cy:[700,680]},()=>{tall(-500,2420,880,560,PAL.dusk,{rows:3,seed:17,n:230,cols:['#3a2430','#54303a','#44293a','#5a3a3a']});TF(960,1040,lerp(1.3,1.85,ease(t/1.6)),{angry:1,blink:0});tall(-500,2420,1010,640,PAL.dusk,{rows:3,seed:7,n:230,open:o,gx:960,gw:340,push:360});})};
const MALE=(t,d,T)=>{V(PAL.dusk,{cam:2500,k:[1.06,1.12],cx:960,cy:590},()=>{reeds(PAL.dusk,830,420,17);TF(960,1040,1.85,{angry:1,blink:0})});head2('A MALE','',A(T,at('male')-.05,.25),450,'#ff5340',YEL,190)};
const PAST=(t,d,T)=>{const x=560+t*230;V(PAL.dusk,{cam:2100,k:[.98,1.02],cx:[940,990],cy:765},()=>{reeds(PAL.dusk,810,230,9);Z(x,940,1.6,{gait:'walk',phase:pw(t*230,1.6),angry:1,head:-.3});TF(1010,1085,.86,{pal:CUB1,cub:1,look:clamp((x-900)/300,-1,1)})})};
const FACE2=(t,d,T,o={},f={})=>V(PAL.dusk,{cam:2300,k:[1.02,1.12],cx:1030,cy:740,...o},()=>{reeds(PAL.dusk,810,230,9);const x=f.x??610;Z(x,955,1.46,{gait:f.w?'walk':'stand',phase:f.w?pw(x,1.46):0,angry:1,head:-.45,ears:1,mouth:f.mz||0,seed:7});S17(1445,955,1.34,{flip:1,gait:'stand',angry:1,head:-.3,ears:1,mouth:f.ms||0})});
const CLOCK=(t,d,T)=>{const n=1+Math.floor(clamp(t/(d-.1),0,.999)*10);FACE2(t,d,T,{k:[1.2,1.34],cx:1030,cy:720});head2(String(n),'SECONDS',1,400,'#fff',YEL,230,84)};
const SPL=(t,d,T)=>{const h=Hh/2;for(const[y,p]of[[0,{}],[h,T17]]){c.save();c.beginPath();c.rect(0,y,W,h);c.clip();c.translate(0,y-h/2);V(PAL.dusk,{cam:y?2300:300,k:[1.75,1.9],cx:960,cy:y?605:590,vg:0},()=>TF(960,985,1.34,{angry:1,pal:p}));c.restore()}c.fillStyle='#160b0a';c.fillRect(0,h-9,W,18);vign(.4)};
const ROAR=(t,d,T)=>{const m=ease((T-at('roars')+.05)/.16)*(1-ease((t-d+.15)/.3));V(PAL.dusk,{cam:2300,k:[1.55,2.0],cx:960,cy:[640,660],zd:.9,shake:m*15},()=>{reeds(PAL.dusk,900,420,9);TF(960,985,1.5,{pal:T17,angry:1,mouth:lerp(.25,1.25,m)})});if(m>0){c.save();for(let i=0;i<30;i++){const a=i/30*6.283+Math.sin(i*9)*.1,r0=600+((i*97)%120)+Math.sin(T*40+i)*16;c.strokeStyle=`rgba(255,240,210,${.5*m})`;c.lineWidth=8;c.beginPath();c.moveTo(540+Math.cos(a)*r0*.9,860+Math.sin(a)*r0);c.lineTo(540+Math.cos(a)*1500,860+Math.sin(a)*1500);c.stroke()}c.restore()}};
const BACKS=(t,d,T)=>{const q=ease(t/1.5)*330;V(PAL.dusk,{cam:2300,k:[1.0,.96],cx:1080,cy:750},()=>{reeds(PAL.dusk,810,230,9);Z(610,955,1.46,{gait:'stand',angry:1,head:-.1});S17(1400+q,955,1.34,{flip:1,gait:'walk',phase:-pw(q,1.34),head:-1,ears:1,sad:1})})};
const TURN=(t,d,T)=>{const v=165,x=1230-t*v;V(PAL.dusk,{cam:2200,k:[1.0,1.08],cx:[960,900],cy:765},()=>{reeds(PAL.dusk,810,210,9);Z(x,950,1.5,{flip:1,gait:'walk',phase:pw(t*v,1.5)});TF(640,1060,1.0,{pal:CUB1,cub:1,look:1,blink:blk(.6)})})};
const WATCH=(t,d,T)=>V(PAL.dusk,{cam:3000,k:[1.02,1.12],cx:960,cy:740},()=>jeep({x:930,y:975,s:1.25,t:T,pax:[{x:-150,mood:'shock',shirt:'#8fa3a8',cap:'#c9c3b4'},{x:-26,mood:'shock',cam:1,mous:false}]}));
const TWO=(t,d,T,o={})=>V(PAL.dusk,{cam:2100,k:[1.35,1.06],cx:960,cy:[500,640],e:x=>ease(x*1.2),...o},()=>{reeds(PAL.dusk,830,300,9);TF(960,960,1.55,{angry:1});TF(960,1060,.72,{pal:CUB1,cub:1,blink:blk(.7)})});
const STAND=(t,d,T,o={})=>V(PAL.dusk,{cam:2300,k:[.94,1.06],cx:1030,cy:750,...o},()=>{reeds(PAL.dusk,810,230,9);Z(610,945,1.46,{gait:'stand',angry:1,head:-.45,ears:1,seed:7,mouth:.25+.2*Math.sin(t*6)});S17(1445,945,1.34,{flip:1,gait:'stand',angry:1,head:-.3,ears:1,mouth:.5+.3*Math.sin(t*7)});});
// rival pieces
const KIDS=(t,d,T,o={})=>V(PAL.dusk,{cam:21000,k:[1.3,1.42],cx:960,cy:800,...o},()=>{reeds(PAL.dusk,830,240,9);[[960,960,0],[700,1045,1],[1220,1050,2]].forEach(([x,y,i])=>TF(x,y,.9,{pal:C3[i],cub:1,blink:blk(i*.9+.5),look:(960-x)/500,tilt:(x-960)/5000}))});
const LOOM3=(t,d,T,o={})=>V(PAL.dusk,{cam:21000,k:[1.5,1.0],cx:960,cy:[410,765],zd:1.25,e:ease,...o},()=>{reeds(PAL.dusk,830,260,9);TF(960,965,2.05,{angry:1,blink:0});[[650,1040,0],[960,1085,1],[1270,1040,2]].forEach(([x,y,i])=>TF(x,y,.6,{pal:C3[i],cub:1,blink:blk(i*.8+.3),look:(960-x)/500}))});
const SUND=(t,d,T)=>{V(PAL.dusk,{cam:2300,k:[1.0,1.1],cx:960,cy:620},()=>{reeds(PAL.dusk,830,320,23);TF(960,1010,1.72,{pal:T17,angry:1,blink:blk(1.3)})});head2('SUNDARI','',A(T,at('Sundari')-.05,.3),450,'#ff5340',YEL,180)};
const LAND=(t,d,T)=>{V(PAL.dawn,{cam:2600,k:[1.0,1.08],cx:960,cy:740},()=>{S17(640+t*90,960,1.4,{gait:'walk',phase:pw(t*90,1.4),angry:1,head:-.2});Z(1480,930,1.1,{flip:1,gait:'stand',angry:1,head:.1})});head2("ZALIM'S",'VALLEY',A(t,.1,.3),380,'#fff',YEL,140,140)};
const AFTER=(t,d,T)=>V(PAL.dusk,{cam:2300,k:[1.0,1.1],cx:980,cy:755},()=>{reeds(PAL.dusk,815,230,9);S17(660+ease(t/1.4)*130,950,1.5,{gait:'crouch',angry:1,ears:1,head:-.9,mouth:.4});B1(1340,1030,1.05,{gait:'stand',sad:1,look:1,ears:1});reeds(PAL.dusk,1085,110,31,150)});
const FIGHT=(t,d,T)=>{const h=Math.abs(Math.sin(t*7));V(PAL.dawn,{cam:22000,k:[1.0,1.1],cx:985,cy:730,shake:t>.3?4:0},()=>{c.save();c.translate(700+h*34,970);c.rotate(-.42-h*.1);Z(0,0,1.36,{gait:'stand',angry:1,ears:1,mouth:.5+h*.5,head:.2});c.restore();c.save();c.translate(1270-h*34,970);c.rotate(.42+h*.1);S17(0,0,1.25,{flip:1,gait:'stand',angry:1,ears:1,mouth:1-h*.5,head:.2});c.restore();for(let i=0;i<14;i++){const z=(t*1.6+i/14)%1;c.fillStyle=`rgba(226,196,146,${.55*(1-z)})`;c.beginPath();c.arc(985+Math.cos(i*2.4)*z*420,980-z*80*(i%3),24+z*60,0,7);c.fill()}})};
const VANISH=(t,d,T)=>{const a=1-ease((T-at('vanished')-.1)/.7),v=110;V(PAL.dusk,{cam:19000,k:[1.05,1.0],cx:960,cy:750},()=>{const f=()=>S17(840+t*v,955,1.45,{gait:'walk',phase:pw(t*v,1.45)});c.save();if(a>.99)f();else sil(f,'#f0d2a8',a*.8);c.restore();reeds(PAL.dusk,1040,170,5)})};
const TORCH=(t,d,T,off)=>V(PAL.night,{cam:20000,k:[1.0,1.08],cx:960,cy:740},()=>{[[520,800],[860,790],[1240,805],[640,900],[1080,915],[1400,895],[470,1040],[900,1055]].forEach(([x0,y],i)=>{const on=!off||t<.15+((i*5)%8)*.12,x=x0+(off?0:t*34),s=.5+(y-790)*.0019;person({x,y,s,pose:off?'stand':'walk',phase:t*34/(180*s)+i*.3,t:T,mood:'worry',flip:i%3==2,mous:i%2>0,armN:[.75,1.25],itemN:on?torchBeam(.12+Math.sin(T*.9+i)*.16,560,.95):null})})});
const ALONE=(t,d,T)=>V(PAL.dusk,{cam:21000,k:[1.3,1.12],cx:960,cy:800},()=>{reeds(PAL.dusk,830,260,9);TRI([600,960,1330],1000,.92,[{ears:1,sad:1},{ears:1,sad:1,gait:'lie'},{flip:1,ears:1,sad:1}])});
const WATCHED=(t,d,T)=>V(PAL.dusk,{cam:21000,k:[1.0,1.1],cx:960,cy:740},()=>{Z(1030,860,1.5,{gait:'stand',head:-.3,angry:1});reeds(PAL.dusk,985,200,12);TRI([650,960,1270],1055,.68,[{},{gait:'lie'},{flip:1}])});
const SHADOW=(t,d,T)=>{const z=ease((t-.15)/.8);V(PAL.dusk,{cam:21000,k:[1.0,1.12],cx:960,cy:[750,770]},()=>{reeds(PAL.dusk,830,260,9);if(z>0){sil(()=>TF(960,1000,2.3,{angry:1}),'#12060b',.93*z);eyes(960,283,4.4,z*(1-blk(1.2)*.9),'#ffc83c')}TRI([640,960,1290],1040,.86,[{ears:1,sad:1},{ears:1,sad:1,gait:'lie'},{flip:1,ears:1,sad:1}])});fade(.18*z)};
const DAYS=(t,d,T)=>{const day=Math.sin(t*6.0)>0;V(day?PAL.day:PAL.night,{cam:21000,k:1.0,cx:960,cy:770,nomoon:1},()=>{const a=-3.14+((t*6.0)%3.1416);c.save();c.shadowColor=day?'#ffe9a8':'#dff3f5';c.shadowBlur=60;c.fillStyle=day?'#fff3c4':'#e9f6f6';c.beginPath();c.arc(960+Math.cos(a)*440,620+Math.sin(a)*560,70,0,7);c.fill();c.restore();TRI([650,960,1290],1000,.84,[{},{gait:'lie'},{flip:1}])});head2('DAY '+(1+Math.floor(t/d*30)),'',1,420,'#fff',YEL,150)};
const ALIVE=(t,d,T)=>V(PAL.day,{cam:23000,k:[1.1,1.2],cx:960,cy:790},()=>TRI([610,960,1330],1000,1.0,[{gait:'crouch',tilt:.1,mouth:.3},{gait:'run',phase:t*1.4},{flip:1,gait:'crouch',mouth:.25}]));
const WORKER=(t,d,T)=>V(PAL.dawn,{cam:24000,k:[1.05,1.16],cx:990,cy:740},()=>person({x:930,y:1030,s:2.05,t:T,mood:'shock',armN:[1.75,1.9],nod:-.05}));
const SIT2=(t,d,T)=>{const u=ease(t/(d*.9));V(PAL.dusk,{cam:24600,k:[1.5,1.02],cx:960,cy:[620,730],e:x=>ease(x)},()=>{reeds(PAL.dusk,830,230,9);TF(890,975,1.5,{blink:blk(1.7),look:t>2?.5:0});tigerFront(c,{x:1230,y:1010,s:.8,t:T+1,pal:C3[1],cub:1,blink:blk(.8),look:-.4,tilt:Math.sin(t*.9)*.05})})};
const ALL3=(t,d,T)=>{V(PAL.day,{cam:23000,k:1.0,cx:960,cy:740},()=>{});c.fillStyle='rgba(20,10,8,.4)';c.fillRect(0,0,W,Hh);c.save();const z=1+t*.03;c.translate(540,840);c.scale(z,z);c.translate(-540,-840+Math.sin(t*3)*6);[[540,650],[300,1020],[780,1020]].forEach(([x,y],i)=>{const a=back(A(t,.05+i*.3,.35));if(a>0){hicon(x,y,175*a,C3[i],1,{cub:1,ring:GOLD});tick(x+110,y+130,2.4,A(t,.3+i*.3,.3),'#7fd06a')}});c.restore();head2('3 / 3','',A(T,at('second birthday')-.05,.3),400,YEL,YEL,170)};
const ASK=(t,d,T)=>V(PAL.dusk,{cam:24600,k:[1.25,1.5],cx:960,cy:660},()=>{reeds(PAL.dusk,830,300,9);TF(960,985,1.7,{blink:blk(.5,1.6),look:Math.sin(t*1.5)*.4})});

const F={
picture(){
 sh('Why is',LOOM,{bed:'dusk',fx:[['growl',0,-11,2.2],['whoosh',.1,-20]]});
 sh('walking with',WALK3,{fx:[['steps',0,-17,1.3]]});
 sh('orphaned cubs',CUBS2,{fx:[['chuff',.1,-20,1.2]]});
 sh('Their mother',MUM,{bed:'night',fx:[['moan',0,-16,1.4]]});
 sh('And male tigers',clip('30263143',17.5,{k0:1.0,k1:1.1,x:.6}),{bed:'dusk',fx:[['growl',0,-14,2.2]]});
 sh('His name',NAME,{fx:[['thud','Zalim',-9]]});
 sh('It means',CRUEL,{fx:[['thud','the cruel',-8],['growl',.3,-13,1.6]]});
 sh('He chased jeeps',JEEP,{bed:'day',fx:[['jeep',0,-15,1.4],['roar2',.25,-12,1.2]]});
 sh('He chased motorbikes',BIKE,{fx:[['bike',0,-12,1.6],['roar',.4,-15,1.2]]});
 sh('Then his footprints',(t,d,T)=>TRK(t,d,T,900,120,1.0,PRS),{fx:[['breath',0,-24,1.8]]});
 sh('right next',(t,d,T)=>{TRK(t,d,T,-130,-190,1.3,PRS);for(const[w,x,q,col]of[['CUBS',300,.05,'#fff'],['MALE',800,.35,'#ff5340']]){const a=back(A(t,q,.3));if(a>0){c.save();c.translate(x,470);c.scale(a,a);c.font='104px MB';c.textAlign='center';c.lineJoin='round';c.strokeStyle='#0b0506';c.lineWidth=24;c.strokeText(w,0,0);c.fillStyle=col;c.fillText(w,0,0);c.restore()}}},{fx:[['thud',0,-9]]});
 sh('People thought',STALK,{bed:'dusk',fx:[['rustle',0,-16,1.8],['growl',.5,-17,1.6]]});
 sh('But look at',TRAP,{bed:'night',fx:[['tick',.1,-18]]});
 sh('One cub in front',(t,d,T)=>{PIC(t,T,1.78+t*.06,lerp(1440,1555,ease(t/.9)),540);flash(T-t)},{fx:[['shutter',0,-7]]});
 sh('One cub behind',(t,d,T)=>PIC(t,T,1.82+t*.04,lerp(1555,360,ease(t/.55)),540),{fx:[['whoosh',0,-15]]});
 sh('And him',(t,d,T)=>{const u=ease((T-at('the middle')+.12)/.45);PIC(t,T,lerp(1.84,.5625,u),lerp(lerp(360,960,ease(t/.5)),960,u),540);flash(at('the middle')-.12)},{fx:[['whoosh',0,-16],['shutter','the middle',-7]]});
 sh("He wasn't hunting",(t,d,T)=>PIC(t,T,.5625+t*.022,960,540+t*8),{fx:[['chuff',.2,-15,1.2]]});
 sh('They were going',GO3,{bed:'dusk',fx:[['steps',0,-20,1.6]]});
 sh('A ranger even',BUFF,{bed:'dawn',dt:0,fx:[['thud',.1,-16],['thud',.5,-16],['thud',.9,-16],['thud',1.3,-16],['roar2',.9,-13,1.2]]});
 sh('and leave it',LEAVE,{bed:'dusk',fx:[['chuff',.2,-17,1.1]]});
 sh('Was he their',clip('35437372',2,{k0:1.0,k1:1.12,y:.6}),{fx:[['steps',0,-20,1.1]]});
 sh('Nobody ever',DNA,{fx:[['pop',.05,-14],['thud','ever proved',-11]]});
 sh('So tell me',(t,d,T)=>LOOM(t,d,T,{k:[1.3,1.5],cy:[470,420],zd:d}),{fx:[['whoosh',.2,-18]]});
},
faceoff(){
 sh('Why did',(t,d,T)=>STAND(t,d,T,{k:[1.45,1.12],cx:1030,cy:[690,740],shake:2}),{bed:'dusk',fx:[['growl',0,-9,1.8],['whoosh',0,-18]]});
 sh('to a tigress',(t,d,T)=>V(PAL.dusk,{cam:2300,k:[1.45,1.75],cx:960,cy:640,shake:3},()=>{reeds(PAL.dusk,900,520,17);TF(960,1010,1.7,{pal:T17,angry:1,mouth:.9})}),{fx:[['snarl',0,-6,1.2]]});
 sh('for a cub',(t,d,T)=>V(PAL.dusk,{cam:2100,k:[1.6,1.85],cx:960,cy:800},()=>{reeds(PAL.dusk,830,260,9);TF(960,985,1.0,{pal:CUB1,cub:1,blink:t>.35&&t<.47?1:0,tilt:.05})}),{fx:[['pop',0,-13]]});
 sh("It's 2012",POOL2,{fx:[['water',0,-22,1.8]]});
 sh('A waterhole',clip('30531389',17.5,{k0:1.0,k1:1.08}),{fx:[['water',0,-16,1.7]]});
 sh('A young orphan',clip('31739999',5,{k0:1.5,k1:1.66,x:.38,y:.72}),{fx:[['water',0,-20,1]]});
 sh('gets up',WANDER,{fx:[['steps',0,-20,1.8]]});
 sh('She has no',BEHIND,{bed:'tense',fx:[['breath',0,-18,2.2]]});
 sh('A tigress',SFACE,{fx:[['thud',.1,-9],['growl',.15,-12,1.1]]});
 sh('Low in the',LOW2,{fx:[['rustle',0,-15,1.3]]});
 sh('Ready to charge',(t,d,T)=>LOW2(t,d,T,{k:[2.0,2.5],cx:[1200,1220],cy:[790,810]}),{fx:[['growl',0,-12,1.2]]});
 sh('Then the grass',OPENS,{fx:[['rustle','the grass opens',-7,2]]});
 sh('A huge male',MALE,{fx:[['thud','male',-7],['growl',.2,-10,1.5]]});
 sh('And males can',(t,d,T)=>EYES(t,d,T,{k:[2.3,2.9]}),{fx:[['breath',0,-18,1.8]]});
 sh('But he walks',PAST,{bed:'dusk',fx:[['steps',0,-13,2.1]]});
 sh('Straight at',(t,d,T)=>{const x=lerp(250,610,clamp(t/1.5));FACE2(t,d,T,{k:[.94,1.04]},{x,w:t<1.5})},{fx:[['steps',0,-13,1.5],['growl',.5,-14,1.2]]});
 sh('For about ten',CLOCK,{bed:'tense',fx:[...[0,.14,.28,.42,.56,.7,.84,.98,1.12,1.26].map(x=>['tick',x,-17])]});
 sh('neither of',SPL,{fx:[['breath',0,-20,1.2]]});
 sh('She roars',ROAR,{fx:[['roar2','roars',-3,1.4],['roar','roars',-6,1.4]]});
 sh('And she backs',BACKS,{bed:'dusk',fx:[['steps',.1,-18,1.3]]});
 sh('He turns around',TURN,{fx:[['steps',0,-18,1.1]]});
 sh('and they walk',GO2,{fx:[['steps',0,-20,1.5]]});
 sh('People were there',WATCH,{fx:[['tick',.5,-16],['tick',.9,-16]]});
 sh('They call this',NAME,{fx:[['thud','Zalim',-9]]});
 sh('The cruel one',(t,d,T)=>{TWO(t,d,T,{zd:1.1});head2('"THE CRUEL','ONE"',A(t,.05,.25)*(1-A(T,at('So')-.15,.1)),385,'#ff5340','#ff5340',128,124)},{fx:[['thud',0,-10]]});
},
rival(){
 sh('Why did',LOOM3,{bed:'dusk',fx:[['growl',0,-10,2.2],['whoosh',.1,-20]]});
 sh('cubs live',KIDS,{fx:[['chuff',0,-18,.9]]});
 sh('His name',NAME,{fx:[['thud','Zalim',-9]]});
 sh('The cruel one',(t,d,T)=>{EYES(t,d,T,{cy:525,k:[2.2,2.5]});head2('"THE CRUEL','ONE"',A(t,.05,.25),375,'#ff5340','#ff5340',132,128)},{fx:[['thud',0,-9]]});
 sh('And this is',SUND,{fx:[['thud','Sundari',-9],['snarl','Sundari',-14,1]]});
 sh('She wanted',LAND,{bed:'dawn',fx:[['steps',0,-18,1.4]]});
 sh('She went after',AFTER,{bed:'dusk',fx:[['rustle',0,-15,1.4],['growl',.6,-14,1.3]]});
 sh('who walked with',GO2,{fx:[['steps',0,-20,1]]});
 sh('She was even',clip('30139743',8,{k0:1.0,k1:1.1,note:'FILE FOOTAGE · NOT SUNDARI'}),{fx:[['breath',0,-18,1]]});
 sh('fighting Zalim',FIGHT,{bed:'dawn',dt:-.1,fx:[['snarl',0,-8,1.4],['roar',.3,-9,1.2]]});
 sh('Then she vanished',VANISH,{bed:'dusk',fx:[['whoosh','vanished',-14]]});
 sh('More than a',(t,d,T)=>{TORCH(t,d,T,0);head2('100+','GUARDS',A(t,.2,.3),400,'#fff',YEL,190,110)},{bed:'night',fx:[['steps',0,-19,2.1]]});
 sh('They never found',(t,d,T)=>TORCH(t,d,T,1),{fx:[['tick',.15,-17],['tick',.4,-17],['tick',.65,-17],['tick',.9,-17]]});
 sh('And her three',ALONE,{bed:'dusk',fx:[['moan',0,-20,1.8]]});
 sh('in his part',WATCHED,{fx:[['growl',.1,-12,1.5]]});
 sh('These are the',SHADOW,{bed:'tense',fx:[['breath',0,-18,2.2]]});
 sh('Days go by',DAYS,{bed:'day',fx:[['whoosh',0,-18],['whoosh',.9,-20]]});
 sh("They're still",ALIVE,{fx:[['chuff',.1,-16,1.1]]});
 sh('One forest worker',WORKER,{bed:'dawn',fx:[['rustle',0,-20,1.2]]});
 sh('he saw Zalim',SIT2,{bed:'dusk',fx:[['chuff','the little',-15,1.4]]});
 sh('All three lived',ALL3,{bed:'day',fx:[['tick',.3,-12],['tick',.6,-12],['tick',.9,-12],['thud','second birthday',-13]]});
 sh('Nobody can ask',ASK,{bed:'dusk',fx:[['breath',0,-20,1.8]]});
 sh('So you tell',(t,d,T)=>LOOM3(t,d,T,{k:[1.3,1.5],cy:[460,410],zd:d}),{fx:[['whoosh',.2,-18]]});
}};
F[SID]();
