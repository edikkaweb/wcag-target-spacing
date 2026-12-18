import assert from 'node:assert/strict';
import {configuration,fragment,measure,defaults} from './target-spacing.mjs';

for (const [aw,ah,bw,bh,gap,dy,minimum,conflicts] of [
    [16,16,16,16,7,0,8,['circles']],
    [16,16,16,16,8,0,8,[]],
    [16,16,40,16,3,0,4,['aToB']],
    [40,16,16,16,3,0,4,['bToA']],
    [16,16,16,16,7,7,7,[]],
    [16,16,16,16,6,7,7,['circles']],
    [16,16,24,24,3,0,4,['aToB']],
    [16,16,24,24,4,0,4,[]],
    [20,20,20,20,4,0,4,[]],
    [24,24,24,24,0,0,0,[]],
    [16,48,16,48,0,0,8,['circles','aToB','bToA']],
    [1,1,1,1,0,0,23,['circles','aToB','bToA']],
    [320,320,320,320,96,160,0,[]],
]){
    const p={aw,ah,bw,bh,gap,dy};
    assert.equal(measure(p).minimum,minimum);
    assert.deepEqual(measure(p).conflicts,conflicts);
}
assert.deepEqual(measure(defaults).touches,['circles']);
for(const text of ['','16,16,16,16,97,0','1,1,1,1,0,-1','16,16,16,16,7,7.1','0,1,1,1,2,0','1,2,3','320,320,16,16,0,161','16,16,16,16,7,0&x'])
    assert.equal(configuration('#simulator='+text),null);

// Independent inverse bound from horizontal clearance at a known vertical offset.
const clearance=(r,vertical)=>Math.sqrt(Math.max(0,r*r-vertical*vertical));
function minimumGap(a,b,dy){
    const small=([w,h])=>Math.min(w,h)<24;
    const edge=(x,y)=>small(x)?clearance(12,Math.max(0,dy-y[1]/2))-x[0]/2:0;
    const rings=small(a)&&small(b)?clearance(24,dy)-(a[0]+b[0])/2:0;
    return Math.max(0,Math.ceil(Math.max(edge(a,b),edge(b,a),rings)));
}
let count=0;
for(const aw of [1,8,16,20,23,24,28,40,320])
for(const ah of [8,23,24,28])
for(const bw of [1,16,19,24,25,40,320])
for(const bh of [6,21,24,29])
for(const dy of [0,1,3,7,11,12,16,17,23,24,48,160]){
    const gap=minimumGap([aw,ah],[bw,bh],dy);
    const p={aw,ah,bw,bh,gap,dy};
    assert.equal(measure(p).minimum,gap);
    assert.equal(measure(p).meetsGeometry,true);
    if(gap) assert.equal(measure({...p,gap:gap-1}).meetsGeometry,false);
    assert.deepEqual(configuration(fragment(p)),p);
    count++;
}
console.log('PASS',count,'independent thresholds, round trips, boundaries and invalid URLs');
