const path = require('node:path');

function loadPlaywright() {
  try { return require('playwright'); }
  catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
    try { return require(path.resolve(path.dirname(process.execPath), '../node_modules/playwright')); }
    catch { throw Error('Playwright is missing. Run npm install inside creative-pipeline, then retry.'); }
  }
}

module.exports = loadPlaywright();
