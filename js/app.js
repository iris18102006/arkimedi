function render(){const u=me(),th=document.documentElement.dataset.theme;
$('#root').innerHTML=`<header><div class="brand"><svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 28V6l24 22z" fill="var(--acc)"/><path d="M4 20h8v8" fill="none" stroke="var(--bg)" stroke-width="2.5"/></svg>Arkimedi</div><div><button class="lnk" data-a="theme" aria-label="Ndrysho temën">${ic(th==='dark'?'sun':'moon')}</button>${u?`<button class="lnk" data-a="out" aria-label="Dil">${ic('out')}</button>`:''}</div></header>${u&&!['play','lvl','lend'].includes(S.p)?tabs(u):''}<main class="wrap">${({auth:pAuth,th:pTh,newq:pNew,st:pSt,sh:pSh,play:pPlay,end:pEnd,game:pGame,lvl:pLvl,lend:pLEnd,calc:pCalc})[S.p](u)}</main>`;window.scrollTo(0,0)}
function start(id){const qs=id==='b'?BQ:(D.quizzes.find(q=>q.id===id)||{}).qs;if(!qs)return;Z={id,t:qs.map((q,i)=>({...q,i,ord:sh(q.o.map((_,k)=>k))})),i:0,s:0,w:[],d:0};S.p='play';render()}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v,u=me();
if(a==='gstart')gLevel(+v);
else if(a==='gans')gAns(+v);
