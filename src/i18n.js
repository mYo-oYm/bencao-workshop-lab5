import {herbs,recipes} from './data.js';
let current='zh';try{current=localStorage.getItem('bencao-workshop-language')==='en'?'en':'zh';}catch{}
export const language=()=>current;
export function setLanguage(next){current=next==='en'?'en':'zh';try{localStorage.setItem('bencao-workshop-language',current);}catch{}document.documentElement.lang=current==='en'?'en':'zh-CN';document.title=current==='en'?'The Apothecary Workshop':'本草工坊 · The Apothecary Workshop';}
const pairs=`
本草工坊|The Apothecary Workshop
本草之间 ／ THE HERBAL ATLAS|THE HERBAL ATLAS
以手作药|Craft by hand
一方草木，一双手。|A handful of herbs. A pair of hands.
把草木，<br>做成一帖。|From herbs<br>to a handmade parcel.
捏取草木，握杵轻磨。<br>润水、守火，再把药香收进纸包。|Pick, crush and grind.<br>Add water, tend the fire, and wrap your work in paper.
开始前需授权摄像头。画面仅在本机处理，不录制、不上传。<br>入铺后用手势完成操作；手离开镜头，工序自动暂停。|Allow camera access to begin. Video stays on your device and is never recorded or uploaded.<br>Use gestures to craft; move your hands out of view to pause.
文献与工艺游戏 · 不作配药或用药依据|A game inspired by historical texts and craft · Not for preparing or taking medicine
文献与工艺游戏 · 不提供真实剂量，不作配药或用药依据|Historical craft game · No real doses; not for preparing or taking medicine
草木<br>手作|HERBAL<br>CRAFT
开启摄像头，入药铺|Enable camera & enter
正在准备药铺…|Preparing the workshop…
摄像头已关闭。已收存的药包会保留。|Camera closed. Your stored parcels are saved.
请在浏览器中允许摄像头，再重新开启。|Allow camera access in your browser, then try again.
没有找到可用摄像头。连接后可重新开启。|No camera found. Connect a camera and try again.
暂时无法准备手势操作，请检查摄像头连接后重试。|Could not start gesture controls. Check your camera connection and try again.
摄像头连接中断，请重新开启。|Camera disconnected. Please start it again.
先认草木，再照方取药|Pick the herbs on your recipe
掌心在镜头小框内移动，带动光点。对准药材后捏合拇指与食指，等圆环走满；张开两指就能直接取下一味，不用把手移出镜头。|Move your palm within the small camera guide to aim. Pinch your thumb and index finger over an herb until the ring fills. Open your fingers before picking the next herb; keep your hand in view.
握杵，把草木磨成细末|Grind the herbs into a fine powder
轻捣开裂，保留本形|Crush gently, keeping the pieces intact
握拳上下移动或回旋；只握住不动，不会增加进度。|Move your fist up and down or in circles. Holding still does not grind.
以水润之|Let the herbs soak
倾掌时水壶出水，收回即停；伸掌后小幅上下移动可回调水位。保持在绿色区间，静候浸润。|Tilt your hand to pour; return it upright to stop. Open your palm and move slightly up or down to adjust the water. Keep it in the green band while the herbs soak.
先武后文，守住这一煲|Bring to a boil, then simmer
在舒服的位置伸掌，小幅上移加火、下移减火，停住保持；放松再伸掌可重新定位。先煮沸，再降火守住绿色炉温区；炉温会稍后跟随火力变化。|Open your palm in a comfortable position. Move slightly up for more heat or down for less, then hold. Relax and reopen to reset your hand position. Bring to a boil, then lower the heat into the green temperature band. Temperature responds gradually.
薄荷后下时会亮起提示。|A prompt will appear when it is time to add the mint.
水为引，回旋成丸|Moisten and roll into pills
倾掌时水壶润水，伸掌小幅上下可回调；水位进入绿色区间后，双手轻轻回旋搓丸。|Tilt your hand to moisten the powder. Open your palm and move slightly up or down to adjust moisture. Once it is in the green band, gently move both hands in a rolling motion.
折四角，把药香包好|Fold the paper into a parcel
捏住亮起的纸角，向包裹中心移动；也可用鼠标拖折，或捏合下方折角按钮。四角合拢后盖印。|Pinch the highlighted paper corner and move it toward the centre. You can also drag it with a mouse, or pinch a corner button below. Fold all four corners, then seal.
一帖制成，收入药格|Store your finished parcel
对准空药格，捏合稍候，将这帖手作收入储药柜。|Aim at the empty drawer and hold a pinch to store your handmade parcel.
药已入格，草木留香|Your parcel is safely stored
这一帖已经收存。可以再做一帖，或换一张方笺。|This parcel is stored. Make another, or try a different recipe.
① 小幅移动掌心|① Move your palm slightly
② 捏合约半秒|② Pinch for half a second
③ 张开两指，再取|③ Open your fingers, then pick again
照方核对|Check the recipe
备齐，开始研磨|All ready — start grinding
研磨进度|Grinding progress
收起木杵|Finish grinding
水位|Water level
倒去多余水|Drain excess water
等待添水|Waiting for water
浸润|Soaking
入炉煎煮|Start cooking
火力|Heat
炉温|Temperature
游戏刻度|Game scale
武火待沸|Heating to a boil
文火进度|Simmering progress
预留薄荷 · 待后下提示|Mint reserved · Wait for the prompt
滤渣出汤|Strain the decoction
另起一煲|Start a fresh batch
润水|Moisture
水泛成丸|Pill rolling
收丸，包纸|Collect pills & wrap
左角|Left corner
上角|Top corner
右角|Right corner
下角|Bottom corner
盖印，封好这一帖|Stamp & seal the parcel
空药格|Empty drawer
工序分|Craft score
照方备药|Pick herbs
工序顺序|Step order
已收存|Stored
再做一帖|Make another parcel
换张方笺|Try another recipe
轻捣研磨|Grind
加水浸润|Soak
看火煎煮|Cook
润水成丸|Roll pills
包纸落印|Wrap & seal
入格收存|Store
以手作药 · 已收存|Handcrafted · Stored
♪ 声音开|♪ Sound on
♪ 声音关|♪ Sound off
离开药铺|Leave workshop
选择方笺|Choose a recipe
制作进程|Crafting progress
春日咳声|A springtime cough
夜半未眠|A sleepless night
食后胀满|After a heavy meal
研末 · 制丸|Grind · Roll pills
捣碎 · 煎煮|Crush · Simmer
重做这一帖 ↺|Restart this recipe ↺
草木方笺|HERBAL RECIPE
照方<br>备药|RECIPE<br>CHECK
文献方笺|Historical recipe
饮片由铺内预备，分量与火候均为游戏设定。|Ingredients are supplied prepared. Quantities and heat levels are game settings.
百草抽屉|Herb drawers
取药 · 核对|Pick · Check
已入盘|Picked
标本参考图|Specimen reference image
标本参考|Specimen reference
绘制示意|Illustration
数据集照片|Dataset photograph
储药记|Stored parcels
把这一帖手作收入药格。|Store your handmade parcel in a drawer.
手离镜头，工序暂停|Hands out of view: crafting pauses
四角已合拢，盖印封好这一帖|All corners folded. Stamp to seal your parcel.
这味不在方笺里，先放回药格。|That herb is not on this recipe. Leave it in the drawer.
已倒去多余水，静候浸润。|Excess water drained. Let the herbs soak.
薄荷后下，工序恰好。|Mint added at the final stage.
药已入格，这一帖已收存。|Your finished parcel is now stored.
药已备齐 · 捏合或点击「开始研磨」|All herbs ready · Pinch or click “Start grinding”
握杵移动，开始研磨|Move your fist to grind
倾掌添水，伸掌回调|Tilt to pour · Open palm to adjust
双手回旋，轻搓成丸|Roll gently with both hands
伸掌小幅调火 · 停住保持|Palm: small movements adjust heat · Hold to keep
对准印记，捏合稍候|Aim at a target and hold a pinch
水位不足|Not enough water
水位偏高 · 伸掌下移，或倒去多余水|Too much water · Lower your palm or drain excess
浸润完成|Soaking complete
工序中止|Batch stopped
沸后请降火|Boiling — lower the heat
火候偏低|Heat too low
文火稳定|Steady simmer
✓ 薄荷已后下|✓ Mint added
现在后下薄荷 ＋|Add mint now ＋
对准「另起一煲」，捏合重做。|Aim at “Start a fresh batch” and pinch to retry.
水位过低，这一煲已经煎干。请另起一煲。|The water ran too low and this batch boiled dry. Start a fresh batch.
火候失控，这一煲煎焦了。请另起一煲。|This batch overheated and burned. Start a fresh batch.
掌心活动框|Palm guide
等待双手就位|Waiting for your hands
手离开画面|Hands out of view
工序暂停|Crafting paused
把手放回镜头前|Bring your hand into view
捏合确认 · 张开再取|Pinch to confirm · Open to repeat
上下捣 · 回旋磨|Move up/down or in circles
倾掌添水|Tilt to add water
双手回旋|Roll with both hands
小幅上下 · 停住保持|Small up/down moves · Hold
捏取|Pinch
握杵|Pestle
倾倒|Pour
搓丸|Roll
伸掌|Open palm
移动掌心对准，捏合约半秒；张开两指直接再取|Aim with your palm; pinch for half a second. Open your fingers to pick again.
移动拳头，轻捣或回旋研磨|Move your fist up/down or in circles to grind
握杵移动时可研磨|Move your fist to grind
双手轻轻回旋，润水需在绿色区间|Roll gently with both hands; keep moisture in the green band
倾掌添水，收回便停止|Tilt to pour; return upright to stop
原位伸掌，小幅上移加水、下移减水；停住保持|Open palm: move slightly up for more water, down for less; hold to keep
原位伸掌，小幅上移加火、下移减火；停住保持|Open palm: move slightly up for more heat, down for less; hold to keep
移至画面上下边缘可缓慢翻看|Move to the top or bottom edge to scroll slowly
掌心放回小框内，即可继续|Return your palm to the guide to continue
纸角已折好 · 张开两指，再折下一角|Corner folded · Open your fingers before the next corner
捏住纸角，向包裹中心移动|Hold the corner and move toward the centre
捏住了 · 向包裹中心移动|Corner held · Move toward the centre
已确认 · 张开两指，即可继续操作|Confirmed · Open your fingers to continue
保持捏合，圆环走满即确认|Keep pinching until the ring fills
已对准 · 捏合两指确认|On target · Pinch to confirm
光点已跟随 · 移动掌心，对准后捏合|Move your palm to aim, then pinch
捏合 / 点击|Pinch / click
完成后继续|Finish this step first
一味一味，照方入盘|Pick each herb on the recipe
顺着石臼，轻捣成声|Crush gently in the mortar
水润草木，静候片刻|Let the herbs soak in water
润水为引，回旋成丸|Moisten, then roll into pills
捏住亮起的纸角，向中心合拢|Pinch the highlighted corner and fold it inward
折纸、束绳，落下一枚印|Fold, tie and stamp the parcel
陶药煲与炉火|Ceramic pot and stove
制丸药匾|Pill-making tray
纸包与棉绳|Paper parcel and cotton string
石臼、木杵与备药盘|Mortar, pestle and ingredient tray
取药|Pick
研磨|Grind
制作|Craft
收存|Store
手作|HANDMADE
后下|Add late
`;
const entries=pairs.trim().split('\n').map(row=>row.split('|'));
for(const h of Object.values(herbs))entries.push([h.name,h.en],[h.name+'已入盘',h.en+' added to tray']);
entries.push(['桑菊饮','Sang Ju Yin'],['酸枣仁汤','Suan Zao Ren Tang'],['保和丸','Baohe Wan']);
const recipeEnglish=[
 ['In Wen Bing Tiao Bian, this recipe is recorded for an early wind-warm presentation with cough and mild fever. In this game, follow the supplied recipe.','Wen Bing Tiao Bian','Gently crush only the supplied prepared apricot-seed pieces. Keep the leaves, flowers and other ingredients intact.'],
 ['Jin Gui Yao Lue records this recipe for restlessness with insomnia. The historical recipe is already chosen; your role here is to practise its craft steps.','Jin Gui Yao Lue','Lightly crack the prepared sour jujube seeds. Leave the other prepared ingredients intact.'],
 ['Dan Xi Xin Fa records this recipe in a food-stagnation context. This game follows the water-pill preparation described in the HKBU database.','Dan Xi Xin Fa','Follow the recorded powder-and-water-pill method: grind first, then moisten and roll. These actions are simplified for the game.']
];
recipes.forEach((r,i)=>{entries.push([r.context,recipeEnglish[i][0]],[r.book,recipeEnglish[i][1]],[r.grindNote,recipeEnglish[i][2]]);});
entries.sort((a,b)=>b[0].length-a[0].length);
const table=new Map(entries),matcher=new RegExp(entries.map(([zh])=>zh.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
export function t(value){let text=String(value??'');if(current!=='en')return text;
 text=text.replace(/还差 (\d+) 味，先按方取齐/g,'Pick the remaining $1 herbs first').replace(/已切换到(.+?) · 各方进度分别保留/g,'Switched to $1 · Each recipe keeps its progress').replace(/捏合，将(.+?)收入格中/g,'Pinch to store $1 in this drawer').replace(/(左|上|右|下)纸角，捏住向中心折/g,(_,d)=>`${({'左':'Left','上':'Top','右':'Right','下':'Bottom'})[d]} paper corner: pinch and fold inward`).replace(/(\d+) 味/g,'$1 herbs').replace(/(\d+) 帖/g,'$1 parcels').replace(/(\d+) 颗/g,'$1 pills').replace(/(\d+) 秒/g,'$1 s');
 return text.replace(matcher,zh=>table.get(zh)).replace(/\b1 parcels\b/g,'1 parcel').replace(/\b1 herbs\b/g,'1 herb').replace(/\b1 pills\b/g,'1 pill');
}
setLanguage(current);
