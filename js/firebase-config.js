// Ngjit këtu konfigurimin nga Firebase (Project settings > Your apps > Web app).
// Lëre null për modalitetin lokal (pa Firebase, të dhënat ruhen vetëm në shfletues).
window.FIREBASE_CONFIG = null;
/* Shembull:
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "emri-yt.firebaseapp.com",
  projectId: "emri-yt",
  storageBucket: "emri-yt.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
*/
window.API_REMOTE = !!window.FIREBASE_CONFIG;
