/* Arkimedi: backend me Firebase (Authentication + Firestore).
   Aktivizohet vetëm kur js/firebase-config.js ka konfigurimin. */
(function () {
  if (!window.FIREBASE_CONFIG) return;
  const V = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let A, db, M, busy = false;

  const slug = s => s.trim().toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
