let CE='';
function pCalc(){const k=['C','(',')','⌫','7','8','9','÷','4','5','6','×','1','2','3','−','0',',','^','+','√('];
return `<h1>Llogaritësi</h1><div class="card disp"><small id="cx">${CE?esc(CE):'&nbsp;'}</small><output id="cr">0</output></div><div class="keys">${k.map(x=>`<button data-a="ck" data-v="${x}" class="${'÷×−+^'.includes(x)?'op':''}">${x}</button>`).join('')}<button data-a="ck" data-v="=" class="op wide">=</button></div>`}
