// A small, conservative MathML presentation reader. No symbolic inference.
const operators={
'=':'に等しい','≠':'と等しくない','<':'より小さい','>':'より大きい','≤':'以下である','≥':'以上である','∈':'に属する','∉':'に属さない','⊂':'の真部分集合である','⊆':'の部分集合である','⊇':'を部分集合として含む','+':'プラス','−':'マイナス','-':'マイナス','×':'かける','⋅':'かける','÷':'割る','∪':'と和集合','∩':'と共通部分','∧':'かつ','∨':'または','⇒':'ならば','⇔':'と同値','→':'から右への矢印','∀':'すべての','∃':'存在する','∞':'無限大','∑':'総和','∏':'総積','∫':'積分','∂':'偏微分記号','∇':'ナブラ','±':'プラスマイナス','⁢':'かける','⁡':'の適用','⁤':'と','|':'縦線','‖':'二重縦線',',':'、',':':'：',';':'；','(':'（',')':'）','[':'［',']':'］','{':'｛','}':'｝'};
const rel=new Set(['=','≠','<','>','≤','≥','∈','∉','⊂','⊆','⊇']);
const groups=new Set(['math','mrow','mstyle','mpadded','mphantom']);
const name=n=>n.localName;
const children=n=>Array.from(n.children||[]).filter(c=>!['annotation','annotation-xml','mspace'].includes(name(c)));
const txt=n=>n.textContent.trim();
const sym=n=>name(n)==='mo'?txt(n):'';
export function readMath(root){
 const warnings=new Set();
 function row(c){
  if(!c.length)return '';
  // Only use a relation template for one top-level relation outside explicit delimiters.
  let depth=0;const positions=[];
  for(let i=0;i<c.length;i++){const s=sym(c[i]);if(['(','[','{'].includes(s))depth++;if([')',']','}'].includes(s))depth--;if(depth===0&&rel.has(s))positions.push(i);}
  if(positions.length===1){const i=positions[0];if(i>0&&i<c.length-1&&!c.some(n=>[',',':',';','∀','∃','⇒','⇔'].includes(sym(n))))return `${row(c.slice(0,i))}は、${row(c.slice(i+1))}${operators[sym(c[i])]}`;}
  // A leading bounded big operator: preserve scope by explicitly describing the following expression.
  const first=c[0],a=children(first),op=a[0]?sym(a[0]):'';
  if(c.length>1&&['msubsup','munderover'].includes(name(first))&&['∑','∏','∫','⋃','⋂'].includes(op)&&a.length===3){return `下限が${visit(a[1])}、上限が${visit(a[2])}の${operators[op]||({'⋃':'和集合','⋂':'共通部分'}[op])}：${row(c.slice(1))}`;}
  return c.map(visit).filter(Boolean).join(' ').replace(/\s+([、；：）］｝])/g,'$1').replace(/([（［｛])\s+/g,'$1');
 }
 function visit(n){const k=name(n),a=children(n),v=i=>a[i]?visit(a[i]):'［欠落］';
  if(groups.has(k))return row(a);
  if(k==='semantics')return v(0);
  if(['mi','mn','mtext'].includes(k))return txt(n);
  if(k==='mo'){const s=txt(n);if(!(s in operators))warnings.add('未登録の演算子：'+s);return operators[s]??s;}
  if(k==='mfrac')return `（${v(0)}）を（${v(1)}）で割った値`;
  if(k==='msqrt')return `（${row(a)}）の平方根`;
  if(k==='mroot')return `（${v(0)}）の（${v(1)}）乗根`;
  if(k==='msub')return `${v(0)}（添字：${v(1)}）`;
  if(k==='msup')return txt(a[1]||n)==='2'?`（${v(0)}）の二乗`:`（${v(0)}）の（${v(1)}）乗`;
  if(k==='msubsup')return `${v(0)}（下付き：${v(1)}、上付き：${v(2)}）`;
  if(k==='munder')return `${v(0)}（下：${v(1)}）`;
  if(k==='mover')return `${v(0)}（上：${v(1)}）`;
  if(k==='munderover')return `${v(0)}（下：${v(1)}、上：${v(2)}）`;
  if(k==='mtable')return `表または行列（${a.map((r,i)=>`第${i+1}行：${visit(r)}`).join('；')}）`;
  if(k==='mtr'||k==='mlabeledtr')return a.map(visit).join('、');
  if(k==='mtd')return row(a);
  if(k==='mfenced')return `${n.getAttribute('open')??'('}${a.map(visit).join('、')}${n.getAttribute('close')??')'}`;
  if(k==='merror')throw new Error('数式にエラーがあります');
  warnings.add('未対応の構造：'+k);return a.length?`［${k}：${row(a)}］`:txt(n);
 }
 return {text:visit(root),warnings:[...warnings]};
}
