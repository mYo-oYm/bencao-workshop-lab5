export function createGame(recipe){return {recipe,stage:'select',selected:[],mistakes:0,grind:0,water:0,soak:0,heat:0,temp:20,boiled:false,cook:0,stable:0,cookTime:0,lateAdded:!recipe.late,lateTimely:!recipe.late,auto:false,vent:0,wind:0,moisture:0,pills:0,folds:0,failed:'',stirs:0};}
export function pick(s,id){if(s.stage!=='select'||s.selected.includes(id))return false;if(!s.recipe.ingredients.includes(id)){s.mistakes++;return false;}s.selected.push(id);return true;}
export function advance(s){
 if(s.stage==='select'&&s.selected.length===s.recipe.ingredients.length){s.stage='grind';return true;}
 if(s.stage==='grind'&&s.grind>=100){s.stage=s.recipe.kind==='pill'?'pill':'soak';return true;}
 if(s.stage==='soak'&&s.soak>=4&&s.water>=55&&s.water<=80){s.stage='cook';s.heat=88;return true;}
 if(s.stage==='cook'&&s.cook>=18&&s.lateAdded&&!s.failed){s.stage='pack';s.heat=0;return true;}
 if(s.stage==='pill'&&s.pills>=12){s.stage='pack';return true;}
 if(s.stage==='pack'&&s.folds>=4){s.stage='done';return true;}return false;
}
export function grind(s,distance){if(s.stage==='grind')s.grind=Math.min(100,s.grind+Math.max(0,Math.min(distance,90))*.075);}
export function roll(s,distance){if(s.stage==='pill'&&s.moisture>=38&&s.moisture<=72)s.pills=Math.min(12,s.pills+Math.max(0,Math.min(distance,90))*.009);}
export function addLate(s){if(s.stage==='cook'&&s.recipe.late&&!s.lateAdded){s.lateAdded=true;s.lateTimely=s.cook>=10&&s.cook<18;return true;}return false;}
export function tick(s,dt){
 dt=Math.min(dt,.1);if(s.failed||s.stage==='done')return;
 if(s.stage==='soak'&&s.water>=55&&s.water<=80)s.soak=Math.min(4,s.soak+dt);
 if(s.stage!=='cook')return;
 if(s.auto){const target=s.boiled?66:90;s.vent=Math.max(-18,Math.min(18,(target-s.temp)*1.6));s.heat=Math.max(0,Math.min(100,(s.boiled?53:90)+s.vent));}
 s.wind*=Math.exp(-dt*.35);
 const target=20+s.heat*.85+s.wind;
 s.temp+=(target-s.temp)*dt*.36;
 if(s.temp>=81)s.boiled=true;
 if(s.boiled){s.cookTime+=dt;if(s.temp>=57&&s.temp<=76){s.cook=Math.min(18,s.cook+dt);s.stable+=dt;}s.water-=dt*(.27+Math.max(0,s.temp-65)*.023);}
 if(s.temp>100||s.water<=12){s.failed=s.water<=12?'水位过低，这一煲已经煎干。请另起一煲。':'火候失控，这一煲煎焦了。请另起一煲。';s.heat=0;}
}
export function score(s){const selection=Math.max(0,100-s.mistakes*15);const sequence=s.recipe.kind==='pill'?100:(s.lateTimely?100:65);const craft=s.recipe.kind==='pill'?Math.round(100-Math.abs(55-s.moisture)):(s.cookTime?Math.min(100,Math.round(s.stable/s.cookTime*100)):0);return {selection,sequence,craft,total:Math.round((selection+sequence+craft)/3)};}
