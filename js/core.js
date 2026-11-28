const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let D;try{D=JSON.parse(localStorage.getItem('mat9k'))}catch(e){}
D=D||{};D.users=D.users||[];D.quizzes=D.quizzes||[];D.results=D.results||[];
const save=()=>{try{localStorage.setItem('mat9k',JSON.stringify(window.API_REMOTE?{th:D.th}:D))}catch(e){}};
document.documentElement.dataset.theme=D.th||'dark';
