// Start SevaPath: `node server.js` (build first with `node build.mjs` if dist/ is missing)
process.env.SEVAPATH_ROOT = process.env.SEVAPATH_ROOT || __dirname;
require('./dist/server.cjs');
