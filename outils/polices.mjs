// Allège les polices : lettres du français et graisses réellement utilisées
import s from 'subset-font';import fs from 'fs';
let t='';for(let i=32;i<127;i++)t+=String.fromCharCode(i);for(let i=160;i<256;i++)t+=String.fromCharCode(i);t+='ŒœŸŽž–—‘’“”„•…‹›€←→↑↓×−\u202f\u2009ɛƐɔƆŋŊ';
for(const n of ['normal','italic']){const f=`node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-${n}.woff2`;const b=await s(fs.readFileSync(f),t,{targetFormat:'woff2',variationAxes:{wdth:n==='italic'?{min:112,max:118}:{min:100,max:118},wght:n==='italic'?{min:600,max:800}:{min:400,max:800}}});fs.writeFileSync(`docs/fonts/archivo-latin-wdth-${n}.woff2`,b);console.log(n,fs.statSync(f).size,'->',b.length)}
