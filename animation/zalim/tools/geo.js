// coastline only: no political borders are drawn
const fs=require('fs'),B=__dirname+'/../dl/wa/';const tj=require(B+'tc/package/dist/topojson-client.js');const w=JSON.parse(fs.readFileSync(B+'package/land-50m.json'));
const g=tj.feature(w,w.objects.land);const K=36,lon0=79,lat0=22,m=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180/Math.PI;const P=([x,y])=>[+(960+(x-lon0)*K).toFixed(1),+(540-(m(Math.min(y,80))-m(lat0))*K).toFixed(1)];
const R=[];(g.features||[g]).forEach(f=>{const G=f.geometry,ps=G.type==='Polygon'?[G.coordinates]:G.coordinates;ps.forEach(p=>p.forEach(r=>{if(r.some(([x,y])=>x>45&&x<115&&y>-12&&y<50)){const q=r.map(P);R.push(q)}}))});
fs.writeFileSync(__dirname+'/../smp/web/geo.js','window.INDIA='+JSON.stringify(R)+';window.RTP='+JSON.stringify(P([76.5,26.02]))+';');console.log(R.length,P([76.5,26.02]))
