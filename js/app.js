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
