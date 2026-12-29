const assert = require('node:assert/strict');
const { getBulbState } = require('../src/app.js');

// 1. Alle alemman rajan -> vihreä
const cheapNegative = getBulbState(-2.5, 5.0, 15.0);
assert.equal(cheapNegative.key, 'green');
assert.equal(cheapNegative.hex, '#22C55E');
assert.equal(cheapNegative.rgbText, 'RGB(34, 197, 94)');

const cheapPositive = getBulbState(4.9, 5.0, 15.0);
assert.equal(cheapPositive.key, 'green');

// 2. Rajojen välissä (sisältäen rajat) -> keltainen
const atLowBoundary = getBulbState(5.0, 5.0, 15.0);
assert.equal(atLowBoundary.key, 'yellow');
assert.equal(atLowBoundary.hex, '#EAB308');
assert.equal(atLowBoundary.rgbText, 'RGB(234, 179, 8)');

const midPrice = getBulbState(10.0, 5.0, 15.0);
assert.equal(midPrice.key, 'yellow');

const atHighBoundary = getBulbState(15.0, 5.0, 15.0);
assert.equal(atHighBoundary.key, 'yellow');

// 3. Yli ylemmän rajan -> punainen
const expensive = getBulbState(15.1, 5.0, 15.0);
assert.equal(expensive.key, 'red');
assert.equal(expensive.hex, '#EF4444');
assert.equal(expensive.rgbText, 'RGB(239, 68, 68)');

console.log('Kaikki hinta -> väri -testit läpäisty!');
