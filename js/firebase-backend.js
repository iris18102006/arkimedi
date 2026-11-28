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

