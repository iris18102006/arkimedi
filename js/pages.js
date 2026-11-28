let S={p:'auth',role:'s',mode:'in'},Z=null,NB=0,G=null;
const me=()=>D.users.find(u=>u.id===D.me);
if(me())S.p=me().role==='t'?'th':'sh';
