/* Arkimedi: backend me Firebase (Authentication + Firestore).
   Aktivizohet vetëm kur js/firebase-config.js ka konfigurimin. */
(function () {
  if (!window.FIREBASE_CONFIG) return;
  const V = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let A, db, M, busy = false;

  const slug = s => s.trim().toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  // Firebase kërkon email; e ndërtojmë nga emri dhe mbiemri (nxënësi s'e sheh kurrë)
  const mail = (r, f, l) => r + '.' + slug(f) + '.' + slug(l) + '@arkimedi.app';

  async function enter(uid) {
    const { doc, getDoc, getDocs, collection, query, where } = M;
    const p = (await getDoc(doc(db, 'users', uid))).data();
    if (!p) return false;
    D.me = uid; D.users = [{ id: uid, ...p }]; D.quizzes = []; D.results = [];
    const base = ['classes', p.code];
    (await getDocs(collection(db, ...base, 'quizzes'))).forEach(d => D.quizzes.push(d.data()));
    const rc = collection(db, ...base, 'results');
    const rq = p.role === 't' ? rc : query(rc, where('u', '==', uid));
    (await getDocs(rq)).forEach(d => D.results.push(d.data()));
    if (p.role === 't') {
      const sq = query(collection(db, 'users'), where('code', '==', p.code), where('role', '==', 's'));
      (await getDocs(sq)).forEach(d => D.users.push({ id: d.id, ...d.data() }));
    }
    S.p = p.role === 't' ? 'th' : 'sh';
    return true;
  }

  async function init() {
    const [a, au, fs] = await Promise.all([
      import(V + 'firebase-app.js'), import(V + 'firebase-auth.js'), import(V + 'firebase-firestore.js')]);
    const app = a.initializeApp(window.FIREBASE_CONFIG);
    A = au.getAuth(app); db = fs.getFirestore(app); M = { ...au, ...fs };
    au.onAuthStateChanged(A, async u => {
      if (busy) return;
      if (!u) { D.me = null; S.p = 'auth'; render(); return; }
      try { await enter(u.uid); } catch (e) { console.error(e); }
      render();
    });
  }

  window.remoteAuth = async function () {
    const fn = $('#fn').value.trim(), ln = $('#ln').value.trim(), pw = $('#pw').value;
    const m = $('#msg'), rg = S.mode === 'up', role = S.role;
    if (!fn || !ln || pw.length < 6) { m.textContent = 'Plotëso emrin, mbiemrin dhe një fjalëkalim me të paktën 6 karaktere.'; return; }
    const { doc, getDoc, setDoc } = M; busy = true;
    try {
      if (!rg) {
        const c = await M.signInWithEmailAndPassword(A, mail(role, fn, ln), pw);
        await enter(c.user.uid);
      } else {
        let code;
        if (role === 's') {
          code = $('#cc').value.trim().toUpperCase();
          if (!(await getDoc(doc(db, 'classes', code))).exists()) { m.textContent = 'Ky kod klase nuk ekziston.'; busy = false; return; }
        }
        const c = await M.createUserWithEmailAndPassword(A, mail(role, fn, ln), pw), uid = c.user.uid;
        if (role === 't') code = Array.from({ length: 6 }, () => CH[Math.floor(Math.random() * CH.length)]).join('');
        await setDoc(doc(db, 'users', uid), { role, fn, ln, code, g: { xp: 0, st: {} } });
        if (role === 't') await setDoc(doc(db, 'classes', code), { teacher: uid });
        await enter(uid);
      }
    } catch (e) {
      console.error(e);
      const c = e.code || '';
      m.textContent = c.includes('email-already') ? 'Ky emër ekziston tashmë. Hyr, ose shto një numër pas mbiemrit.'
        : c.includes('weak') ? 'Fjalëkalimi është shumë i dobët.'
        : rg ? 'Diçka shkoi keq. Provo sërish.' : 'Emri ose fjalëkalimi nuk është i saktë.';
      busy = false; return;
    }
    busy = false; render();
  };

  window.HOOK = async function (t, o) {
    if (!db) return;
    const { doc, setDoc, updateDoc, deleteDoc, addDoc, collection, getDocs, query, where } = M;
    try {
      if (t === 'quiz') await setDoc(doc(db, 'classes', o.code, 'quizzes', o.id), o);
      else if (t === 'result') await addDoc(collection(db, 'classes', o.c, 'results'), o);
      else if (t === 'user') await updateDoc(doc(db, 'users', o.id), { g: o.g });
      else if (t === 'delquiz') {
        const code = me().code;
        await deleteDoc(doc(db, 'classes', code, 'quizzes', o));
        const rs = await getDocs(query(collection(db, 'classes', code, 'results'), where('q', '==', o)));
        rs.forEach(d => deleteDoc(d.ref));
      } else if (t === 'logout') await M.signOut(A);
    } catch (e) { console.error(e); }
  };

  window.addEventListener('load', () => init().catch(e => console.error(e)));
})();
