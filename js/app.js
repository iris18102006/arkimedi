function render(){const u=me(),th=document.documentElement.dataset.theme;
$('#root').innerHTML=`<header><div class="brand"><svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 28V6l24 22z" fill="var(--acc)"/><path d="M4 20h8v8" fill="none" stroke="var(--bg)" stroke-width="2.5"/></svg>Arkimedi</div><div><button class="lnk" data-a="theme" aria-label="Ndrysho temën">${ic(th==='dark'?'sun':'moon')}</button>${u?`<button class="lnk" data-a="out" aria-label="Dil">${ic('out')}</button>`:''}</div></header>${u&&!['play','lvl','lend'].includes(S.p)?tabs(u):''}<main class="wrap">${({auth:pAuth,th:pTh,newq:pNew,st:pSt,sh:pSh,play:pPlay,end:pEnd,game:pGame,lvl:pLvl,lend:pLEnd,calc:pCalc})[S.p](u)}</main>`;window.scrollTo(0,0)}
function start(id){const qs=id==='b'?BQ:(D.quizzes.find(q=>q.id===id)||{}).qs;if(!qs)return;Z={id,t:qs.map((q,i)=>({...q,i,ord:sh(q.o.map((_,k)=>k))})),i:0,s:0,w:[],d:0};S.p='play';render()}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v,u=me();
if(a==='gstart')gLevel(+v);
else if(a==='gans')gAns(+v);
else if(a==='gnext')gNext();
else if(a==='ck')calcKey(v);
else if(a==='auth'&&window.API_REMOTE)remoteAuth();
else if(a==='theme'){D.th=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=D.th;save();render()}
else if(a==='out'){D.me=null;save();window.HOOK&&HOOK('logout');S={p:'auth',role:'s',mode:'in'};render()}
else if(a==='role'){S.role=v;render()}
else if(a==='mode'){S.mode=S.mode==='in'?'up':'in';render()}
else if(a==='go'){S.p=v;render()}
else if(a==='newq'){S.p='newq';render()}
else if(a==='addq')$('#ql').insertAdjacentHTML('beforeend',blk());
else if(a==='delq'){if(document.querySelectorAll('.qb').length>1)b.closest('.qb').remove()}
else if(a==='stats'){S.q=v;S.p='st';render()}
else if(a==='del'){if(S.del===v){D.quizzes=D.quizzes.filter(q=>q.id!==v);D.results=D.results.filter(r=>r.q!==v);S.del=null;save();window.HOOK&&HOOK('delquiz',v)}else S.del=v;render()}
else if(a==='start')start(v);
else if(a==='saveq'){const t=$('#qt0').value.trim(),qs=[...document.querySelectorAll('.qb')].map(f=>{const c=f.querySelector('input[type=radio]:checked');return{q:f.querySelector('.qt').value.trim(),o:[...f.querySelectorAll('.oo')].map(x=>x.value.trim()),a:+(c?c.value:0)}});
 if(!t||qs.some(x=>!x.q||x.o.some(y=>!y))){$('#msg').textContent='Shkruaj titullin dhe plotëso çdo pyetje dhe çdo opsion.';return}
 const nq={id:'q'+Date.now().toString(36),code:u.code,t,qs};D.quizzes.push(nq);save();window.HOOK&&HOOK('quiz',nq);S.p='th';render()}
else if(a==='ans'){if(Z.d)return;Z.d=1;const q=Z.t[Z.i],k=+v,ok=k===q.a;
 if(ok){Z.s++;sOk()}else{Z.w.push(q.i);sNo()}
 document.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.v===q.a)x.classList.add('good');else if(+x.dataset.v===k)x.classList.add('bad')});
 $('#fb').innerHTML=`<div class="fb"><b>${ok?'Saktë!':'Jo ende. Përgjigja e saktë: '+esc(q.o[q.a])}</b>${q.e?'<br>'+esc(q.e):''}</div><button class="btn" data-a="next">${Z.i+1<Z.t.length?'Vazhdo':'Shiko rezultatin'}</button>`}
else if(a==='next'){if(Z.i+1<Z.t.length){Z.i++;Z.d=0}else{const rr={q:Z.id,c:u.code,u:u.id,n:u.fn+' '+u.ln,s:Z.s,t:Z.t.length,w:Z.w};D.results.push(rr);save();window.HOOK&&HOOK('result',rr);S.p='end'}render()}
else if(a==='auth'){const fn=$('#fn').value.trim(),ln=$('#ln').value.trim(),pw=$('#pw').value,m=$('#msg'),k=x=>x.toLowerCase();
 if(!fn||!ln||pw.length<4){m.textContent='Plotëso emrin, mbiemrin dhe një fjalëkalim me të paktën 4 karaktere.';return}
 const h=await H(pw);let x=D.users.find(y=>y.role===S.role&&k(y.fn)===k(fn)&&k(y.ln)===k(ln));
 if(S.mode==='in'){if(!x||x.h!==h){m.textContent='Emri ose fjalëkalimi nuk është i saktë.';return}}
 else{if(x){m.textContent='Ky emër ekziston tashmë. Hyr në llogarinë tënde.';return}
  let code;if(S.role==='s'){code=$('#cc').value.trim().toUpperCase();if(!D.users.some(y=>y.role==='t'&&y.code===code)){m.textContent='Ky kod klase nuk ekziston në këtë pajisje.';return}}
  else do{code=Array.from({length:6},()=>CH[Math.floor(Math.random()*CH.length)]).join('')}while(D.users.some(y=>y.code===code));
  x={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),role:S.role,fn,ln,h,code};D.users.push(x)}
 D.me=x.id;save();S.p=x.role==='t'?'th':'sh';render()}
});
render();
