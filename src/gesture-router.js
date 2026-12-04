import {motionDistance,stableGate} from './hand-core.js';
export function targetDwell(hold=520){let target=null,since=0,latched=false;return (pose,element,time,closed=pose==='pinch')=>{
 if(!closed){target=null;latched=false;return {fire:false,progress:0,needsRelease:false};}
 if(latched)return {fire:false,progress:1,needsRelease:true};
 if(pose!=='pinch'){target=null;return {fire:false,progress:0,needsRelease:false};}
 if(!element){target=null;return {fire:false,progress:0};}
 if(element!==target){target=element;since=time;}
 const progress=Math.min(1,(time-since)/hold);if(progress===1){latched=true;return {fire:true,progress,needsRelease:true};}return {fire:false,progress,needsRelease:false};
};}
export function createMotionRouter(hooks){let previous=null,last=0,previousPose='idle',adjustAnchor=null;return (features,pose,time)=>{
 const dt=last?Math.min(.12,Math.max(0,(time-last)/1000)):0;last=time;
 if(features.scale<=0||pose==='idle'){previous=null;previousPose='idle';adjustAnchor=null;return;}
 if(pose!==previousPose){previous=null;adjustAnchor=null;}previousPose=pose;
 const distance=motionDistance(features,previous);previous=features;
 if(pose==='fist'&&distance)hooks.grind(distance*650,features);
 if(pose==='roll'&&distance)hooks.roll(distance*650);
 if(pose==='pour')hooks.pour(dt*Math.max(0,Math.min(1,(features.tilt-.25)/.6))*18);
 if(pose==='palm'){
  const stage=hooks.stage?.()||'',y=features.pointerY??features.motionY;
  if(!adjustAnchor||adjustAnchor.stage!==stage||Math.abs((hooks.level?.()??adjustAnchor.last)-adjustAnchor.last)>2)adjustAnchor={stage,y,value:hooks.level?.()??50,last:hooks.level?.()??50,queue:[]};
  // A small comfortable displacement covers the scale; holding still preserves it.
  const displacement=adjustAnchor.y-y;
  const offset=Math.sign(displacement)*Math.max(0,Math.abs(displacement)-.006);
  const wanted=Math.max(0,Math.min(100,adjustAnchor.value+offset/.18*100));
  // Delay the trajectory briefly instead of waiting for a perfectly still hand.
  // Normal landmark jitter must never starve the adjustment indefinitely.
  adjustAnchor.queue.push({time,value:wanted});
  let ready=null;
  while(adjustAnchor.queue.length&&adjustAnchor.queue[0].time<=time-180)ready=adjustAnchor.queue.shift();
  if(ready)adjustAnchor.target=ready.value;
  const step=70*dt,target=adjustAnchor.target??adjustAnchor.last;
  adjustAnchor.last+=Math.max(-step,Math.min(step,target-adjustAnchor.last));
  // Rebase at either stop so reversing direction responds without an overshoot dead zone.
  if((adjustAnchor.last>=100&&wanted>=100)||(adjustAnchor.last<=0&&wanted<=0)){
   adjustAnchor.y=y;adjustAnchor.value=adjustAnchor.last;adjustAnchor.queue=[];adjustAnchor.target=adjustAnchor.last;
  }
  hooks.adjust(adjustAnchor.last);
 }
};}
export function createPoseGate(){return stableGate({hold:260,threshold:.8,margin:.15});}
