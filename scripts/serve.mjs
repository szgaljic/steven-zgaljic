import {createServer} from 'node:http';
import {readdirSync, readFileSync} from 'node:fs';
import {extname} from 'node:path';

const types = {
  '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript',
  '.png':'image/png', '.webp':'image/webp', '.jpg':'image/jpeg', '.svg':'image/svg+xml',
  '.woff':'font/woff', '.pdf':'application/pdf', '.xml':'application/xml'
};
const files = new Map();
for (const file of readdirSync('dist', {recursive:true, withFileTypes:true})) {
  if (!file.isFile()) continue;
  const path = file.parentPath + '/' + file.name;
  const url = path.replaceAll('\\','/').replace(/^dist/, '');
  files.set(url, path);
  if (file.name === 'index.html') files.set(url.slice(0, -10), path);
}
createServer((req,res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const file = files.get(path);
  res.writeHead(file ? 200 : 404, {
    'Content-Type': file ? types[extname(file)] || 'text/plain' : types['.html']
  });
  res.end(readFileSync(file || 'dist/404.html'));
}).listen(8080, '127.0.0.1', () => console.log('http://127.0.0.1:8080/'));
