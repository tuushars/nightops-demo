import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {median} from './src/value.js';
if(process.argv[2]==='test') {
  const input=[10,-3,1]; assert.equal(median(input),1);assert.deepEqual(input,[10,-3,1]);
  assert.equal(median([8,2]),5);assert.equal(median([42]),42);
  for(const invalid of [[],null,[NaN],[Infinity],['1']]) assert.throws(()=>median(invalid),TypeError);
}
else assert.doesNotMatch(readFileSync(new URL('./src/value.js',import.meta.url),'utf8'),/;;/);
