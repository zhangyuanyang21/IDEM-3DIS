(function(){
const $=s=>document.getElementById(s),C={orig:'#0d9e94',new:'#ec8a1c',unseen:'#a9afb7'},B={orig:'#07706a',new:'#9a5205',unseen:'#5d6470'};
const F=SEQ.frames,A=70,Z=400,pos=k=>(k-A)/(Z-A)*100,img={};
const load=n=>img[n]||(img[n]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='static/seq/'+n+'.webp'}));
const SAY=[[70,'It stands on the dining table.'],[100,'It is picked up. Both maps move it along.'],[120,'It is carried out of view.'],[130,'It reappears in the hand. Both maps take it for a new object.'],[200,'It is put down on the coffee table, 4.8 m away.'],[210,'IDEM links the new instance to the original one.'],[250,'The baseline keeps a new identity to the end.']];
const TAG={orig:'original identity',new:'new identity',unseen:'out of view'};
for(const t of 'LN'){const r=$('r'+t);F.slice(0,-1).forEach(f=>{const i=document.createElement('i');i.style.background=C[f[t].s];r.append(i)})}
[[92,'picked up'],[130,'back in view',1],[198,'put down',1]].forEach(([k,s,o])=>{const e=document.createElement('span');e.textContent=s;if(o)e.className='opt';e.style.left=pos(k)+'%';if(k===198){e.style.transform='translateX(-100%)';e.style.borderLeft=0;e.style.borderRight='1.5px solid #a9afb7';e.style.padding='0 7px 0 0'}$('ev').append(e)});
{const e=document.createElement('span');e.textContent='IDEM corrects the identity';e.style.left=pos(210)+'%';e.style.color=B.orig;e.style.fontWeight=600;e.style.borderColor=C.orig;$('ev').append(e)}
let cur=-1,tok=0;
const ring=(x,y,r,c,d)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="${d?0:9}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="5"${d?' stroke-dasharray="9 7"':''}/>`;
async function show(k){
  if(k===cur)return;cur=k;const me=++tok,f=F[(k-A)/10],names=['r'+k,'L'+k,'N'+k];for(const t of 'LN')names.push(f[t].s==='unseen'?null:t+'z'+k);
  $('t').value=k;$('t').setAttribute('aria-valuetext','frame '+k);$('ph').style.left=pos(k)+'%';
  for(const t of 'LN')[...$('r'+t).children].forEach((e,i)=>e.classList.toggle('on',A+i*10<k));
  const s=SAY.filter(x=>x[0]<=k).pop()[1];if($('say').textContent!==s)$('say').textContent=s;
  const im=await Promise.all(names.map(n=>n?load(n):null));if(me!==tok)return;
  const dr=(c,i)=>{if(i)$(c).getContext('2d').drawImage(i,0,0,$(c).width,$(c).height)};dr('cr',im[0]);dr('cL',im[1]);dr('cN',im[2]);
  ['L','N'].forEach((t,i)=>{const m=f[t],z=im[3+i],l=$('l'+t),tg=$('t'+t);l.style.opacity=z?1:0;l.style.setProperty('--c',C[m.s]);dr('l'+t,z);
    const far=Math.hypot(m.xy[0]-SEQ.old[0],m.xy[1]-SEQ.old[1])>40;
    $('s'+t).innerHTML=(far?ring(SEQ.old[0],SEQ.old[1],30,'#22262d',1):'')+(m.s==='unseen'?'':ring(m.xy[0],m.xy[1],30,C[m.s]));
    tg.style.setProperty('--b',B[m.s]);tg.textContent=k>=210?(m.s==='orig'?'original identity, restored':'new identity, old one lost'):TAG[m.s]});
}
let timer=null;
const stop=()=>{clearTimeout(timer);timer=null;$('play').textContent=cur>=Z?'Replay':'Play'};
const step=()=>{if(cur>=Z){stop();return}show(cur+10);timer=setTimeout(step,cur===130||cur===200?1500:cur===210?2600:cur===100||cur===120?1100:cur>=250?160:430)};
const play=()=>{if(cur>=Z)show(A);$('play').textContent='Pause';timer=setTimeout(step,500)};
$('play').onclick=()=>timer?stop():play();
$('t').addEventListener('input',e=>{stop();show(+e.target.value);stop()});
show(A);
addEventListener('load',()=>F.forEach(f=>{load('r'+f.k);for(const t of 'LN'){load(t+f.k);if(f[t].s!=='unseen')load(t+'z'+f.k)}}));
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();if(cur===A&&!timer)play()}},{threshold:.75});o.observe(document.querySelector('.panes'))}

const w=$('wipe');w.querySelector('input').addEventListener('input',e=>w.style.setProperty('--x',e.target.value+'%'));

const G=[['adt','Chair, moved 1.2 m',1100,700,687.8,228.4,'ghost, chair missed'],['syn','Basket, 2.7 m',1100,700,385.3,164.5,'ghost, new identity'],['cl','Cloth, 1.9 m',1080,900,570.7,724.6,'ghost, cloth missed'],['a136','Cereal box, 0.3 m',1080,900,442,417.3,'ghost, new identity'],['a100','Flask, 0.25 m',1080,900,606.1,434.2,'ghost, new identity']];
function gal(i){const[g,,W,H,x,y,s]=G[i];[...$('pick').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  $('tri').innerHTML=[['stream3d','Stream3D',s,'bad'],['hybrid','Geometry-first hybrid','new identity','new'],['ours','IDEM','same identity','same']].map(([m,n,t,c])=>`<figure><div><img src="static/img/${g}_${m}.webp" width="${W}" height="${H}" alt="${n}: ${t}"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><circle cx="${x}" cy="${y}" r="62" fill="none" stroke="#22262d" stroke-width="4" stroke-dasharray="13 9"/></svg></div><figcaption><b>${n}</b><span class="${c}">${t}</span></figcaption></figure>`).join('')}
G.forEach((g,i)=>{const b=document.createElement('button');b.type='button';b.textContent=g[1];b.onclick=()=>gal(i);$('pick').append(b)});gal(0);

const R={cf:[['ESAM-E',.015,.071,null,.101,null],['OnlineAnySeg<sup>a</sup>',.040,.058,null,.245,null],['Stream3D',.046,.089,null,.203,null],['IGGT4D tracking',.101,.397,.059,.095,1023],['SAM 2 tracking',.115,.421,.071,.102,507],['DualMap<sup>b</sup>',.257,.229,null,.350,null],['Learned everywhere',.225,.462,.082,.204,1444],['Geometry-first hybrid',.243,.483,.079,.194,394],['IDEM (ours)',.270,.527,.192,.302,1.1]],
gt:[['OnlineAnySeg<sup>a</sup>',.267,.147,null,.624,null],['Stream3D',.268,.175,null,.419,null],['IGGT4D tracking',.589,.514,.067,.274,375],['SAM 2 tracking',.639,.551,.098,.375,179],['Learned everywhere',.667,.575,.130,.327,772],['Geometry-first hybrid',.685,.608,.098,.466,252],['IDEM (ours)',.707,.683,.291,.675,1.2]]};
function tab(m){const r=R[m],best=[1,2,3,4,5].map(c=>{const v=r.map(x=>x[c]).filter(x=>x!==null);return c===5?Math.min(...v):Math.max(...v)}),pc=v=>(v*100).toFixed(1)+'%';
  $('tb').innerHTML=r.map((x,i)=>{const b=c=>x[c]===best[c-1]?' best':'',n=(c,f)=>x[c]===null?'–':f(x[c]);
   return `<tr class="${i===r.length-1?'us':''}"><td>${x[0]}</td><td class="${b(1)}">${n(1,v=>v.toFixed(3))}</td><td class="${b(2)}">${n(2,pc)}</td><td class="id${b(3)}"><span>${x[3]===null?'<i style="width:0"></i>–':`<i style="width:${x[3]/.3*100}%"></i>${pc(x[3])}`}</span></td><td class="${b(4)}">${n(4,v=>v.toFixed(3))}</td><td class="${b(5)}">${n(5,v=>v.toLocaleString('en-US'))}</td></tr>`}).join('')}
document.querySelectorAll('[name=mk]').forEach(e=>e.onchange=()=>tab(e.value));tab('cf');
{const v=document.querySelector('.vid video'),go=t=>{const b=$('vp');if(b)b.remove();v.controls=true;if(t!==undefined){const s=()=>{v.currentTime=t};v.readyState?s():v.addEventListener('loadedmetadata',s,{once:true})}v.play()};
$('vp').onclick=()=>{go();v.focus()};
const ch=[...$('chap').children];ch.forEach(b=>b.onclick=()=>go(+b.dataset.t));
v.addEventListener('timeupdate',()=>{let k=-1;ch.forEach((b,i)=>{if(v.currentTime>=b.dataset.t-.6)k=i});ch.forEach((b,i)=>b.setAttribute('aria-pressed',i===k))})}
$('copy').onclick=async e=>{const t=$('bib').textContent;try{await navigator.clipboard.writeText(t);e.target.textContent='Copied'}catch(_){const s=getSelection(),g=document.createRange();g.selectNodeContents($('bib'));s.removeAllRanges();s.addRange(g);e.target.textContent='Selected, press Ctrl+C'}setTimeout(()=>e.target.textContent='Copy BibTeX',2000)};
})();
