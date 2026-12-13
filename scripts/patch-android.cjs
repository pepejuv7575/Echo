// Ajoute les permissions micro dans le manifeste Android (nécessaires à l'accordeur).
// Lancé automatiquement par "npm run android:init" et "npm run android:sync".
const fs = require('fs');
const path = require('path');

const manifest = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');

if (!fs.existsSync(manifest)) {
  console.log('[patch-android] Pas encore de dossier android/ : lancez d\'abord "npm run android:init".');
  process.exit(0);
}

let xml = fs.readFileSync(manifest, 'utf8');
const perms = [
  'android.permission.RECORD_AUDIO',
  'android.permission.MODIFY_AUDIO_SETTINGS'
];

let added = 0;
for (const p of perms) {
  if (!xml.includes(`android:name="${p}"`)) {
    xml = xml.replace('</manifest>', `    <uses-permission android:name="${p}" />\n</manifest>`);
    added++;
  }
}

if (added > 0) {
  fs.writeFileSync(manifest, xml, 'utf8');
  console.log(`[patch-android] ${added} permission(s) micro ajoutée(s) au manifeste.`);
} else {
  console.log('[patch-android] Permissions micro déjà présentes.');
}
