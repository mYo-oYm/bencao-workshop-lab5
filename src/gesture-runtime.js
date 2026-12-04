import {officialGestureRelease} from './gesture-release.js';
export async function loadCurrentGestureModel(){
 const [tf,tm]=await Promise.all([import('@tensorflow/tfjs'),import('@teachablemachine/image')]);await tf.ready();
 const path=`${import.meta.env.BASE_URL}${officialGestureRelease.path}`;
 const model=await tm.load(`${path}model.json`,`${path}metadata.json`);
 if(JSON.stringify(model.getClassLabels())!==JSON.stringify(officialGestureRelease.labels)||model.model.outputShape.at(-1)!==officialGestureRelease.classCount){model.model.dispose();throw Error('Gesture release mismatch');}
 return model;
}
