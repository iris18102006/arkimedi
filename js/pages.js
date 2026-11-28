let S={p:'auth',role:'s',mode:'in'},Z=null,NB=0,G=null;
const me=()=>D.users.find(u=>u.id===D.me);
if(me())S.p=me().role==='t'?'th':'sh';
const quizzes=u=>D.quizzes.filter(q=>q.code===u.code);
const blk=()=>{const i=NB++;return `<fieldset class="qb"><legend>Pyetje</legend><label>Teksti i pyetjes<textarea class="qt" rows="2"></textarea></label><p class="note">Zgjidh rrethin pranë përgjigjes së saktë.</p>${[0,1,2,3].map(k=>`<div class="oprow"><input type="radio" name="c${i}" value="${k}" ${k?'':'checked'} aria-label="Përgjigja e saktë: opsioni ${k+1}"><input class="oo" placeholder="Opsioni ${k+1}" aria-label="Opsioni ${k+1}"></div>`).join('')}<button class="lnk" data-a="delq">${ic('trash')}Hiq pyetjen</button></fieldset>`};
function pAuth(){const rg=S.mode==='up',st=S.role==='s';return `<h1>${rg?'Hap një llogari':'Mirë se erdhe'}</h1>
<div class="seg">${[['s','Nxënës'],['t','Mësues']].map(([k,l])=>`<button data-a="role" data-v="${k}" class="${S.role===k?'on':''}">${l}</button>`).join('')}</div>
<div class="card"><label>Emri<input id="fn" autocomplete="given-name"></label><label>Mbiemri<input id="ln" autocomplete="family-name"></label><label>Fjalëkalimi<input id="pw" type="password" autocomplete="${rg?'new-password':'current-password'}"></label>${rg&&st?'<label>Kodi i klasës<input id="cc" maxlength="6" autocapitalize="characters"></label>':''}<p id="msg" class="msg" role="alert"></p><button class="btn" data-a="auth">${rg?'Regjistrohu':'Hyr'}</button><br><button class="lnk" data-a="mode">${rg?'Ke llogari? Hyr':'Nuk ke llogari? Regjistrohu'}</button></div>
