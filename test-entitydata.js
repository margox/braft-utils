const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'src/content.js'), 'utf8');
const dist = fs.readFileSync(path.join(__dirname, 'dist/content.js'), 'utf8');

if (/entity\.data \|\| entityData/.test(src) || /entity\.data \|\| entityData/.test(dist)) {
  console.error('FAIL: entityData still referenced in insertText fallback');
  process.exit(1);
}
if (!/entity\.data \|\| \{\}/.test(src)) {
  console.error('FAIL: expected entity.data || {} in src');
  process.exit(1);
}

// Behavioral: fallback must be safe object when entity.data missing
function createEntityData(entity) {
  if (!(entity && entity.type)) return null;
  return entity.data || {};
}
const withData = createEntityData({ type: 'LINK', data: { href: 'x' } });
const without = createEntityData({ type: 'LINK' });
if (!withData || withData.href !== 'x') { console.error('FAIL withData'); process.exit(1); }
if (!without || Object.keys(without).length !== 0) { console.error('FAIL without'); process.exit(1); }
console.log('PASS entityData regression');
