const fs = require('fs');
let s = fs.readFileSync('src/pages/Home.jsx', 'utf8');

const canvases = ['particleCanvas', 'liveWatchCanvas', 'gearCanvas', 'waveCanvas', 'floatWatchCanvas', 'nlCanvas'];
let i = 0;

s = s.replace(/const\s+=\s*document\.getElementById\(\);\s*if\s*\(!\)\s*return;\s*const\s+=\s*\.getContext\('2d'\);/g, () => {
    const id = canvases[i++];
    return `const canvas = document.getElementById('${id}');\n    if (!canvas) return;\n    const ctx = canvas.getContext('2d');`;
});

fs.writeFileSync('src/pages/Home.jsx', s);
console.log('Fixed syntax errors');
