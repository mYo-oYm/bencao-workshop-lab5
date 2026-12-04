import {HandCamera} from './hand-camera.js';import {loadCurrentGestureModel} from './gesture-runtime.js';
import {createMotionRouter,createPoseGate,targetDwell} from './gesture-router.js';
import {mapHandPointer,fingerPinch,findHandTarget} from './hand-pointer.js';
const names={idle:'把手放回镜头前',pinch:'捏取',fist:'握杵',pour:'倾倒',roll:'搓丸',palm:'伸掌'};
export class GestureSession{
 constructor(hooks){this.hooks=hooks;this.closed=false;this.model=null;this.camera=null;this.busy=false;this.scores=null;this.lastPrediction=0;this.lastRequest=0;this.smooth={x:.5,y:.5};this.poseGate=createPoseGate();this.dwell=targetDwell();this.fingers=fingerPinch();this.lock=null;this.paperGrab=null;this.paperHeld=false;this.lastHandAt=-Infinity;this.lastPinchAt=-Infinity;this.motion=createMotionRouter(hooks);this.cursor=document.createElement('div');this.cursor.className='craft-cursor';this.cursor.hidden=true;this.cursor.setAttribute('aria-hidden','true');document.body.append(this.cursor);}
 async start(host){
  this.camera=new HandCamera(host,(f,t,frame)=>this.frame(f,t,frame),()=>this.fail());
  try{await this.camera.start();if(this.closed)return;this.model=await loadCurrentGestureModel();if(this.closed){this.model.model.dispose();this.model=null;return;}this.hooks.ready();}
  catch(e){this.close();throw e;}
 }
 fail(){if(this.closed)return;this.hooks.error('摄像头连接中断，请重新开启。');this.close();}
 frame(f,time,frame){
  if(this.closed||!this.model)return;
  if(!this.busy&&time-this.lastRequest>130){this.busy=true;this.lastRequest=time;this.model.predict(frame,false).then(rows=>{if(this.closed)return;this.scores=rows.sort((a,b)=>b.probability-a.probability);this.lastPrediction=performance.now();}).catch(()=>{if(!this.closed)this.fail();}).finally(()=>this.busy=false);}
  const fresh=time-this.lastPrediction<850,top=fresh?this.scores?.[0]:null,hasHand=f.scale>0;
  const pose=hasHand&&top?this.poseGate(top.className,top.probability,this.scores[1]?.probability||0,time):'idle';
  const active=this.hooks.isPlaying()&&!document.hidden;
  this.hooks.animate?.(f,active?pose:'idle');
  this.hooks.pause(!active||!hasHand||pose==='idle',!hasHand);
  if(!active){this.cancelPaper();this.cursor.hidden=true;this.lock=null;this.fingers(Infinity);this.dwell('idle',null,time,false);this.motion(f,'idle',time);this.clearTarget();return;}
  if(!hasHand){
   const shortGap=time-this.lastHandAt<180;this.cursor.hidden=!shortGap||this.actionMode;this.cursor.classList.toggle('tracking-gap',shortGap);this.motion(f,'idle',time);
   if(!shortGap){this.cancelPaper();this.lock=null;this.fingers(Infinity);this.dwell('idle',null,time,false);this.clearTarget();this.hooks.status('idle','掌心放回小框内，即可继续');}return;
  }
  this.lastHandAt=time;this.cursor.classList.remove('tracking-gap');
  const closed=this.fingers(f.pinchRatio??Infinity);
  if(!closed)this.lock=null;
  const pinchRecognized=top?.className==='pinch'&&top.probability>=.76&&top.probability-(this.scores?.[1]?.probability||0)>=.15;
  if(pinchRecognized)this.lastPinchAt=time;
  const pinchIntent=closed&&(pinchRecognized||(time-this.lastPinchAt<180&&!['fist','pour','roll'].includes(pose)));
  const viewportBottom=Math.max(150,document.querySelector('.hand-dock')?.getBoundingClientRect().top||innerHeight);
  const point=mapHandPointer(f),delta=Math.hypot(point.x-this.smooth.x,point.y-this.smooth.y),blend=delta>.2?.6:.32;
  if(this.lock&&(!this.lock.target.isConnected||this.lock.target.disabled))this.lock=null;
  if(!this.lock){this.smooth.x+=(point.x-this.smooth.x)*blend;this.smooth.y+=(point.y-this.smooth.y)*blend;}
  const x=this.smooth.x*innerWidth,y=this.smooth.y*viewportBottom;
  this.actionMode=['grind','soak','cook','pill'].includes(this.hooks.stage())&&!pinchRecognized&&pose!=='pinch';
  this.cursor.hidden=this.actionMode;this.cursor.style.transform=`translate(${x}px,${y}px)`;
  const target=this.actionMode?null:(this.lock?.target||findHandTarget(document,x,y,viewportBottom));
  this.clearTarget();if(target)target.classList.add('hand-target');
  if(!closed){this.paperHeld=false;this.blockUntilRelease=false;}
  if(this.blockUntilRelease){this.hooks.status('pinch','已确认 · 张开两指，即可继续操作');return;}
  if(this.paperGrab){
   const el=this.paperGrab;
   if(!closed){this.hooks.paperDrag?.(el,{x,y},'end');this.paperGrab=null;this.dwell('idle',null,time,false);}
   else{const result=this.hooks.paperDrag?.(el,{x,y},'move');if(result?.done){this.paperGrab=null;this.paperHeld=true;}this.cursor.classList.add('is-pinching');this.hooks.status('pinch',result?.done?'纸角已折好 · 张开两指，再折下一角':'捏住纸角，向包裹中心移动');return;}
  }
  if(this.paperHeld){this.hooks.status('pinch','纸角已折好 · 张开两指，再折下一角');return;}
  if(pinchIntent&&target?.hasAttribute('data-paper-corner')){
   this.lock=null;this.paperGrab=target;this.hooks.paperDrag?.(target,{x,y},'start');this.dwell('idle',null,time,false);this.hooks.status('pinch','捏住了 · 向包裹中心移动');return;
  }
  const dwell=this.dwell(pinchIntent?'pinch':'idle',target,time,closed);
  if(pinchIntent&&target&&dwell.progress>=.35&&delta<.025&&!dwell.needsRelease&&!this.lock)this.lock={target};
  this.cursor.style.setProperty('--hold',dwell.progress);this.cursor.classList.toggle('is-pinching',pinchIntent);this.cursor.classList.toggle('is-confirmed',dwell.needsRelease);
  this.hooks.status(pinchIntent?'pinch':pose,dwell.needsRelease?'已确认 · 张开两指，即可继续操作':pinchIntent?'保持捏合，圆环走满即确认':target?'已对准 · 捏合两指确认':pose==='idle'||pose==='pinch'?'光点已跟随 · 移动掌心，对准后捏合':`${names[pose]} · ${this.hooks.hint(pose)}`);
  if(dwell.fire&&target)this.hooks.activate(target);
  if(this.closed)return;this.motion(f,pose,time);
  if(pose==='palm'&&!closed&&!pinchRecognized&&!['cook','soak','pill'].includes(this.hooks.stage())){if(this.smooth.y<.03||this.smooth.y>.97)window.scrollBy(0,this.smooth.y<.03?-12:12);}
 }
 resetInteraction(){this.cancelPaper();this.lock=null;this.clearTarget();this.motion=createMotionRouter(this.hooks);this.paperHeld=false;this.blockUntilRelease=true;}
 cancelPaper(){if(this.paperGrab)this.hooks.paperDrag?.(this.paperGrab,{x:0,y:0},'end');this.paperGrab=null;this.paperHeld=false;}
 clearTarget(){document.querySelectorAll('.hand-target').forEach(el=>el.classList.remove('hand-target'));}
 close(){if(this.closed)return;this.closed=true;this.cancelPaper();this.camera?.stop();this.camera=null;this.hooks.pause(true);this.clearTarget();this.cursor.remove();const model=this.model;this.model=null;if(model){if(this.busy)setTimeout(()=>model.model.dispose(),800);else model.model.dispose();}}
}
