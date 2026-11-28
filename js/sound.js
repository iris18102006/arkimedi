let AC;const tone=(f,t,d,ty,g)=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),v=AC.createGain(),n=AC.currentTime+t;o.type=ty;o.frequency.value=f;v.gain.setValueAtTime(0,n);v.gain.linearRampToValueAtTime(g,n+.02);v.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(v);v.connect(AC.destination);o.start(n);o.stop(n+d+.05)}catch(e){}};
const sOk=()=>{tone(659,0,.18,'sine',.2);tone(988,.12,.32,'sine',.2)},sNo=()=>{tone(220,0,.25,'triangle',.22);tone(165,.15,.32,'triangle',.22)};
const sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const H=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('m9:'+s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const CH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
