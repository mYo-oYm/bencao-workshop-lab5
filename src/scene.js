import {herbs} from './data.js';
export const asset=n=>`${import.meta.env.BASE_URL}assets/${n}`;
const defs=`<defs>
 <linearGradient id="stone" x2=".7" y2="1"><stop stop-color="#b9bbb0"/><stop offset=".4" stop-color="#d4d5c8"/><stop offset="1" stop-color="#7d897b"/></linearGradient>
 <linearGradient id="ceramic" x2=".8" y2="1"><stop stop-color="#637360"/><stop offset=".3" stop-color="#344a3b"/><stop offset=".8" stop-color="#24362e"/><stop offset="1" stop-color="#526350"/></linearGradient>
 <linearGradient id="brass"><stop stop-color="#958354"/><stop offset=".4" stop-color="#e5d7a5"/><stop offset="1" stop-color="#a48b53"/></linearGradient>
 <linearGradient id="wood" x2=".7" y2="1"><stop stop-color="#ac8d68"/><stop offset="1" stop-color="#67543d"/></linearGradient>
 <linearGradient id="paper" x2="1" y2="1"><stop stop-color="#faf5e5"/><stop offset="1" stop-color="#d9cbb0"/></linearGradient>
 <radialGradient id="fire"><stop stop-color="#ffe7a3"/><stop offset=".5" stop-color="#dd9648"/><stop offset="1" stop-color="#b55b31" stop-opacity="0"/></radialGradient>
 <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
 <filter id="texture"><feTurbulence baseFrequency=".64" numOctaves="3" seed="13" result="noise"/><feComposite in="noise" in2="SourceGraphic" operator="in"/><feBlend in="SourceGraphic" mode="soft-light"/></filter>
 </defs>`;
export function illustration(shape){
 let paths='';for(let i=0;i<7;i++){let x=27+(i*29)%65,y=28+(i*23)%49,a=i*37;
 if(shape==='leaf')paths+=`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 -24 Q20 -15 0 22 Q-15 0 0 -24" fill="${i%2?'#75835b':'#4c674b'}"/><path d="M0 -20V18" stroke="#c3c6a0" fill="none"/></g>`;
 else if(shape==='root')paths+=`<path d="M${x} ${y}l27 9 -3 10 -28 -9z" fill="#c7b17b" stroke="#9f895a"/>`;
 else if(shape==='cube')paths+=`<g transform="translate(${x} ${y}) rotate(${a})"><rect width="22" height="20" rx="3" fill="#e2d6b6" stroke="#b6a782"/><path d="M2 7h18M8 2v16" stroke="#c9bc9c"/></g>`;
 else if(shape==='seed')paths+=`<ellipse cx="${x}" cy="${y}" rx="7" ry="5" fill="#8c6340" transform="rotate(${a} ${x} ${y})"/>`;
 else paths+=`<ellipse cx="${x}" cy="${y}" rx="13" ry="9" fill="#dec79e" stroke="#a48a5c" transform="rotate(${a} ${x} ${y})"/>`;
 }return `<svg viewBox="0 0 120 110" aria-hidden="true">${paths}</svg>`;
}
export function herbVisual(id){const h=herbs[id];return h.img?`<img src="${asset(h.img)}" alt="${h.name} · ${h.photo?'数据集照片':'标本参考图'}" draggable="false" class="${h.photo?'dataset-photo':''}">`:illustration(h.shape);}
function scattered(s){return s.selected.map((id,i)=>{const h=herbs[id];return h.img?`<image href="${asset(h.img)}" x="${185+(i*57)%260}" y="${295+(i*23)%65}" width="80" height="70" opacity=".93" transform="rotate(${i*17-35} ${225+(i*57)%260} 330)"/>`:illustration(h.shape).replace('<svg ',`<svg x="${185+(i*57)%260}" y="${295+(i*23)%65}" width="80" height="70" `)}).join('');}
function pouringTool(stage){const end=stage==='pill'?300:245;return `<g class="pour-tool" aria-hidden="true"><g id="pour-vessel" style="transform-origin:238px 184px"><path d="M124 147Q99 143 105 177Q107 192 128 185" fill="none" stroke="#87947b" stroke-width="9"/><path d="M126 130Q177 115 218 135L211 195Q169 218 130 192Z" fill="url(#ceramic)" stroke="#7d8d70" stroke-width="2"/><ellipse cx="172" cy="132" rx="46" ry="12" fill="#a1ad8c"/><ellipse cx="172" cy="132" rx="36" ry="7" fill="#5f7668"/><path d="M211 155L238 177 256 169 242 193 208 183" fill="url(#ceramic)" stroke="#7d8d70" stroke-width="2"/><path d="M143 145L146 184" stroke="#d6dfb5" stroke-width="3" opacity=".4"/></g><g id="water-stream" style="opacity:0;transform-origin:254px 184px"><path d="M254 184Q284 198 301 ${end}" fill="none" stroke="#a5c5c0" stroke-width="7" stroke-linecap="round" opacity=".75"/><path d="M256 184Q287 200 303 ${end-2}" fill="none" stroke="#faf9dd" stroke-width="2"/><ellipse cx="301" cy="${end+2}" rx="18" ry="4" fill="none" stroke="#b9d5c6" stroke-width="2"/></g></g>`;}
function rollingHands(){return `<g class="rolling-hands" aria-hidden="true"><g id="rolling-left" style="transform-origin:297px 296px"><path d="M190 241L238 222 278 247 315 272Q333 279 332 290Q330 303 315 300L288 287 320 309Q330 320 319 327Q314 330 301 324L269 307 298 330Q307 341 295 345Q287 348 275 338L242 312 217 277 193 270Z" fill="#d1ba91" stroke="#a08b67" stroke-width="1.5"/><path d="M190 241L215 232 234 273 209 286Z" fill="#e5dfc6" stroke="#a7ae92"/></g><g id="rolling-right" style="transform-origin:403px 296px"><path d="M510 241L462 222 422 247 385 272Q367 279 368 290Q370 303 385 300L412 287 380 309Q370 320 381 327Q386 330 399 324L431 307 402 330Q393 341 405 345Q413 348 425 338L458 312 483 277 507 270Z" fill="#d1ba91" stroke="#a08b67" stroke-width="1.5"/><path d="M510 241L485 232 466 273 491 286Z" fill="#e5dfc6" stroke="#a7ae92"/></g></g>`;}
function paperSheet(s){const paths=['M150 300L280 230L280 370Z','M350 125L280 245L420 245Z','M550 300L420 230L420 370Z','M350 475L280 355L420 355Z'];const tips=[[170,300],[350,151],[530,300],[350,449]];return `<ellipse cx="350" cy="453" rx="175" ry="17" fill="#263629" opacity=".12" filter="url(#shadow)"/><g class="paper-sheet"><path d="M280 230L420 230L420 370L280 370Z" fill="url(#paper)" stroke="#b5a17a"/><g opacity=".7">${Array.from({length:15},(_,i)=>`<ellipse cx="${307+i*29%86}" cy="${270+i*17%60}" rx="7" ry="4" fill="${i%2?'#8b7c50':'#af9869'}"/>`).join('')}</g>${paths.map((path,i)=>`<g data-paper-corner="${i}" ${i===s.folds?'data-hand-target':''} class="paper-flap ${i===s.folds?'ready':''}" role="button" aria-label="${['左','上','右','下'][i]}纸角，捏住向中心折" style="transform-origin:0 0"><path d="${path}" fill="${i%2?'#efe2c3':'#e1cfa7'}" stroke="#ac9671" stroke-width="1.5"/><path d="${path}" fill="url(#paper)" opacity=".55" filter="url(#texture)"/><circle cx="${tips[i][0]}" cy="${tips[i][1]}" r="13" class="paper-grip"/><text x="${tips[i][0]}" y="${tips[i][1]+4}" text-anchor="middle" font-size="12" fill="#566744">${i+1}</text></g>`).join('')}<path d="M280 245H420M280 355H420M280 245V355M420 245V355" stroke="#9b8864" stroke-dasharray="4 5" fill="none" opacity=".5"/><g id="seal" opacity="0"><rect x="329" y="280" width="42" height="42" fill="none" stroke="#a44f3b" stroke-width="2"/><text x="350" y="309" text-anchor="middle" fill="#a44f3b" font-size="25">成</text></g></g><text x="350" y="520" text-anchor="middle" class="scene-caption">捏住亮起的纸角，向中心合拢</text>`;}
export function scene(s){
 let body='';
 if(['select','grind'].includes(s.stage)) body=`
 <ellipse cx="350" cy="434" rx="190" ry="20" fill="#263629" opacity=".15" filter="url(#shadow)"/>
 <path d="M120 295 Q350 247 580 295 L555 424 Q350 471 145 424Z" fill="url(#wood)"/>
 <path d="M128 298 Q350 258 570 298 L548 408 Q350 447 154 408Z" fill="#bc9d73"/>
 <path d="M150 310Q350 275 550 310M161 410Q350 442 543 409" fill="none" stroke="#ddc7a0" opacity=".5"/>
 ${s.stage==='select'?scattered(s):''}
 <g class="mortar"><path d="M241 292 Q350 270 459 292 L434 370 Q350 416 266 370Z" fill="url(#stone)" stroke="#829082" stroke-width="1.5"/>
 <ellipse cx="350" cy="292" rx="109" ry="32" fill="#b3bcaa" stroke="#dfe0ce" stroke-width="4"/><ellipse cx="350" cy="294" rx="89" ry="23" fill="#6d7d69"/>
 <ellipse cx="350" cy="300" rx="69" ry="15" fill="#b8a27a"/>
 ${Array.from({length:30},(_,i)=>`<ellipse class="grain" cx="${294+i*17%112}" cy="${292+i*11%20}" rx="${3+i%4}" ry="2" fill="${i%2?'#d9bc83':'#806543'}"/>`).join('')}
 <path d="M272 344Q350 387 428 344" stroke="#e1e0cf" opacity=".4" stroke-width="2" fill="none"/>
 </g><g id="pestle" style="transform-origin:350px 290px"><path d="M341 293L392 145 Q397 133 410 139 Q421 144 416 158 L371 306 Q357 321 341 308Z" fill="url(#wood)" stroke="#7a684b"/><path d="M352 288L399 150" stroke="#d8bd8b" opacity=".5" stroke-width="3"/></g>
 <g opacity=".8"><path d="M490 390L538 380 547 396 499 406Z" fill="url(#brass)"/><path d="M536 382L598 352" stroke="#b29a66" stroke-width="7" stroke-linecap="round"/></g>
 <text x="350" y="490" text-anchor="middle" class="scene-caption">${s.stage==='select'?'一味一味，照方入盘':'顺着石臼，轻捣成声'}</text>`;
 else if(['soak','cook'].includes(s.stage))body=`
 <ellipse cx="350" cy="445" rx="164" ry="22" fill="#263629" opacity=".15" filter="url(#shadow)"/>
 <g class="stove"><path d="M260 344L440 344 459 431 Q350 456 241 431Z" fill="#b3a58d" stroke="#8f826e"/><ellipse cx="350" cy="344" rx="90" ry="22" fill="#746d5b"/><path d="M305 390Q350 371 395 390L395 430 305 430Z" fill="#363d31"/><ellipse id="fire-glow" cx="350" cy="412" rx="57" ry="35" fill="url(#fire)"/>
 ${Array.from({length:5},(_,i)=>`<path class="flame" style="--i:${i}" d="M${319+i*14} 426 Q${308+i*14} 407 ${325+i*14} 389 Q${343+i*14} 416 ${319+i*14} 426" fill="${i%2?'#e9b76d':'#df9454'}"/>`).join('')}
 <path d="M275 440L268 462M425 440L432 462" stroke="#847b67" stroke-width="12"/></g>
 <g class="pot"><path d="M263 256Q211 222 213 272 Q212 304 259 308M438 256Q492 222 490 272Q490 304 442 308" fill="none" stroke="#53624e" stroke-width="15"/>
 <path d="M251 243Q350 217 449 243 L437 333 Q350 384 263 333Z" fill="url(#ceramic)" stroke="#273f32"/>
 <ellipse cx="350" cy="243" rx="99" ry="28" fill="#263c30" stroke="#809077" stroke-width="4"/>
 <ellipse id="tea" cx="350" cy="245" rx="86" ry="20" fill="#af9565" opacity=".85"/>
 ${Array.from({length:9},(_,i)=>`<ellipse class="bubble" style="--i:${i}" cx="${289+i*19%120}" cy="${234+i*7%22}" rx="${3+i%4}" ry="2" fill="none" stroke="#d8c9a3" opacity=".8"/>`).join('')}
 <path d="M279 275L284 324Q290 340 313 345" fill="none" stroke="#91a183" stroke-width="3" opacity=".4"/>
 <text x="350" y="316" text-anchor="middle" fill="#c5b77f" font-size="22" font-family="serif">本草</text>
 </g>
 <g class="steam">${[0,1,2,3].map(i=>`<path style="--i:${i}" d="M${310+i*25} 218Q${285+i*25} 182 ${317+i*25} 154 Q${340+i*25} 130 ${314+i*25} 95" fill="none" stroke="#fffdf0" stroke-width="9" stroke-linecap="round"/>`).join('')}</g>
 <g transform="translate(475 350) rotate(12)"><ellipse cx="38" cy="31" rx="47" ry="14" fill="#bdc1ae"/><path d="M-9 31Q38 -5 85 31" fill="#dce0cf"/><path d="M27 15Q38 -6 49 15" stroke="#87927c" stroke-width="8" fill="none"/></g>
 ${s.stage==='soak'?pouringTool('soak'):''}
 <text x="350" y="500" text-anchor="middle" class="scene-caption">${s.stage==='soak'?'水润草木，静候片刻':'先武后文，守住这一煲'}</text>`;
 else if(s.stage==='pill')body=`
 <ellipse cx="350" cy="430" rx="186" ry="20" fill="#263629" opacity=".12" filter="url(#shadow)"/>
 <ellipse cx="350" cy="337" rx="188" ry="91" fill="url(#wood)" stroke="#88704b" stroke-width="5"/>
 <ellipse cx="350" cy="329" rx="173" ry="78" fill="#c8ad7b" stroke="#e4cea1" stroke-width="2"/>
 <g id="pills">${Array.from({length:12},(_,i)=>`<circle cx="${253+i*51%192}" cy="${291+i*37%80}" r="${7+i%3}" fill="#6e5133" stroke="#917044" opacity=".12" data-pill="${i}"/>`).join('')}</g>
 <path d="M220 287Q350 231 475 294" fill="none" stroke="#ecdbb6" opacity=".5"/>
 ${rollingHands()}${pouringTool('pill')}
 <text x="350" y="490" text-anchor="middle" class="scene-caption">润水为引，回旋成丸</text>`;
 else if(s.stage==='pack')body=paperSheet(s);
 else body=`<ellipse cx="350" cy="436" rx="169" ry="18" fill="#263629" opacity=".14" filter="url(#shadow)"/>
 <g class="parcel"><path d="M191 271L360 218 513 280 471 414 309 447 175 375Z" fill="url(#paper)" stroke="#baa987"/><path d="M191 271L333 341 360 218 378 342 513 280 378 365 471 414 346 375 309 447 325 368 175 375Z" fill="#e5d6b5" stroke="#cbb996" stroke-width="1"/>
 <path d="M222 258L436 421M467 262L250 416" fill="none" stroke="#827756" stroke-width="3"/><path d="M346 341Q313 301 306 328Q307 345 346 349Q381 305 391 329Q391 347 346 349L322 389M346 349L374 384" fill="none" stroke="#84724c" stroke-width="3"/>
 <rect x="324" y="274" width="53" height="65" rx="1" fill="#f3ead3" transform="rotate(10 350 306)"/><text x="351" y="307" text-anchor="middle" font-size="15" fill="#4b523d">${s.recipe.name}</text>
 <g id="seal" opacity="0"><rect x="329" y="356" width="43" height="43" rx="2" fill="none" stroke="#a44f3b" stroke-width="3" transform="rotate(-8 350 377)"/><text x="350" y="385" text-anchor="middle" fill="#a44f3b" font-size="25">成</text></g></g>
 <text x="350" y="500" text-anchor="middle" class="scene-caption">折纸、束绳，落下一枚印</text>`;
 return `<svg id="work-svg" viewBox="0 0 700 550" role="img" aria-label="${s.stage==='cook'?'陶药煲与炉火':s.stage==='pill'?'制丸药匾':s.stage==='pack'||s.stage==='done'?'纸包与棉绳':'石臼、木杵与备药盘'}">${defs}${body}</svg><div id="dust" aria-hidden="true"></div>`;
}
