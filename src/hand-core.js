export const gestures=[{id:'idle',name:'待机 / 无动作',hint:'手离开画面，或放松不操作。背景也要录。'},{id:'pinch',name:'捏取',hint:'拇指与食指捏合；指向药材或下一步按钮。'},{id:'fist',name:'握杵',hint:'握拳；再上下捣动或回旋研磨。'},{id:'pour',name:'倾倒',hint:'手掌倾斜，像拿着水壶倒水。'},{id:'roll',name:'搓丸',hint:'双手相向，留出间距，回旋搓动。'},{id:'palm',name:'伸掌',hint:'张开手掌；煎煮时上下移动调火。'}];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function handFeatures(hands){
 if(!hands.length)return {pose:'idle',x:.5,y:.5,pointerX:.5,pointerY:.5,pinchRatio:Infinity,scale:0,tilt:0,motionX:.5,motionY:.5};
 const h=hands[0],w=h[0],scale=Math.max(.025,dist(w,h[9]));
 const extended=[8,12,16,20].map(i=>dist(w,h[i])>dist(w,h[i-2])*1.15);
 const pinch=dist(h[4],h[8])/scale<.35,tilt=Math.abs(h[9].x-w.x)/scale;
 const pose=hands.length===2?'roll':pinch?'pinch':extended.every(v=>!v)?'fist':extended.filter(Boolean).length>=3&&tilt>.62?'pour':extended.filter(Boolean).length>=3?'palm':'idle';
 const palm=[0,5,9,13,17].map(i=>h[i]);
 return {pose,x:1-h[8].x,y:h[8].y,pointerX:1-palm.reduce((n,p)=>n+p.x,0)/5,pointerY:palm.reduce((n,p)=>n+p.y,0)/5,pinchRatio:dist(h[4],h[8])/scale,motionX:1-h[9].x,motionY:h[9].y,secondX:hands[1]?1-hands[1][9].x:null,secondY:hands[1]?.[9].y??null,scale,tilt};
}
export function motionDistance(a,b){if(!a||!b)return 0;let d=Math.hypot(a.motionX-b.motionX,a.motionY-b.motionY);if(a.secondX!=null&&b.secondX!=null)d+=Math.hypot(a.secondX-b.secondX,a.secondY-b.secondY);return d>.003&&d<.22?d:0;}
export function stableGate({hold=300,threshold=.8,margin=.15}={}){let candidate='',since=0;return (name,confidence,runnerUp,time)=>{const value=confidence>=threshold&&confidence-runnerUp>=margin?name:'idle';if(value!==candidate){candidate=value;since=time;}return time-since>=hold?candidate:'idle';};}
export function pinchGate(){let held=false,since=0,fired=false;return (pinch,now)=>{if(!pinch){held=false;fired=false;since=0;return false;}if(!held){held=true;since=now;}if(!fired&&now-since>=420){fired=true;return true;}return false;};}
