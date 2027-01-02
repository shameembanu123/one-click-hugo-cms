// node frames.js outdir fps a b | node frames.js outdir list t1,t2,...
const{chromium}=require('playwright'),fs=require('fs');const[,,out,mode,a,b]=process.argv;(async()=>{fs.mkdirSync(out,{recursive:true});const br=await chromium.launch({args:['--allow-file-access-from-files']}),p=await br.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));
await p.goto('file://'+__dirname+'/../smp/web/index.html');await p.evaluate(()=>window.ready);
const shot=async(t,f)=>{const d=await p.evaluate(async t=>{await prep(t);frame(t);return c.canvas.toDataURL('image/jpeg',.94)},t);fs.writeFileSync(f,Buffer.from(d.slice(23),'base64'))};
if(mode==='list'){for(const t of a.split(','))await shot(+t,`${out}/${(+t).toFixed(2).padStart(5,'0')}.jpg`)}else{const fps=+mode;for(let i=+a;i<+b;i++)await shot(i/fps,`${out}/${String(i).padStart(5,'0')}.jpg`)}await br.close()})()
