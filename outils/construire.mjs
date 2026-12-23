// Construit le site : trois paquets séparés, numéros de version et service worker
import e from 'esbuild';import fs from 'fs';import c from 'crypto';
const h=f=>c.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0,8);
const o={bundle:true,minify:true,target:'es2022',loader:{'.png':'dataurl','.webp':'dataurl'},legalComments:'none',format:'iife'};
await Promise.all([e.build({...o,entryPoints:['src/scene3d.js'],globalName:'ElitisScene',outfile:'docs/js/scene.js'}),e.build({...o,entryPoints:['src/pdf.js'],globalName:'ElitisPDF',outfile:'docs/js/pdf.js'})]);
const S='js/scene.js?v='+h('docs/js/scene.js'),P='js/pdf.js?v='+h('docs/js/pdf.js');
fs.writeFileSync('src/fichiers.js',`// Écrit par outils/construire.mjs\nexport const FICHIERS = { scene: '${S}', pdf: '${P}' };\n`);
await e.build({...o,entryPoints:['src/app.js'],outfile:'docs/js/app.js'});
const A='js/app.js?v='+h('docs/js/app.js'),C='css/style.css?v='+h('docs/css/style.css');
let t=fs.readFileSync('docs/index.html','utf8').replace(/js\/app\.js(\?v=\w+)?/,A).replace(/css\/style\.css(\?v=\w+)?/,C);fs.writeFileSync('docs/index.html',t);
const base=['./',C,A,'fonts/archivo-latin-wdth-italic.woff2','fonts/archivo-latin-wdth-normal.woff2','img/logo-clair.webp','img/gazelle.webp','img/icone.png','img/logo.webp','img/memorial-640.webp'];
const v=c.createHash('sha256').update(t+base.map(f=>f==='./'?'':h('docs/'+f.split('?')[0])).join()+S+P+fs.readFileSync('src/sw.js')).digest('hex').slice(0,10);
fs.writeFileSync('docs/sw.js',fs.readFileSync('src/sw.js','utf8').replace('__VERSION__',v).replace('__BASE__',JSON.stringify(base)).replace('__PDF__',P).replace('__IMAGES__',c.createHash('sha256').update(fs.readdirSync('docs/img',{recursive:true}).sort().map(f=>f+fs.statSync('docs/img/'+f).size).join()).digest('hex').slice(0,8)));
for(const f of ['app','scene','pdf'])console.log(f,(fs.statSync(`docs/js/${f}.js`).size/1024).toFixed(0)+' Ko');
