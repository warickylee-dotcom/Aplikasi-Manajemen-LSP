/* mulai.js - Menyalakan aplikasi. Logika demo hanya dimuat bila alamat server belum diisi. */
'use strict';
(DEMO ? ['Config', 'LogikaInti', 'LogikaMaster', 'LogikaAsesi', 'LogikaUji', 'LogikaPantau', '../demo'].reduce(function (p, f) { return p.then(function () { return skrip('js/demo/' + f + '.js'); }); }, Promise.resolve()).then(function () { Demo.siap(); if (PRATINJAU === 'contoh') siapContoh(); }) : Promise.resolve()).then(mulaiAplikasi);
