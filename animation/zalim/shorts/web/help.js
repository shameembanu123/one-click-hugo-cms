const C3=[{coat:'#ea9a4a',far:'#b96a2a'},{coat:'#f2a552',far:'#c47a32'},CUB2];
const TRI=(xs,y,s,o=[])=>xs.forEach((x,i)=>tiger(c,{x,y:y+(i%2)*22,s:s*(i==1?.88:1),cub:1,pal:C3[i],seed:31+i*2,t:NOW.T+i,gait:'stand',blink:blk(i*.9),...(o[i]||{})}));
const PM={coat:'#dd7c2b',far:'#a9581c'};