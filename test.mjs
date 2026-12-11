import assert from 'node:assert/strict';import {readMath} from './reader.mjs';
const e=(localName,...parts)=>({localName,children:parts.filter(p=>typeof p==='object'),textContent:parts.map(p=>typeof p==='object'?p.textContent:p).join('')});
const mi=s=>e('mi',s),mo=s=>e('mo',s),mn=s=>e('mn',s);
assert.equal(readMath(e('math',e('mfrac',e('msup',mi('x'),mn('2')),e('msqrt',mi('y'))))).text,'（（x）の二乗）を（（y）の平方根）で割った値');
assert.equal(readMath(e('math',mi('x'),mo('∈'),mi('X'))).text,'xは、Xに属する');
assert.match(readMath(e('math',e('munderover',mo('∑'),e('mrow',mi('i'),mo('='),mn('1')),mi('n')),e('msub',mi('a'),mi('i')))).text,/上限がnの総和/);
assert.equal(readMath(e('math',mo('⊗'))).warnings.length,1);
console.log('4 structural smoke tests passed');
