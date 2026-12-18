// Two disjoint, axis-aligned CSS pixel rectangles. B sits to the right of A.
// Each circle must clear every neighbouring target, even an undersized one.
// Use squared distances for all comparisons, including exact tangencies.
export const ranges = {aw:[1,320],ah:[1,320],bw:[1,320],bh:[1,320],gap:[0,96],dy:[0,160]};
export const fields = Object.keys(ranges);
export const defaults = {aw:16,ah:16,bw:16,bh:16,gap:8,dy:0};
export const valid = p => fields.every(k=>Number.isInteger(p[k]) && p[k]>=ranges[k][0] && p[k]<=ranges[k][1]);

function inspect({aw,ah,bw,bh,gap,dy}) {
    const smallA=aw<24 || ah<24, smallB=bw<24 || bh<24;
    const dx=(aw+bw)/2+gap;
    const centres=dx**2+dy**2;
    const aToB=(aw/2+gap)**2+Math.max(0,dy-bh/2)**2;
    const bToA=(bw/2+gap)**2+Math.max(0,dy-ah/2)**2;
    const bounds=[];
    if (smallA && smallB) bounds.push(['circles',centres,24]);
    if (smallA) bounds.push(['aToB',aToB,12]);
    if (smallB) bounds.push(['bToA',bToA,12]);
    const conflicts=bounds.filter(([,d,r])=>d<r*r).map(([name])=>name);
    const touches=bounds.filter(([,d,r])=>d===r*r).map(([name])=>name);
    return {smallA,smallB,dx,centreDistance:Math.sqrt(centres),aToB:Math.sqrt(aToB),bToA:Math.sqrt(bToA),
        conflicts,touches,meetsGeometry:!conflicts.length};
}
export function measure(p) {
    if(!valid(p)) throw new RangeError('Dimensions outside simulator limits');
    let minimum=0;
    while(minimum<24 && !inspect({...p,gap:minimum}).meetsGeometry) minimum++;
    return {...inspect(p),minimum};
}
export function configuration(hash) {
    const m=/^#simulator=([0-9]{1,3}(?:,[0-9]{1,3}){5})$/.exec(hash);
    if(!m) return null;
    const v=m[1].split(',').map(Number);
    const p=Object.fromEntries(fields.map((k,i)=>[k,v[i]]));
    return valid(p)?p:null;
}
export function fragment(p) {
    return '#simulator='+fields.map(k=>p[k]).join(',');
}

// Margin in the cross axis changes the centre by half its value in a centred row.
export function exampleCSS(p) {
    const {aw,ah,bw,bh,dy,gap}=p;
    return [
        '.pair {',
        '  display: inline-flex;',
        '  flex-flow: row nowrap;',
        '  align-items: center;',
        '  justify-content: flex-start;',
        '  writing-mode: horizontal-tb;',
        '  gap: '+gap+'px;',
        '}',
        '.pair > button {',
        '  box-sizing: border-box;',
        '  flex: none;',
        '  min-width: 0;',
        '  min-height: 0;',
        '  margin: 0;',
        '  padding: 0;',
        '  border: 0;',
        '  border-radius: 0;',
        '}',
        '.pair > .a { width: '+aw+'px; height: '+ah+'px; }',
        '.pair > .b { width: '+bw+'px; height: '+bh+'px;'+(dy?' margin-top: '+2*dy+'px;':'')+' }'
    ].join('\n');
}
