export const herbs = {
 mulberry:{name:'桑叶',en:'Mulberry leaf',shape:'leaf'},
 chrysanthemum:{name:'菊花',en:'Chrysanthemum',img:'GA0000736a00.webp'},
 almond:{name:'苦杏仁',en:'Bitter apricot seed',img:'almond.jpg',classId:3,photo:true},
 forsythia:{name:'连翘',en:'Forsythia fruit',img:'GA0000684a00.webp',classId:8},
 mint:{name:'薄荷',en:'Mint',shape:'leaf',late:true},
 platycodon:{name:'桔梗',en:'Platycodon root',img:'GA0000396a00.webp'},
 licorice:{name:'甘草',en:'Licorice root',img:'GA0000366a00.webp'},
 reed:{name:'芦根',en:'Reed rhizome',shape:'root'},
 jujube:{name:'炒酸枣仁',en:'Prepared sour jujube seed',img:'GA0003491a00.webp',note:'原药材参考图；炒制状态为游戏示意'},
 chuanxiong:{name:'川芎',en:'Chuanxiong rhizome',img:'GA0000185a00.webp'},
 anemarrhena:{name:'知母',en:'Anemarrhena rhizome',img:'GA0000227a00.webp'},
 poria:{name:'茯苓',en:'Poria',shape:'cube'},
 hawthorn:{name:'山楂',en:'Hawthorn fruit',img:'hawthorn.jpg',classId:6,photo:true},
 ferment:{name:'神曲',en:'Medicated leaven',shape:'cube'},
 pinellia:{name:'半夏（炮制饮片）',en:'Prepared pinellia',shape:'slice',note:'铺内预备的炮制饮片；不模拟生半夏炮制'},
 peel:{name:'陈皮',en:'Tangerine peel',img:'GA0000748a00.webp'},
 radish:{name:'莱菔子',en:'Radish seed',shape:'seed'},
 goji:{name:'枸杞子',en:'Goji berry',img:'GA0000733a00.webp',classId:11}
};
export const recipes = [
 {id:'sangju',name:'桑菊饮',en:'Mulberry & Chrysanthemum Decoction',chapter:'春日咳声',context:'《温病条辨》记载的风温初起、咳嗽而身热不甚情境。这里，你按已写好的方笺备药。',book:'《温病条辨》',source:'https://sys01.lib.hkbu.edu.hk/cmed/cmfid/detail.php?id=F00009',kind:'decoction',ingredients:['mulberry','chrysanthemum','almond','forsythia','mint','platycodon','licorice','reed'],grind:['almond'],grindNote:'仅将铺内备好的杏仁饮片轻捣；叶、花与其他饮片不磨成粉。',late:'mint',distractors:['goji','peel']},
 {id:'suanzao',name:'酸枣仁汤',en:'Sour Jujube Seed Decoction',chapter:'夜半未眠',context:'《金匮要略》里的虚烦失眠情境。辨证与处方已完成，你只负责这帖药的制作工序。',book:'《金匮要略》',source:'https://sys01.lib.hkbu.edu.hk/cmed/cmfid/detail.php?id=F00097',kind:'decoction',ingredients:['jujube','chuanxiong','licorice','anemarrhena','poria'],grind:['jujube'],grindNote:'将炒酸枣仁轻捣开裂，其余饮片保留原形。',distractors:['goji','chrysanthemum']},
 {id:'baohe',name:'保和丸',en:'Baohe Water Pills',chapter:'食后胀满',context:'《丹溪心法》记载的食滞、脘腹痞满情境。这一关采用浸大数据库所列的水泛丸做法。',book:'《丹溪心法》',source:'https://sys01.lib.hkbu.edu.hk/cmed/cmfid/detail.php?id=F00176',kind:'pill',ingredients:['hawthorn','ferment','pinellia','poria','peel','forsythia','radish'],grind:'all',grindNote:'本关依资料所列“共为末，水泛为丸”：研末后，以游戏化的润水、滚动制丸。',distractors:['goji','chrysanthemum']}
];
export const modelNames=['草豆蔻','砂仁','白豆蔻','苦杏仁','木瓜','山茱萸','山楂','小茴香','连翘','栀子','地肤子','枸杞子','乌梅','桃仁','补骨脂','金樱子','覆盆子','五味子','川楝子','瓜蒌皮'];
export const sources=[
 ['桑菊饮 · HKBU 中药方剂图像数据库',recipes[0].source,'组成、传统情境、薄荷后下。'],
 ['酸枣仁汤 · HKBU 中药方剂图像数据库',recipes[1].source,'组成、出处与水煎剂型。'],
 ['保和丸 · HKBU 中药方剂图像数据库',recipes[2].source,'组成与“共为末，水泛为丸”。方歌另记炊饼制丸，属于不同制法记载。'],
 ['煎药常识 · 香港卫生署中医药规管办公室','https://www.cmro.gov.hk/html/b5/useful_information/public_health/pamphlet/Preparing_Herbal_Decoctions.html','浸润、先煮沸再调小火、搅拌、滤渣；煎干煎焦不得重新加水翻煎。'],
 ['苦杏仁临方捣碎 · 药学学报研究','https://castjournals.cast.org.cn/joweb/yxxb/CN/1210516743479497109','杏仁捣碎的工艺依据。'],
 ['中药饮片标准 · 深圳地方标准','https://amr.sz.gov.cn/attachment/1/1195/1195257/9772233.pdf','酸枣仁用时捣碎的资料依据。'],
 ['Homeostasis · OpenStax Anatomy & Physiology','https://openstax.org/books/anatomy-and-physiology/pages/1-5-homeostasis','体温调节的负反馈启发本游戏的可选恒稳风门。'],
 ['NB-TCM-CHM 数据集论文','https://pmc.ncbi.nlm.nih.gov/articles/PMC11063984/','20 类药材图像识别训练数据；山楂、苦杏仁示例照片来自该数据集。'],
 ['香港中药标本馆','https://www.cmherbarium.gov.hk/','本项目已有的药材抠图、真实源模型渲染图。逐图来源见 assets/provenance.json。']
];
