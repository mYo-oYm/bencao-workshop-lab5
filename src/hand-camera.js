import {handFeatures} from './hand-core.js';
const base=import.meta.env.BASE_URL;
let p5Promise,mpPromise;
export function loadP5(){return p5Promise??=new Promise((resolve,reject)=>{if(window.p5)return resolve(window.p5);const s=document.createElement('script');s.src=`${base}vendor/p5.min.js`;s.onload=()=>resolve(window.p5);s.onerror=()=>{p5Promise=null;reject(Error('p5.js 加载失败'));};document.head.append(s);});}
async function tracker(){mpPromise??=import(/* @vite-ignore */new URL(`${base}vendor/hand/vision_bundle.js`,document.baseURI).href);const {FilesetResolver,HandLandmarker}=await mpPromise;const vision=await FilesetResolver.forVisionTasks(`${base}vendor/hand/wasm`);return HandLandmarker.createFromOptions(vision,{baseOptions:{modelAssetPath:`${base}vendor/hand/hand_landmarker.task`},runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.6,minHandPresenceConfidence:.6,minTrackingConfidence:.6});}
export class HandCamera{
 constructor(host,onFrame,onError=()=>{}){this.host=host;this.onFrame=onFrame;this.onError=onError;this.stopped=false;this.busy=false;this.frame=document.createElement('canvas');this.frame.width=this.frame.height=224;}
 async start(){
  if(!navigator.mediaDevices?.getUserMedia)throw Error('摄像头需要 localhost 或 HTTPS。');
  try{this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:'user'},audio:false});if(this.stopped){this.stop();return;}
   this.stream.getVideoTracks().forEach(track=>track.addEventListener('ended',()=>{if(!this.stopped){this.onError(Error('Camera disconnected'));this.stop();}}));
   this.video=document.createElement('video');this.video.srcObject=this.stream;this.video.muted=true;this.video.playsInline=true;await this.video.play();
   const [P5,hand]=await Promise.all([loadP5(),tracker()]);if(this.stopped){hand.close();this.stop();return;}this.hand=hand;let lastVideo=-1,lastAt=0,result={landmarks:[]};
   this.sketch=new P5(p=>{p.setup=()=>{p.createCanvas(320,240);p.pixelDensity(1);p.frameRate(24);};p.draw=()=>{if(this.stopped)return;p.push();p.translate(320,0);p.scale(-1,1);p.drawingContext.drawImage(this.video,0,0,320,240);p.pop();
    const now=performance.now();if(this.video.currentTime!==lastVideo&&now-lastAt>60){lastVideo=this.video.currentTime;lastAt=now;try{result=this.hand.detectForVideo(this.video,now);if(!document.hidden)this.onFrame(handFeatures(result.landmarks),now,this.cleanFrame());}catch(e){this.onError(e);this.stop();return;}}
    p.stroke('#d7e4ac');p.strokeWeight(1.2);for(const h of result.landmarks){for(const [a,b]of [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]])p.line((1-h[a].x)*320,h[a].y*240,(1-h[b].x)*320,h[b].y*240);p.noStroke();p.fill('#f0e5ba');for(const v of h)p.circle((1-v.x)*320,v.y*240,3);const palm=[0,5,9,13,17].map(i=>h[i]);const px=(1-palm.reduce((n,v)=>n+v.x,0)/5)*320,py=palm.reduce((n,v)=>n+v.y,0)/5*240;p.noFill();p.stroke('#f2dc9d');p.strokeWeight(2);p.circle(px,py,10);p.strokeWeight(1.2);p.stroke('#d7e4ac');}
   };},this.host);
  }catch(e){this.stop();throw Error(e.name==='NotAllowedError'?'未获得摄像头权限；仍可使用鼠标，或上传照片训练。':e.name==='NotFoundError'?'没有可用摄像头；仍可上传照片训练。':e.message);}
 }
 cleanFrame(){const c=this.frame,ctx=c.getContext('2d'),v=this.video;const size=Math.min(v.videoWidth,v.videoHeight);ctx.save();ctx.translate(224,0);ctx.scale(-1,1);ctx.drawImage(v,(v.videoWidth-size)/2,(v.videoHeight-size)/2,size,size,0,0,224,224);ctx.restore();return c;}
 stop(){this.stopped=true;this.stream?.getTracks().forEach(t=>t.stop());if(this.video){this.video.pause();this.video.srcObject=null;}this.sketch?.remove();this.sketch=null;this.hand?.close();this.hand=null;}
}
