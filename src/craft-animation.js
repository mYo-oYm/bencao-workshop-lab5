// Direct manipulation: instruments respond to the hand, never to a looping timer.
export function createCraftAnimation(){
 let lastStage='',lastPose='',anchor=null,pestle=0,pour=0,rollX=0,rollY=0;
 return (scene,f,pose,stage)=>{
  if(!scene)return;
  const valid=f.scale>0,active=valid?pose:'idle',reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(stage!==lastStage){anchor=null;pestle=0;pour=0;rollX=0;rollY=0;lastStage=stage;lastPose='';}
  if(active!==lastPose){anchor=valid?{x:f.motionX,y:f.motionY,secondX:f.secondX,secondY:f.secondY}:null;lastPose=active;}
  const dy=anchor?(f.motionY-anchor.y):0,dx=anchor?(f.motionX-anchor.x):0;
  const limit=(v,a)=>Math.max(-a,Math.min(a,v));
  pestle+=((stage==='grind'&&active==='fist'?limit(dy*650,62):0)-pestle)*.35;
  const tool=scene.querySelector('#pestle');if(tool)tool.style.transform=`translateY(${pestle*(reduced?.35:1)}px)`;
  const pouring=['soak','pill'].includes(stage)&&active==='pour';
  pour+=((pouring?Math.max(0,Math.min(1,(f.tilt-.25)/.6)):0)-pour)*.25;
  const vessel=scene.querySelector('#pour-vessel'),stream=scene.querySelector('#water-stream');
  if(vessel)vessel.style.transform=`rotate(${pour*32}deg)`;
  if(stream){stream.style.opacity=String(pour);stream.style.transform=`scaleY(${.75+pour*.25})`;}
  const rolling=stage==='pill'&&active==='roll';
  const second=anchor&&f.secondX!=null&&anchor.secondX!=null?f.secondX-anchor.secondX:-dx;
  const move=rolling?limit((dx-second)*240,27):0;
  rollX+=(move-rollX)*.35;rollY+=((rolling?limit(dy*210,14):0)-rollY)*.35;
  const left=scene.querySelector('#rolling-left'),right=scene.querySelector('#rolling-right'),pills=scene.querySelector('#pills');
  const amount=reduced?.35:1;
  if(left)left.style.transform=`translate(${rollX*amount}px,${rollY*amount}px) rotate(${rollX*.3*amount}deg)`;
  if(right)right.style.transform=`translate(${-rollX*amount}px,${-rollY*amount}px) rotate(${-rollX*.3*amount}deg)`;
  if(pills)pills.style.transform=`translate(${rollX*.15*amount}px,${rollY*.15*amount}px) rotate(${rollX*.1*amount}deg)`;
  scene.dataset.action=active;
 };
}
