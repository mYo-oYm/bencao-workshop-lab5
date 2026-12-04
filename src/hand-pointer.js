export const pointerArea={left:.34,right:.66,top:.30,bottom:.70};
const clamp=v=>Math.max(0,Math.min(1,v));
export function mapHandPointer(f){return {x:clamp(((f.pointerX??f.motionX??f.x)-pointerArea.left)/(pointerArea.right-pointerArea.left)),y:clamp(((f.pointerY??f.motionY??f.y)-pointerArea.top)/(pointerArea.bottom-pointerArea.top))};}
export function fingerPinch(){let closed=false;return ratio=>{if(ratio<=.38)closed=true;else if(ratio>=.55)closed=false;return closed;};}
export function findHandTarget(doc,x,y,bottom,padding=16){
 const direct=doc.elementFromPoint(x,y)?.closest('[data-hand-target]');if(direct&&!direct.disabled)return direct;
 let best=null,bestDistance=Infinity;
 for(const el of doc.querySelectorAll('[data-hand-target]:not(:disabled)')){
  const r=el.getBoundingClientRect(),top=Math.max(0,r.top),end=Math.min(bottom,r.bottom);if(r.width<=0||end-top<20||r.right<0||r.left>innerWidth)continue;
  const dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(top-y,0,y-end),distance=Math.hypot(dx,dy);
  if(distance<=padding&&distance<bestDistance){const hx=Math.max(r.left+1,Math.min(r.right-1,x)),hy=Math.max(top+1,Math.min(end-1,y));const visible=doc.elementFromPoint(hx,hy);if(visible&&(el===visible||el.contains(visible))){best=el;bestDistance=distance;}}
 }return best;
}
