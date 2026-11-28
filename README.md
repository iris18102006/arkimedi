# Arkimedi

Aplikacion matematike për klasën e 9: loja e matematikanëve (nivele, jetë, yje, XP),
quizet e mësuesit, statistikat për klasën dhe një llogaritës.

## Si funksionon
- Pa Firebase (`js/firebase-config.js` ka `null`): gjithçka ruhet vetëm në shfletues.
- Me Firebase: llogaritë, klasat, quizet dhe rezultatet ruhen online (Authentication + Firestore).

## Nisja lokale
```
python3 -m http.server 8000
```
Hape `http://localhost:8000`.
