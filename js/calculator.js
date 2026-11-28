let CE='';
function pCalc(){const k=['C','(',')','⌫','7','8','9','÷','4','5','6','×','1','2','3','−','0',',','^','+','√('];
return `<h1>Llogaritësi</h1><div class="card disp"><small id="cx">${CE?esc(CE):'&nbsp;'}</small><output id="cr">0</output></div><div class="keys">${k.map(x=>`<button data-a="ck" data-v="${x}" class="${'÷×−+^'.includes(x)?'op':''}">${x}</button>`).join('')}<button data-a="ck" data-v="=" class="op wide">=</button></div>`}
function ev(s){const t=s.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/,/g,'.');let p=0;const pk=()=>t[p];
function num(){const m=/^\d*\.?\d+/.exec(t.slice(p));if(!m)throw 0;p+=m[0].length;return +m[0]}
function atom(){if(pk()==='-'){p++;return -atom()}if(pk()==='√'){p++;return Math.sqrt(atom())}if(pk()==='('){p++;const v=add();if(pk()!==')')throw 0;p++;return v}return num()}
function pow(){const b=atom();if(pk()==='^'){p++;return Math.pow(b,pow())}return b}
function mul(){let v=pow();while(pk()==='*'||pk()==='/'){const o=t[p++],r=pow();v=o==='*'?v*r:v/r}return v}
function add(){let v=mul();while(pk()==='+'||pk()==='-'){const o=t[p++],r=mul();v=o==='+'?v+r:v-r}return v}
try{const v=add();return p===t.length&&isFinite(v)?+v.toPrecision(12):null}catch(e){return null}}
function calcKey(k){if(k==='C'){CE='';$('#cr').textContent='0'}else if(k==='⌫')CE=CE.slice(0,-1);
else if(k==='='){const v=ev(CE);$('#cr').textContent=v===null?'Gabim':String(v).replace('.',',');return}else CE+=k;
$('#cx').innerHTML=CE?esc(CE):'&nbsp;'}
