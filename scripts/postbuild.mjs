import { copyFile } from 'node:fs/promises'

await copyFile('dist/index.html', 'dist/404.html')
console.log('Copied dist/index.html to dist/404.html for GitHub Pages SPA fallback.')
