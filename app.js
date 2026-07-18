const p = text => text.split(";").map(item => item.split("|"));

const GROUPS = [
  { id:"identity", title:"基础身份", desc:"年龄、文化背景与角色定位", fields:{
    age:{label:"年龄",v:p("18岁|18 years old;20岁|20 years old;22岁|22 years old;24岁|24 years old;26岁|26 years old;28岁|28 years old;30岁|30 years old;32岁|32 years old;35岁|35 years old;38岁|38 years old;42岁|42 years old;46岁|46 years old;50岁|50 years old;55岁|55 years old;60岁|60 years old")},
    nationality:{label:"国籍背景",v:p("中国|Chinese;日本|Japanese;韩国|Korean;泰国|Thai;越南|Vietnamese;菲律宾|Filipino;印度尼西亚|Indonesian;马来西亚|Malaysian;印度|Indian;巴基斯坦|Pakistani;土耳其|Turkish;黎巴嫩|Lebanese;英国|British;法国|French;德国|German;意大利|Italian;西班牙|Spanish;俄罗斯|Russian;美国|American;加拿大|Canadian;墨西哥|Mexican;巴西|Brazilian;阿根廷|Argentinian;澳大利亚|Australian;混合文化背景|multicultural background")},
    ethnicity:{label:"外貌族裔",v:p("东亚面孔|East Asian features;东北亚面孔|Northeast Asian features;东南亚面孔|Southeast Asian features;南亚面孔|South Asian features;中亚面孔|Central Asian features;中东面孔|Middle Eastern features;地中海面孔|Mediterranean features;北欧面孔|Nordic features;东欧面孔|Eastern European features;西欧面孔|Western European features;非洲面孔|African features;北非面孔|North African features;拉丁裔面孔|Latino features;太平洋岛民面孔|Pacific Islander features;欧亚混血感|Eurasian mixed features;多族裔混合感|multi-ethnic mixed features")},
    occupation:{label:"角色职业",v:p("大学生|university student;建筑师|architect;程序员|software engineer;摄影师|photographer;设计师|designer;医生|doctor;律师|lawyer;教师|teacher;厨师|chef;咖啡师|barista;音乐人|musician;演员|actor;模特|fashion model;作家|writer;运动员|athlete;健身教练|fitness coach;创业者|entrepreneur;商务人士|business professional;手工艺人|artisan;旅行者|traveler;自由职业者|freelancer;研究员|researcher")},
    mbti:{label:"MBTI",v:p("INTJ|INTJ personality;INTP|INTP personality;ENTJ|ENTJ personality;ENTP|ENTP personality;INFJ|INFJ personality;INFP|INFP personality;ENFJ|ENFJ personality;ENFP|ENFP personality;ISTJ|ISTJ personality;ISFJ|ISFJ personality;ESTJ|ESTJ personality;ESFJ|ESFJ personality;ISTP|ISTP personality;ISFP|ISFP personality;ESTP|ESTP personality;ESFP|ESFP personality")}
  }},
  { id:"face", title:"脸部五官", desc:"拆分脸型、眉眼、鼻唇与皮肤细节", fields:{
    faceShape:{label:"脸型",v:p("窄长脸|narrow long face;椭圆脸|oval face;方脸|square face;倒三角脸|inverted triangle face;菱形脸|diamond-shaped face;圆脸|round face;心形脸|heart-shaped face;宽额窄颌|broad forehead and narrow jaw;高颧骨瘦脸|lean face with high cheekbones;骨感轮廓|angular bony face;柔和轮廓|soft facial contours;成熟宽脸|mature broad face")},
    jaw:{label:"下颌与下巴",v:p("清晰下颌线|defined jawline;方正下颌|square jaw;柔和下颌线|soft jawline;窄下巴|narrow chin;宽下巴|broad chin;微翘下巴|slightly upturned chin;圆润下巴|rounded chin;轻微双下巴|subtle double chin;有下巴沟|cleft chin;短下巴|short chin;突出下颌|prominent jaw")},
    brows:{label:"眉毛",v:p("浓密平眉|thick straight eyebrows;自然剑眉|natural angled eyebrows;细长眉|slender long eyebrows;柔和弧形眉|soft arched eyebrows;粗犷杂眉|rugged untamed eyebrows;浅色眉毛|light-colored eyebrows;眉峰明显|defined eyebrow arches;低眉骨|low brow ridge;深眉骨|prominent brow ridge;整齐修眉|neatly groomed eyebrows;左右略不对称|slightly asymmetric eyebrows")},
    eyes:{label:"眼型",v:p("深邃杏眼|deep almond-shaped eyes;细长凤眼|narrow upturned eyes;内双眼|hooded double-lid eyes;单眼皮|monolid eyes;平行双眼皮|parallel double eyelids;下垂眼|downturned eyes;上挑眼|upturned eyes;圆眼|round eyes;狭长眼|narrow elongated eyes;深眼窝|deep-set eyes;浅眼窝|shallow-set eyes;卧蚕明显|defined under-eye fullness;大小眼轻微|subtly uneven eyes;锐利目光|sharp piercing gaze;温柔眼神|gentle eyes")},
    eyeColor:{label:"瞳色",v:p("深棕色|dark brown eyes;黑褐色|near-black brown eyes;琥珀色|amber eyes;浅棕色|light brown eyes;榛绿色|hazel green eyes;橄榄绿色|olive green eyes;灰绿色|gray-green eyes;深蓝色|deep blue eyes;灰蓝色|gray-blue eyes;浅灰色|light gray eyes;异色瞳|heterochromia")},
    nose:{label:"鼻型",v:p("挺直鼻梁|straight nose bridge;高鼻梁|high nose bridge;低鼻梁|low nose bridge;宽鼻翼|broad nostrils;窄鼻翼|narrow nostrils;鹰钩鼻|aquiline nose;希腊鼻|Greek nose;圆润鼻头|rounded nose tip;微翘鼻尖|slightly upturned nose;短鼻|short nose;长鼻|long nose;有轻微驼峰|subtle dorsal hump;鼻骨轮廓清晰|defined nasal structure")},
    lips:{label:"嘴唇",v:p("薄唇|thin lips;上薄下厚|thin upper and fuller lower lip;饱满嘴唇|full lips;唇峰清晰|defined Cupid's bow;宽嘴|wide mouth;小巧嘴型|small mouth;嘴角微扬|slightly upturned mouth corners;嘴角下垂|downturned mouth corners;唇色偏淡|pale natural lips;唇色红润|warm rosy lips;轻抿嘴唇|gently pressed lips")},
    skin:{label:"肤色",v:p("冷白肤色|cool fair skin;暖白肤色|warm fair skin;自然浅肤色|natural light skin;小麦肤色|wheat-toned skin;蜜糖肤色|honey-toned skin;橄榄肤色|olive skin;古铜肤色|bronzed skin;深棕肤色|deep brown skin;冷调棕肤色|cool deep skin;暖调棕肤色|warm deep skin;晒后肤色|sun-kissed skin")},
    skinDetail:{label:"皮肤细节",v:p("细腻自然纹理|fine natural skin texture;可见毛孔|visible pores;少量雀斑|light freckles;鼻梁雀斑|freckles across the nose;轻微痘印|subtle acne marks;脸颊小痣|small cheek mole;眼下小痣|small mole below one eye;日晒斑点|subtle sun spots;轻微泛红|subtle facial redness;眼下淡青|faint under-eye shadows;成熟细纹|natural mature fine lines;轻微疤痕|subtle facial scar;健康光泽|healthy skin glow")}
  }},
  { id:"hair", title:"发型与毛发", desc:"头发、胡须以及身体毛发倾向", fields:{
    hairstyle:{label:"发型",v:p("自然短碎发|natural short textured hair;利落寸头|clean buzz cut;法式短发|French crop;侧分短发|short side-parted hair;中分层次发|layered center-parted hair;三七侧分|70/30 side-part hairstyle;微卷短发|short wavy hair;自然卷中发|medium naturally curly hair;蓬松狼尾|textured wolf cut;背头|slicked-back hair;油头渐变|pompadour fade;短飞机头|short quiff;栗子头|rounded crop haircut;两侧铲短|undercut with short sides;高渐变寸头|high-fade crop;低渐变短发|low-fade short hair;齐肩长发|shoulder-length hair;低马尾|low ponytail;丸子头|man bun;脏辫|dreadlocks;细密辫发|tight braided hair;光头|clean-shaven head;轻微发际线后移|slightly receding hairline;成熟灰白短发|mature salt-and-pepper short hair")},
    hairColor:{label:"发色",v:p("自然黑|natural black hair;柔黑色|soft black hair;深棕色|dark brown hair;栗棕色|chestnut brown hair;浅棕色|light brown hair;亚麻棕|ash brown hair;冷灰色|cool gray hair;银灰色|silver-gray hair;铂金色|platinum blond hair;金棕色|golden brown hair;深金色|dark blond hair;铜红色|copper red hair;酒红色|burgundy hair;蓝黑色|blue-black hair;黑发夹少量白发|black hair with a few gray strands;自然花白|natural salt-and-pepper hair")},
    facialHair:{label:"胡须",v:p("干净无须|clean-shaven;轻微胡茬|light stubble;三日胡茬|three-day stubble;短络腮胡|short full beard;修整络腮胡|neatly groomed full beard;山羊胡|goatee;唇上短须|short mustache;铅笔胡|pencil mustache;锚形胡|anchor beard;范戴克胡|Van Dyke beard;浓密大胡子|thick full beard;花白短须|salt-and-pepper short beard;稀疏胡茬|sparse stubble;下巴短须|short chin beard")},
    bodyHair:{label:"体毛总体",v:p("几乎无体毛|almost no visible body hair;体毛稀少|sparse body hair;体毛自然适中|natural moderate body hair;体毛明显|noticeable body hair;体毛浓密|dense body hair;胸毛轻微|light chest hair;胸毛明显|defined chest hair;腹部有细毛|fine abdominal hair;手臂毛发明显|visible arm hair;腿毛浓密|dense leg hair;手背有细毛|fine hair on the backs of hands;成熟自然体毛|mature natural body hair")}
  }},
  { id:"body", title:"身体比例", desc:"身高、体型、肩背与手部特征", fields:{
    height:{label:"身高",v:p("165cm|165 cm tall;168cm|168 cm tall;170cm|170 cm tall;172cm|172 cm tall;175cm|175 cm tall;178cm|178 cm tall;180cm|180 cm tall;182cm|182 cm tall;185cm|185 cm tall;188cm|188 cm tall;190cm|190 cm tall;195cm|195 cm tall")},
    build:{label:"体型",v:p("纤细清瘦|very slim build;修长匀称|lean and proportioned build;自然标准体型|natural average build;精瘦有肌肉|lean muscular build;紧实运动型|toned athletic build;足球运动员体型|footballer's build;游泳运动员体型|swimmer's build;跑者体型|distance runner's build;健身型身材|fitness-trained physique;宽肩倒三角|broad-shouldered V-shaped build;厚实强壮|solid powerful build;大块肌肉型|heavy muscular build;高挑模特体型|tall runway-model build;微胖结实|stocky build;柔软微胖|soft chubby build;腹部微凸|slightly protruding belly;成熟爸爸型身材|mature dad bod;长腿短躯干|long legs and short torso")},
    shoulders:{label:"肩背",v:p("窄肩|narrow shoulders;自然肩宽|average shoulder width;宽肩|broad shoulders;平直肩线|straight shoulder line;轻微溜肩|slightly sloped shoulders;厚实斜方肌|developed trapezius muscles;挺拔背部|upright back;精瘦背部线条|lean defined back;宽阔背部|wide strong back;轻微圆肩|slightly rounded shoulders")},
    proportions:{label:"身体比例",v:p("七头身自然比例|natural seven-head proportion;八头身模特比例|eight-head model proportions;长腿比例|long-legged proportions;修长四肢|long slender limbs;躯干较长|slightly long torso;腿部结实|powerful legs;腰窄肩宽|narrow waist and broad shoulders;腰胯自然|natural waist and hips;手臂修长|long arms;骨架纤细|fine-boned frame;骨架宽大|large-boned frame;重心稳定|grounded balanced proportions")},
    hands:{label:"手部",v:p("修长手指|long slender fingers;骨节分明的手|bony defined hands;宽大手掌|large broad hands;自然普通手型|natural average hands;手背青筋轻微|subtle veins on the hands;粗糙劳动者双手|rough working hands;保养整洁的手|well-groomed clean hands;短而有力的手指|short strong fingers;戴简洁戒指|wearing a simple ring;指甲修剪整齐|neatly trimmed nails")}
  }},
  { id:"presence", title:"气质神态", desc:"性格外显、表情与视线，与身体姿态分开选择", fields:{
    mood:{label:"气质",v:p("清爽干净|fresh and clean-cut;安静克制|quiet and restrained;成熟可靠|mature and dependable;沉稳理性|calm and rational;温柔亲和|gentle and approachable;阳光开朗|bright and cheerful;自信从容|confident and composed;疏离冷峻|distant and cool;神秘内敛|mysterious and reserved;野性粗犷|wild and rugged;文艺敏感|artistic and sensitive;知性书卷气|intellectual and bookish;优雅绅士|elegant gentlemanly;街头不羁|rebellious streetwise;复古怀旧|nostalgic and retro;中性柔美|androgynous and delicate;运动活力|sporty and energetic;疲惫松弛|tired and relaxed;精英干练|sharp professional;邻家自然|natural boy-next-door;乐队主唱气质|indie band frontman aura;户外冒险感|outdoorsy adventurous aura;极简时尚感|minimal fashion-forward aura;老派硬汉气质|old-school tough-guy aura")},
    expression:{label:"表情",v:p("自然中性表情|natural neutral expression;嘴角轻微上扬|subtle half-smile;温和微笑|gentle smile;开朗露齿笑|open toothy smile;严肃凝视|serious steady gaze;若有所思|thoughtful expression;略带疲惫|slightly tired expression;自信挑眉|confident raised eyebrow;回头浅笑|glancing back with a faint smile;放松闭眼|relaxed closed eyes;专注看向远处|focused gaze into the distance;低头沉思|looking down pensively;轻微皱眉|subtle frown;冷淡直视镜头|cool direct eye contact;害羞回避目光|shy averted gaze;大笑瞬间|caught mid-laugh")}
  }},
  { id:"wardrobe", title:"穿搭造型", desc:"上装、下装、外套、鞋履与配饰；可选无上装/无下装，默认仅保留内裤", fields:{
    top:{label:"上装",v:p("纯白棉质T恤|plain white cotton T-shirt;黑色合身T恤|fitted black T-shirt;宽松印花T恤|oversized graphic T-shirt;白色牛津衬衫|white Oxford shirt;蓝色条纹衬衫|blue striped shirt;亚麻立领衬衫|linen band-collar shirt;黑色高领针织衫|black turtleneck sweater;灰色圆领针织衫|gray crewneck knit;复古Polo衫|vintage polo shirt;运动背心|athletic tank top;连帽卫衣|hooded sweatshirt;亨利领长袖衫|long-sleeve Henley shirt;丝质宽松衬衫|relaxed silk shirt;工装衬衫|utility work shirt;橄榄球针织上衣|rugby knit top;无袖针织背心|sleeveless knit vest;合身运动上衣|fitted athletic top;做旧乐队T恤|distressed band T-shirt")},
    bottom:{label:"下装",v:p("深色直筒西裤|dark straight-leg trousers;宽松阔腿西裤|relaxed wide-leg trousers;浅蓝直筒牛仔裤|light blue straight jeans;深色修身牛仔裤|dark slim jeans;黑色工装裤|black cargo trousers;卡其休闲裤|khaki chinos;灰色运动裤|gray sweatpants;尼龙机能裤|technical nylon trousers;复古灯芯绒裤|vintage corduroy trousers;百慕大短裤|Bermuda shorts;运动短裤|athletic shorts;皮质长裤|leather trousers;亚麻宽松长裤|relaxed linen trousers;水洗做旧牛仔裤|washed distressed jeans;高腰褶裥长裤|high-waisted pleated trousers;军绿色疲劳裤|olive fatigue pants")},
    outerwear:{label:"外套",v:p("无外套|no outerwear;剪裁黑西装|tailored black blazer;深蓝双排扣西装|navy double-breasted suit jacket;复古皮夹克|vintage leather jacket;短款牛仔夹克|cropped denim jacket;橄榄绿飞行夹克|olive bomber jacket;长款羊毛大衣|long wool overcoat;卡其风衣|khaki trench coat;法式工装夹克|French chore jacket;粗花呢西装|tweed blazer;机能冲锋衣|technical shell jacket;复古棒球夹克|vintage varsity jacket;针织开衫|knit cardigan;军装野战夹克|military field jacket;麂皮夹克|suede jacket;宽松连帽外套|oversized hooded jacket;羽绒马甲|puffer vest;亚麻休闲西装|linen casual blazer")},
    shoes:{label:"鞋履",v:p("白色低帮球鞋|white low-top sneakers;黑色皮质德比鞋|black leather Derby shoes;棕色乐福鞋|brown loafers;复古跑鞋|retro running shoes;高帮帆布鞋|high-top canvas sneakers;厚底军靴|chunky combat boots;切尔西靴|Chelsea boots;登山靴|hiking boots;简洁凉鞋|minimal sandals;皮质拖鞋|leather mules;篮球鞋|basketball sneakers;滑板鞋|skate shoes;牛津皮鞋|Oxford shoes;沙漠靴|desert boots;赤脚|barefoot")},
    accessories:{label:"配饰",v:p("无配饰|no accessories;细框眼镜|thin-frame glasses;黑框眼镜|black-frame glasses;复古太阳镜|vintage sunglasses;金属腕表|metal wristwatch;皮革腕表|leather-strap watch;细银项链|thin silver necklace;珍珠项链|pearl necklace;简洁耳钉|minimal stud earring;单侧耳环|single hoop earring;针织帽|knit beanie;棒球帽|baseball cap;丝巾|silk neck scarf;皮革腰带|leather belt;帆布托特包|canvas tote bag;斜挎包|crossbody bag;多枚戒指|several rings;领带与领带夹|tie with a tie clip;无线耳机|wireless earbuds;相机挂在胸前|camera hanging from the neck")}
  }},
  { id:"camera", title:"画面与镜头", desc:"场景、光线、构图和影像质感", fields:{
    scene:{label:"场景",v:p("纯白摄影棚|clean white studio;浅灰无缝背景|light gray seamless backdrop;黑色摄影棚|black photo studio;粗糙水泥墙前|against a raw concrete wall;极简公寓|minimal apartment interior;午后咖啡馆|cafe in the afternoon;图书馆书架间|between library shelves;现代办公室|modern office;建筑事务所|architecture studio;工业风工作室|industrial workshop;大学校园|university campus;学校走廊|school corridor;老城区街道|old-town street;雨后城市路口|city intersection after rain;夜晚霓虹街区|neon-lit street at night;地铁站台|subway platform;空旷停车场|empty parking structure;便利店门口|outside a convenience store;海边阴天|overcast seaside;港口码头|harbor pier;森林小径|forest trail;高山营地|mountain campsite;健身房|modern gym;篮球场边|outdoor basketball court;酒店走廊|hotel corridor;屋顶天台|urban rooftop;复古汽车旁|beside a vintage car;后台化妆间|backstage dressing room;厨房工作台|kitchen worktop;卧室清晨|bedroom in the early morning")},
    lighting:{label:"光线",v:p("柔和自然窗光|soft natural window light;阴天漫射光|diffused overcast light;清晨冷调光|cool early-morning light;金色日落侧逆光|golden-hour rim light;正午硬光与阴影|hard midday light with strong shadows;伦勃朗布光|Rembrandt lighting;蝴蝶光|butterfly lighting;分割光|split lighting;柔光箱正面光|frontal softbox lighting;顶灯戏剧光|dramatic overhead lighting;低调单侧光|low-key single side light;轮廓逆光|strong rim backlight;百叶窗光影|venetian-blind shadows;霓虹蓝红混合光|mixed blue and red neon lighting;暖色室内灯|warm practical interior lighting;冷白荧光灯|cool fluorescent lighting;闪光灯直闪|direct on-camera flash;舞台聚光灯|stage spotlight;烛光|candlelight;汽车灯掠过|passing car headlights")},
    framing:{label:"景别构图",v:p("脸部特写|extreme facial close-up;头肩肖像|head-and-shoulders portrait;胸像|chest-up portrait;半身构图|waist-up composition;膝上构图|three-quarter body portrait;全身人像|full-body portrait;环境人像|environmental portrait;中心对称构图|centered symmetrical composition;三分法构图|rule-of-thirds composition;大量负空间|generous negative space;紧凑裁切|tight editorial crop;宽银幕环境构图|wide cinematic environmental composition;人物居左|subject positioned on the left;人物居右|subject positioned on the right;前景遮挡构图|foreground-framed composition;镜面反射构图|mirror-reflection composition")},
    angle:{label:"机位角度",v:p("平视机位|eye-level camera;轻微低机位|slightly low camera angle;明显低机位|dramatic low angle;轻微俯拍|slightly high angle;正面视角|straight-on view;四分之三视角|three-quarter view;侧面轮廓|profile view;背面回望视角|rear view looking back;近距离广角|close wide-angle view;远距离长焦|distant telephoto view;腰部高度机位|waist-level camera;贴近地面机位|ground-level camera;肩后视角|over-the-shoulder view;倾斜荷兰角|subtle Dutch angle")},
    lens:{label:"镜头语言",v:p("35mm纪实镜头|35mm documentary lens;50mm标准镜头|50mm standard lens;85mm人像镜头|85mm portrait lens;105mm人像压缩|105mm compressed portrait lens;135mm长焦人像|135mm telephoto portrait lens;24mm环境广角|24mm environmental wide angle;28mm街拍镜头|28mm street-photography lens;中画幅质感|medium-format look;浅景深背景虚化|shallow depth of field with bokeh;深景深环境清晰|deep focus with clear environment;轻微运动模糊|subtle motion blur;手持抓拍质感|handheld candid feel")},
    texture:{label:"画面质感",v:p("高端商业人像|high-end commercial portrait;自然纪实摄影|natural documentary photography;时尚杂志大片|fashion editorial photography;街头抓拍|candid street photography;智能手机直出|authentic smartphone snapshot;胶片扫描质感|scanned film texture;柯达暖调胶片|warm Kodak film look;富士清冷胶片|cool Fujifilm look;黑白银盐照片|black-and-white silver-gelatin photograph;低饱和电影剧照|desaturated cinematic still;高对比戏剧影像|high-contrast dramatic image;柔和复古照片|soft vintage photograph;日系清透摄影|airy Japanese photography;欧美时装目录|Western fashion catalog;动漫角色设定图|anime character reference sheet;精致漫画插画|polished manga illustration")},
    palette:{label:"色彩倾向",v:p("自然中性色|natural neutral colors;冷灰蓝调|cool gray-blue palette;暖金棕调|warm gold-brown palette;低饱和莫兰迪色|muted Morandi palette;黑白单色|monochrome black and white;高对比黑红|high-contrast black and red;海军蓝与米白|navy and off-white;森林绿与灰|forest green and gray;复古橙青色|retro orange and teal;柔和粉蓝色|soft pink and blue;霓虹蓝紫色|neon blue and violet;富士胶片青绿色|Fujifilm-inspired cyan-green;日落暖橙色|sunset warm orange;暗调大地色|dark earthy tones")}
  }}
];

// V3 expands the same character profile instead of creating disconnected generators.
Object.assign(GROUPS.find(g=>g.id==="identity").fields,{
  nameRule:{label:"姓名规则",v:p("生成符合国籍的自然姓名|generate a natural name matching the nationality;仅显示名字|display given name only;显示完整姓名|display a full name;使用英文艺名|use an English stage name;使用简洁昵称|use a short nickname;不显示姓名|do not display a name")},
  era:{label:"时代设定",v:p("当代2020年代|contemporary 2020s;近未来2030年代|near-future 2030s;2000年代|2000s era;1990年代|1990s era;1980年代|1980s era;1970年代|1970s era;1960年代|1960s era;昭和复古时期|retro Showa-era setting;维多利亚晚期|late Victorian era;架空现代|alternate modern era;无明确时代|timeless setting")}
});

Object.assign(GROUPS.find(g=>g.id==="body").fields,{
  weight:{label:"体重",v:p("50kg|50 kg body weight;55kg|55 kg body weight;60kg|60 kg body weight;65kg|65 kg body weight;68kg|68 kg body weight;70kg|70 kg body weight;72kg|72 kg body weight;75kg|75 kg body weight;78kg|78 kg body weight;80kg|80 kg body weight;82kg|82 kg body weight;85kg|85 kg body weight;88kg|88 kg body weight;90kg|90 kg body weight;95kg|95 kg body weight;100kg|100 kg body weight;105kg|105 kg body weight;110kg|110 kg body weight;120kg|120 kg body weight;130kg|130 kg body weight")},
  shoeSize:{label:"脚码 / 脚长",v:p("23.5cm / EU 37|23.5 cm foot length, EU 37;24cm / EU 38|24 cm foot length, EU 38;24.5cm / EU 39|24.5 cm foot length, EU 39;25cm / EU 40|25 cm foot length, EU 40;25.5cm / EU 40.5|25.5 cm foot length, EU 40.5;26cm / EU 41|26 cm foot length, EU 41;26.5cm / EU 42|26.5 cm foot length, EU 42;27cm / EU 42.5|27 cm foot length, EU 42.5;27.5cm / EU 43|27.5 cm foot length, EU 43;28cm / EU 44|28 cm foot length, EU 44;28.5cm / EU 44.5|28.5 cm foot length, EU 44.5;29cm / EU 45|29 cm foot length, EU 45;29.5cm / EU 46|29.5 cm foot length, EU 46;30cm / EU 47|30 cm foot length, EU 47;30.5cm / EU 47.5|30.5 cm foot length, EU 47.5;31cm / EU 48|31 cm foot length, EU 48;32cm / EU 49|32 cm foot length, EU 49")},
  footShape:{label:"脚型",v:p("标准埃及脚|standard Egyptian foot shape;希腊脚，第二趾较长|Greek foot shape with longer second toe;罗马脚，前三趾齐平|Roman foot shape with first three toes aligned;方形脚趾|square toe line;脚趾修长|long slender toes;脚趾短而紧凑|short compact toes;前掌宽阔|broad forefoot;脚型窄长|narrow elongated feet;脚背偏高|high instep;脚背偏低|low instep;足弓明显|pronounced arch;足弓较平|low arch;运动员型结实脚部|strong athletic feet;自然轻微外翻|subtle natural outward angle")},
  footWidth:{label:"脚掌宽度",v:p("很窄|very narrow feet;偏窄|narrow feet;标准宽度|standard-width feet;略宽|slightly wide feet;宽脚掌|wide feet;前掌宽后跟窄|wide forefoot and narrow heel;前后均匀|even forefoot and heel width;厚实脚掌|thick substantial feet")}
});

const hairGroup=GROUPS.find(g=>g.id==="hair");
delete hairGroup.fields.bodyHair;

const bodyHairGroup={id:"bodyhair",title:"精细体毛",desc:"分别控制胸、腹、四肢、腋下、手足与背部毛发",fields:{
  hairOverall:{label:"体毛总体倾向",v:p("几乎无体毛|almost hairless body;体毛很少|very sparse body hair;体毛偏少|light body hair;自然适中|natural moderate body hair;略微明显|slightly noticeable body hair;明显浓密|noticeably dense body hair;非常浓密|very dense body hair;成熟粗硬体毛|mature coarse body hair;细软浅色体毛|fine light-colored body hair;分布不均的自然体毛|naturally uneven body-hair distribution")},
  chestHair:{label:"胸毛",v:p("无胸毛|no chest hair;仅乳晕周围少量|a few hairs around the areolae;胸骨中央细线|thin line along the sternum;轻薄自然胸毛|light natural chest hair;上胸局部胸毛|hair concentrated on the upper chest;均匀适中胸毛|even moderate chest hair;中央浓密两侧渐淡|dense center fading toward the sides;宽范围浓密胸毛|broad dense chest hair;卷曲浓密胸毛|dense curly chest hair;浅色不明显胸毛|subtle light-colored chest hair;花白成熟胸毛|mature salt-and-pepper chest hair")},
  abdominalHair:{label:"腹毛",v:p("无腹毛|no abdominal hair;肚脐周围少量|a few hairs around the navel;腹部细软绒毛|fine soft abdominal hair;腹中线细毛|thin hair along the abdominal midline;上腹稀疏下腹较多|sparse upper abdomen and fuller lower abdomen;均匀适中腹毛|even moderate abdominal hair;腹部明显浓密|noticeably dense abdominal hair;卷曲腹毛|curly abdominal hair;浅色腹毛|light-colored abdominal hair;花白成熟腹毛|salt-and-pepper abdominal hair")},
  happyTrail:{label:"肚脐下方毛线",v:p("无毛线|no happy trail;极细短毛线|very thin short happy trail;细直毛线|thin straight happy trail;自然中等毛线|natural medium happy trail;明显窄毛线|defined narrow happy trail;宽而浓密毛线|broad dense happy trail;下方逐渐浓密|gradually denser below the navel;轻微弯曲毛线|slightly curved happy trail;浅色不明显毛线|subtle light-colored happy trail;花白毛线|salt-and-pepper happy trail")},
  armpitHair:{label:"腋毛",v:p("几乎无腋毛|almost no underarm hair;修剪很短|closely trimmed underarm hair;稀疏自然|sparse natural underarm hair;自然适中|natural moderate underarm hair;浓密但整齐|dense but neat underarm hair;浓密蓬松|dense full underarm hair;卷曲腋毛|curly underarm hair;浅色腋毛|light-colored underarm hair;向上臂少量延伸|slightly extending toward the upper arm")},
  armHair:{label:"手臂毛发",v:p("几乎无臂毛|almost no arm hair;上臂稀少前臂略多|sparse upper-arm hair and slightly fuller forearm hair;细软臂毛|fine soft arm hair;自然适中臂毛|natural moderate arm hair;前臂毛发明显|noticeable forearm hair;整条手臂浓密|dense hair along the entire arms;粗硬深色臂毛|coarse dark arm hair;浅色臂毛|light-colored arm hair;花白成熟臂毛|salt-and-pepper arm hair")},
  handHair:{label:"手背与指毛",v:p("手背无毛|hairless backs of hands;手背少量细毛|a few fine hairs on the backs of hands;仅指节有毛|hair only on the knuckles;手背自然适中|natural moderate hair on the backs of hands;指背有细毛|fine hair on the fingers;手背与指节明显|noticeable hair on hands and knuckles;浓密粗硬手毛|dense coarse hand hair;浅色手毛|light-colored hand hair")},
  thighHair:{label:"大腿毛",v:p("几乎无大腿毛|almost hairless thighs;稀疏细软|sparse fine thigh hair;自然适中|natural moderate thigh hair;大腿外侧较多|more hair on the outer thighs;大腿内侧较少|less hair on the inner thighs;均匀明显|even noticeable thigh hair;浓密粗硬|dense coarse thigh hair;卷曲浓密|dense curly thigh hair;浅色不明显|subtle light-colored thigh hair")},
  legHair:{label:"小腿毛",v:p("几乎无小腿毛|almost hairless lower legs;稀疏小腿毛|sparse lower-leg hair;细软均匀|fine even lower-leg hair;自然适中|natural moderate lower-leg hair;胫骨处较少两侧较多|less hair on the shin and more on the sides;明显浓密|noticeably dense lower-leg hair;非常浓密粗硬|very dense coarse lower-leg hair;卷曲小腿毛|curly lower-leg hair;浅色小腿毛|light-colored lower-leg hair;花白成熟小腿毛|salt-and-pepper lower-leg hair")},
  footHair:{label:"脚背与趾毛",v:p("脚背无毛|hairless tops of feet;脚背少量细毛|a few fine hairs on the tops of feet;仅大脚趾有毛|hair only on the big toes;趾节少量毛发|a few hairs on the toe joints;脚背自然适中|natural moderate hair on the tops of feet;脚背与脚趾明显|noticeable hair on feet and toes;浓密脚毛|dense foot hair;浅色脚毛|light-colored foot hair")},
  backHair:{label:"背部毛发",v:p("背部无毛|hairless back;后颈少量细毛|a little fine hair below the neck;肩胛少量毛发|a little hair around the shoulder blades;下背部少量毛发|a little hair on the lower back;背部稀疏自然|sparse natural back hair;上背部适中|moderate upper-back hair;背部毛发明显|noticeable back hair;背部浓密|dense back hair;浅色不明显背毛|subtle light-colored back hair")},
  hairTexture:{label:"体毛质地",v:p("细软顺直|fine and straight body hair;短而柔软|short soft body hair;自然微卷|naturally wavy body hair;明显卷曲|noticeably curly body hair;粗硬顺直|coarse straight body hair;粗硬卷曲|coarse curly body hair;深色高对比|dark high-contrast body hair;浅色低对比|light low-contrast body hair;黑色夹少量白毛|dark body hair with a few gray strands")}
}};
GROUPS.splice(GROUPS.findIndex(g=>g.id==="body"),0,bodyHairGroup);

const underwearGroup={id:"underwear",title:"内裤与袜子",desc:"控制初始人物的内裤版型，以及服装图中的袜子细节",fields:{
  underwearType:{label:"内裤类型",v:p("经典平角内裤|classic boxer briefs;短腿平角内裤|trunk-style boxer briefs;中长腿平角内裤|mid-length boxer briefs;长腿平角内裤|long-leg boxer briefs;宽松四角裤|loose boxer shorts;三角内裤|classic briefs;低腰三角内裤|low-rise briefs;高开衩运动三角裤|high-cut athletic briefs;运动压缩短裤|athletic compression shorts;无痕贴身内裤|seamless fitted underwear;复古罗纹内裤|retro ribbed underwear;柔软针织家居短裤|soft knit lounge shorts")},
  underwearRise:{label:"内裤腰位",v:p("超低腰|ultra-low rise;低腰|low rise;自然中腰|natural mid rise;标准腰位|standard rise;高腰复古|high-rise retro fit;腰头位于髋骨下方|waistband sitting below the hip bones;腰头位于自然腰线|waistband at the natural waist")},
  underwearLength:{label:"裤腿长度",v:p("无裤腿三角型|brief cut with no leg;极短裤腿|very short leg;大腿根短裤腿|upper-thigh trunk length;大腿上段|upper-thigh length;大腿中段|mid-thigh length;接近膝上|long leg ending above the knee;左右裤腿长度一致|even leg length;轻微弧形裤脚|slightly curved leg opening")},
  underwearMaterial:{label:"内裤材质",v:p("精梳棉|combed cotton;棉莫代尔|cotton-modal blend;柔软莫代尔|soft modal;竹纤维|bamboo viscose;透气网眼运动面料|breathable athletic mesh;弹力尼龙|stretch nylon;超细纤维|microfiber;罗纹棉|ribbed cotton;莱卡混纺|Lycra blend;丝滑冰丝|silky cooling fabric;羊毛混纺|fine wool blend;环保再生纤维|recycled technical fabric")},
  underwearFit:{label:"内裤贴合度",v:p("自然贴身|naturally fitted;紧密包覆|snug supportive fit;运动压缩感|athletic compression fit;柔软无压迫|soft non-restrictive fit;略微宽松|slightly relaxed fit;宽松垂坠|loose draped fit;立体前裆剪裁|contoured front-pouch construction;无缝平整贴合|seamless smooth fit;大腿围贴合|fitted leg openings;裤脚略松|slightly loose leg openings")},
  underwearWaistband:{label:"内裤腰头",v:p("窄幅同色腰头|narrow tonal waistband;宽幅弹力腰头|wide elastic waistband;无标识纯色腰头|plain unbranded waistband;细条纹腰头|fine-striped waistband;对比色腰头|contrast-color waistband;复古罗纹腰头|retro ribbed waistband;隐藏式无痕腰头|hidden seamless waistband;双层支撑腰头|double-layer supportive waistband;低调几何织纹|subtle geometric woven waistband;小型中央标签|small centered label without a real brand")},
  underwearColor:{label:"内裤颜色",v:p("纯黑色|solid black;炭灰色|charcoal gray;中灰色|medium gray;纯白色|solid white;海军蓝|navy blue;深酒红|deep burgundy;森林绿|forest green;沙色|sand beige;橄榄绿|olive green;钴蓝色|cobalt blue;淡灰蓝|pale blue-gray;砖红色|brick red;深紫色|deep purple;自然肤色|natural nude tone;黑白拼色|black-and-white color blocking;随机协调色|random coordinated color")},
  underwearPattern:{label:"内裤图案",v:p("纯色无图案|solid color with no pattern;细条纹|fine stripes;宽条纹|broad stripes;小格纹|small check pattern;低调几何纹|subtle geometric pattern;点状纹理|micro-dot pattern;迷彩纹|camouflage pattern;复古提花|retro jacquard;同色暗纹|tonal shadow pattern;侧边拼色|contrast side panels;运动速度线|athletic speed-line accents;极简字母织纹|minimal lettered weave without a real brand")},
  sockState:{label:"初始图足部状态",v:p("赤脚，不穿袜子|barefoot with no socks;穿所选袜子|wearing the selected socks;一只穿袜一只赤脚，用于展示|one socked foot and one bare foot for comparison;主视图穿袜，细节图赤脚|socks in the main view and bare feet in detail views")},
  sockType:{label:"袜子类型",v:p("隐形船袜|no-show socks;超短踝袜|low ankle socks;标准踝袜|ankle socks;短筒袜|quarter-crew socks;中筒袜|crew socks;高筒运动袜|high athletic socks;及膝袜|knee-high socks;五指袜|toe socks;压缩运动袜|compression sports socks;罗纹正装袜|ribbed dress socks;厚实登山袜|thick hiking socks;毛圈训练袜|terry training socks;薄透商务袜|fine business socks;家居保暖袜|cozy lounge socks")},
  sockLength:{label:"袜筒造型",v:p("只包住脚底与脚趾|barely covering the sole and toes;袜口在踝骨下|cuff below the ankle bone;袜口齐踝骨|cuff at the ankle bone;袜口高于踝骨|cuff above the ankle;袜口在小腿下段|cuff at the lower calf;袜口在小腿中段|cuff at mid-calf;袜口接近膝下|cuff just below the knee;自然堆叠袜筒|naturally slouched sock shaft;整齐拉直袜筒|neatly pulled-up sock shaft;翻折袜口|folded sock cuff")},
  sockMaterial:{label:"袜子材质",v:p("精梳棉|combed cotton;丝光棉|mercerized cotton;棉尼龙混纺|cotton-nylon blend;美利奴羊毛|merino wool;竹纤维|bamboo viscose;透气网眼针织|breathable mesh knit;厚实毛圈棉|thick terry cotton;弹力压缩织物|stretch compression knit;薄型尼龙|fine nylon;罗纹棉|ribbed cotton;羊绒混纺|cashmere blend;环保再生纱线|recycled technical yarn")},
  sockColor:{label:"袜子颜色",v:p("纯白|solid white;纯黑|solid black;炭灰|charcoal gray;中灰|medium gray;海军蓝|navy blue;米白|off-white;奶油色|cream;森林绿|forest green;酒红|burgundy;钴蓝|cobalt blue;芥末黄|mustard yellow;砖红|brick red;浅灰蓝|pale blue-gray;与内裤同色|matching the underwear color;与鞋履同色|matching the footwear color;随机协调色|random coordinated color")},
  sockPattern:{label:"袜子图案",v:p("纯色无图案|solid color with no pattern;袜口双条纹|two stripes at the cuff;袜口三条纹|three stripes at the cuff;全身细条纹|fine all-over stripes;粗横条纹|broad horizontal stripes;经典菱格纹|classic argyle;小波点|small polka dots;低调几何纹|subtle geometric pattern;复古提花|retro jacquard;脚底撞色|contrast-color sole;脚尖脚跟撞色|contrast toe and heel;极简侧面标记|minimal side mark without a real brand;运动速度线|athletic speed-line pattern;随机趣味小图案|random small novelty motif")},
  sockFit:{label:"袜子质感与贴合",v:p("薄而平滑|thin and smooth;柔软贴脚|soft and close-fitting;罗纹清晰|clearly ribbed texture;厚实有缓冲|thick and cushioned;脚底毛圈加厚|terry-cushioned sole;足弓支撑明显|visible arch support;轻度压缩包裹|light compression fit;高强度运动压缩|firm athletic compression;略微宽松堆叠|slightly loose and slouched;穿着自然有细微褶皱|naturally worn with subtle wrinkles;全新平整|new and perfectly smooth;轻微使用感|subtle realistic wear")}
}};
GROUPS.splice(GROUPS.findIndex(g=>g.id==="presence"),0,underwearGroup);

const sockKeys=["sockState","sockType","sockLength","sockMaterial","sockColor","sockPattern","sockFit"];
const sockFields=Object.fromEntries(sockKeys.map(key=>[key,underwearGroup.fields[key]]));
sockKeys.forEach(key=>delete underwearGroup.fields[key]);
underwearGroup.title="内裤造型";
underwearGroup.desc="独立控制内裤的版型、腰位、裤腿、面料、贴合、腰头与图案";
const socksGroup={id:"socks",title:"袜子造型",desc:"独立控制足部状态、袜型、袜筒、面料、颜色、图案与贴合；选择赤脚时不会生成任何袜子细节",fields:sockFields};
GROUPS.splice(GROUPS.findIndex(g=>g.id==="underwear")+1,0,socksGroup);

// Expand underwear styling options for richer male-character prompt control.
const underwearFields=underwearGroup.fields;
underwearFields.underwearType.v.push(...p("低腰平角内裤|low-rise boxer briefs;高腰支撑平角裤|high-waisted support boxer briefs;无缝平角内裤|seamless boxer briefs;双层前袋平角裤|double-pouch boxer briefs;网眼透气平角裤|mesh ventilated boxer briefs;立体剪裁三角裤|contoured classic briefs;比基尼三角内裤|bikini-style briefs;法式低腰三角裤|French low-rise briefs;泳裤式三角裤|swim-brief style underwear;弹力运动三角裤|stretch athletic briefs;骑行衬垫短裤|cycling liner shorts;瑜伽压缩短裤|yoga compression shorts;抽绳家居短裤|drawstring lounge shorts;侧开衩休闲短裤|side-split lounge shorts;真丝平角短裤|silk boxer shorts;日式舒适平角裤|Japanese comfort trunks;分体前袋内裤|anatomical pouch underwear;紧身训练短裤|fitted training shorts;宽腿家居四角裤|wide-leg lounge boxers;轻量旅行内裤|lightweight travel underwear"));
underwearFields.underwearRise.v.push(...p("中低腰|mid-low rise;中高腰|mid-high rise;髋骨位置腰线|waistband at the hip bones;略高于髋骨|slightly above the hip bones;肚脐下方|sitting just below the navel;覆盖肚脐|covering the navel;深裆高腰|deep high rise;运动中腰支撑|athletic mid-rise support;时尚低腰|fashion low rise;宽腰头高位|high placement with wide waistband;斜裁低腰|angled low-rise cut;自然骨盆线|following the natural pelvic line;可调节抽绳腰位|adjustable drawstring rise;复古高腰位|vintage high waistline;现代中腰|modern mid rise;贴身低中腰|close-fitting low-mid rise;商务中高腰|business mid-high rise;训练支撑高腰|training high-rise support"));
underwearFields.underwearLength.v.push(...p("超短比基尼长|ultra-short bikini length;大腿根极短|micro upper-thigh length;大腿上三分之一|upper-third thigh length;大腿中上段|upper-mid thigh length;大腿中下段|lower-mid thigh length;膝上约五厘米|ending about five centimeters above the knee;膝上约十厘米|ending about ten centimeters above the knee;刚好及膝|ending at the knee;轻微过膝|slightly below the knee;直筒裤脚|straight leg opening;收口弹力裤脚|banded elastic leg opening;开衩裤脚|split-hem leg opening;不对称裤脚|asymmetric hem length;贴合弹力脚口|elastic fitted hem;宽松微喇叭脚口|slightly flared leg opening;双针锁边脚口|double-needle hemmed leg opening;罗纹束口裤脚|ribbed cuff leg opening;自然毛边裤脚|raw-edge leg opening"));
underwearFields.underwearMaterial.v.push(...p("有机棉|organic cotton;长绒棉|pima cotton;丝光棉|mercerized cotton;天丝莱赛尔|Tencel lyocell;铜氨丝|cupro fabric;真丝|pure silk;氨纶混纺|spandex blend;涤纶弹力布|stretch polyester;速干运动面料|quick-dry athletic fabric;凉感科技面料|cooling technical fabric;抗菌功能面料|antibacterial performance fabric;双面针织|double-knit jersey;华夫格针织|waffle knit;羊绒混纺|cashmere blend;丝绒|velvet;网眼涤纶|mesh polyester;空气层面料|air-layer fabric;冰丝莫代尔|cooling modal silk-touch;亚麻混纺|linen blend;碳素磨毛|brushed carbon-finish fabric;尼龙氨纶运动布|nylon-spandex athletic fabric;再生聚酯纤维|recycled polyester fabric"));
underwearFields.underwearFit.v.push(...p("第二层皮肤感|second-skin fit;前部立体支撑|front anatomical support;四向弹力贴合|four-way stretch fit;不勒腿根|non-binding leg openings;腰部无勒痕|no waist indentation;适度提臀塑形|light lifting and shaping fit;运动防滑贴合|athletic stay-put fit;居家松弛感|loungey relaxed fit;裁剪修身|tailored slim fit;袋状前裆宽松|roomy pouch construction;大腿中段束口|mid-thigh grip bands;整体均匀张力|even all-over tension;前紧后松|firmer front and relaxed rear;透气不贴身|breathable non-clinging fit;轻压感包裹|light pressure wrap fit;完全无感穿着|barely-there comfort fit;侧缝平整无痕|smooth side-seam free feel;动态拉伸自如|free dynamic stretch fit;久坐舒适支撑|all-day seated support fit;湿身贴合感|wet-look cling fit"));
underwearFields.underwearWaistband.v.push(...p("中等宽度腰头|medium-width waistband;超宽运动腰头|extra-wide athletic waistband;折叠翻边腰头|folded cuff waistband;抽绳弹力腰头|drawstring elastic waistband;镂空编织腰头|open-knit woven waistband;硅胶防滑腰头|silicone-grip waistband;撞色条纹腰头|contrast-striped waistband;同色暗织腰头|tonal jacquard waistband;软边无勒腰头|soft-edge non-digging waistband;双色拼接腰头|two-tone waistband;哑光织带腰头|matte woven tape waistband;亮面弹力腰头|glossy stretch waistband;印花腰头无品牌|printed waistband without brand logos;超窄细线腰头|ultra-narrow string-style waistband;外翻式复古腰头|folded-over vintage waistband;透气孔眼腰头|perforated breathable waistband;立体织纹腰头|raised woven-texture waistband;扁平无卷边腰头|flat non-rolling waistband;内侧标签隐藏腰头|inner-label hidden waistband;三针加固腰头|triple-stitch reinforced waistband"));
underwearFields.underwearColor.v.push(...p("米白色|off-white;象牙色|ivory;浅灰色|light gray;石板灰|slate gray;深海军|deep navy;天空蓝|sky blue;浅蓝色|light blue;青绿色|teal;薄荷绿|mint green;鼠尾草绿|sage green;卡其棕|khaki brown;巧克力色|chocolate brown;焦糖色|caramel;梅子色|plum;锈橙色|rust orange;芥末黄|mustard yellow;珊瑚色|coral;深墨绿|deep bottle green;雾霾蓝|dusty blue;暖米色|warm beige;炭灰拼白|charcoal with white accents;海军拼灰|navy with gray accents;酒红拼黑|burgundy with black accents;纯色随机|random solid color"));
underwearFields.underwearPattern.v.push(...p("垂直细条纹|vertical pinstripes;水平色块条|horizontal color blocks;苏格兰格纹|tartan plaid;千鸟格|houndstooth;菱形阿盖尔|argyle diamond pattern;抽象水墨纹|abstract ink pattern;热带植物印花|tropical leaf print;海洋条纹|nautical stripes;像素迷彩|pixel camouflage;渐变染色|gradient ombré dye;侧缝撞色条|contrast side stripes;前袋拼色|contrast pouch panel;腰头下方细线|thin accent line below the waistband;满版小字母无品牌|all-over micro lettering without real brands;波浪暗纹|subtle wave texture;菱形提花|diamond jacquard;蜂窝网眼纹|honeycomb mesh pattern;不规则拼布|irregular color-block panels;大理石纹|marble pattern;极简单色徽章位|minimal tonal badge placement without a real brand;斜向细条纹|diagonal fine stripes;同色罗纹肌理|tonal rib texture pattern;边缘滚边撞色|contrast binding edges;随机趣味小印花|random small novelty print"));

const initialGroup={id:"initial",title:"初始出图",desc:"设定只穿内裤的非色情人物参考图、背景与布光",fields:{
  initialOutput:{label:"初始图片类型",v:p("单张全身正面人物照|single full-body front-view portrait;全身正面与侧面双视图|two-view sheet with full-body front and side;全身正面、侧面、背面三视图|three-view sheet with full-body front, side, and back;16:9完整人物参考板|16:9 comprehensive character reference board;正侧背视图加面部特写|front-side-back views with facial close-ups;全身视图加足部正侧底面细节|full-body views plus front, side, and sole details of both feet;全身、面部、手部、足部综合设定表|comprehensive sheet with full body, face, hands, and feet;左右对称站姿对比图|symmetrical standing-pose comparison sheet;摄影棚模特档案照|studio model profile photograph;服装品牌试衣基础模特照|underwear product fit-model photograph;社交头像加全身资料组合|profile portrait plus full-body information sheet;运动员体测档案图|athlete physical-assessment profile image;极简人物建模三视图|minimal character-modeling turnaround;灰模式人体比例参考图|neutral proportion-focused anatomy reference")},
  initialBackground:{label:"初始图背景",v:p("纯白无缝摄影棚|pure white seamless studio;浅灰无缝背景|light gray seamless background;中性灰摄影棚|neutral gray photo studio;深灰渐层背景|dark gray graduated backdrop;纯黑摄影棚|pure black studio;暖白石膏背景|warm white plaster backdrop;冷灰水泥背景|cool gray concrete backdrop;米色布景|beige fabric backdrop;淡蓝灰背景|pale blue-gray backdrop;柔和奶油色背景|soft cream backdrop;医学体测白色空间|clean white physical-assessment room;极简室内自然光|minimal interior with natural light;大型摄影棚虚化背景|large softly blurred photo studio;透明感浅灰背景|airy translucent light-gray backdrop;卡片式分栏背景|clean segmented reference-card background;浅灰网格标尺背景|light gray measurement-grid backdrop")},
  initialLighting:{label:"初始图光线",v:p("均匀柔和正面光|even soft frontal lighting;左右对称双柔光箱|symmetrical twin softboxes;45度主光加柔和补光|45-degree key light with soft fill;自然窗光与白色反光板|natural window light with white bounce;阴天般无影漫射光|shadowless overcast-style diffusion;标准三点布光|standard three-point studio lighting;顶部柔光加前方补光|overhead soft light with frontal fill;轮廓分离侧逆光|rim light for clear edge separation;低对比商业目录光|low-contrast commercial catalog lighting;高对比健身摄影光|high-contrast fitness photography lighting;冷白医学记录光|cool-white clinical documentation lighting;暖调美容人像光|warm beauty-portrait lighting;硬光强调肌肉线条|hard light emphasizing muscle definition;柔光弱化阴影|soft light minimizing shadows;黑背景边缘光|edge lighting against a black background;交叉偏振无反光光线|cross-polarized glare-free lighting")},
  initialPose:{label:"初始图姿势",v:p("自然中立站姿，双臂放松|neutral standing pose with arms relaxed;标准A字站姿|standard A-pose;轻微分腿正面站姿|front pose with feet slightly apart;正面与严格侧面站姿|front and strict side standing views;正侧背统一中立站姿|consistent neutral pose across front, side, and back;一手自然垂落一手扶髋|one arm relaxed and one hand on hip;双臂轻微外展展示体毛|arms slightly abducted to show body hair;肩背自然挺直|upright posture with relaxed shoulders;医学体测标准站姿|standard physical-assessment stance;模特试衣中立站姿|neutral fit-model stance;不收腹的自然站姿|natural stance without sucking in the abdomen;脚部平行完整入镜|feet parallel and fully visible")},
  profileDisplay:{label:"画面资料显示",v:p("不显示任何文字|no text or profile data in the image;右下角简洁资料栏|simple profile panel at the lower right;左侧纵向人物档案栏|vertical character-profile panel on the left;底部单行资料条|single-line profile strip at the bottom;卡片式迷你资料框|compact card-style profile box;技术图纸式标注|technical-sheet annotations;仅显示身高体重脚码|display only height, weight, and shoe size;显示姓名年龄身高体重脚码MBTI|display name, age, height, weight, shoe size, and MBTI;显示完整人物摘要|display a complete character summary;日英双语资料栏|bilingual Japanese-English profile panel;中英双语资料栏|bilingual Chinese-English profile panel")},
  detailFocus:{label:"细节重点",v:p("全身比例优先|prioritize full-body proportions;面部一致性优先|prioritize facial consistency;体毛分布清晰可见|clearly show body-hair distribution;内裤版型与面料优先|prioritize underwear fit and fabric;手部结构清晰|clearly show hand anatomy;双脚形状与足弓清晰|clearly show foot shape and arches;正侧背轮廓一致|maintain consistent front-side-back silhouette;身高体重视觉合理|make height and weight visually plausible;皮肤纹理与毛发真实|prioritize realistic skin and hair texture;均衡展示全部细节|balance all character details")}
}};
GROUPS.splice(GROUPS.findIndex(g=>g.id==="camera"),0,initialGroup);

// Reference-board layouts use explicit panel maps so image models do not collapse them into a basic turnaround.
initialGroup.fields.initialOutput.v=p("标准综合人物资料板（推荐）|standard comprehensive character dossier board;极简综合人物资料板|minimal comprehensive character dossier board;杂志编辑式人物资料板|editorial magazine-style character dossier;技术蓝图式人物设定板|technical blueprint-style character sheet;正面与侧面全身双视图|two-view sheet with full-body front and strict side;正面、侧面、背面全身三视图|three-view sheet with full-body front, side, and back;全身加面部正侧特写板|full-body sheet with front and profile facial close-ups;全身加手足细节板|full-body sheet with hand and foot detail panels;全身、脸部、手部、足部综合板|comprehensive full-body, face, hand, and foot board;16:9宽幅人物参考板|16:9 wide character reference board;纵版人物档案海报|vertical character dossier poster;摄影棚模特体测档案|studio model physical-assessment dossier;服装试穿基础模特板|underwear fit-model reference board;运动员体测资料板|athlete physical-assessment board;社交头像与全身资料组合|profile portrait and full-body information layout;灰模式人体比例参考板|neutral anatomy and proportion reference board;九宫格人物细节板|nine-panel character detail grid;左右双页人物档案|two-page-spread character dossier");
// Layout-only options: language is controlled separately so models don't randomly mix languages.
initialGroup.fields.profileDisplay.v=p("左侧完整档案栏＋底部信息条（推荐）|full left dossier column plus bottom information strip;左侧窄档案栏＋右下资料框|narrow left dossier column plus lower-right data box;右侧完整档案栏＋底部信息条|full right dossier column plus bottom information strip;顶部横向标题栏＋底部数据条|top title header plus bottom data strip;底部双行完整资料带|two-line complete data band at the bottom;左右双侧资料栏|data columns on both left and right;四角模块化资料框|modular data boxes in all four corners;左上姓名卡＋左下人物简介|name card at upper left plus biography at lower left;右上姓名标签＋右下参数表|name label at upper right plus parameter table at lower right;中央下方半透明资料板|semi-transparent information panel at lower center;杂志目录式文字排版|editorial magazine-index typography;体育体测表格版式|athletic assessment table layout;技术图纸引线标注|technical callouts with leader lines;极简底部单行资料条|minimal single-line data strip at the bottom;护照档案式信息栏|passport dossier-style information block;卡片式迷你人物档案|compact card-style character dossier;双栏对照资料布局|two-column paired data layout;仅显示姓名年龄身高体重脚码MBTI|show only name, age, height, weight, shoe size, and MBTI;完全不显示文字|show no text or profile data");
Object.assign(initialGroup.fields,{
  profileTextLanguage:{label:"资料文字语言",v:p(
    "仅中文|Chinese text only;"+
    "仅英文|English text only;"+
    "中英双语，中文优先|bilingual Chinese-English with Chinese primary;"+
    "中英双语，英文优先|bilingual Chinese-English with English primary;"+
    "仅日文|Japanese text only;"+
    "日英双语，日文优先|bilingual Japanese-English with Japanese primary;"+
    "日英双语，英文优先|bilingual Japanese-English with English primary;"+
    "仅韩文|Korean text only;"+
    "中日双语，中文优先|bilingual Chinese-Japanese with Chinese primary;"+
    "跟随提示词输出语言|follow the selected prompt output language;"+
    "无文字，不渲染任何语言|no on-image text in any language"
  )},
  profileDensity:{label:"资料信息密度",v:p("完整档案：姓名、年龄、时代、国籍、职业、MBTI、身高、体重、脚码、体型、人物简介、特点|complete dossier with name, age, era, nationality, occupation, MBTI, height, weight, shoe size, build, biography, and key traits;标准档案：姓名、年龄、职业、MBTI、身高、体重、脚码|standard dossier with name, age, occupation, MBTI, height, weight, and shoe size;身体数据：年龄、身高、体重、脚码、体型|body data with age, height, weight, shoe size, and build;角色资料：姓名、国籍、职业、MBTI、人物简介|character data with name, nationality, occupation, MBTI, and biography;运动数据：身高、体重、脚码、体型与五项能力|athletic data with height, weight, shoe size, build, and five attributes;极简资料：姓名、年龄、身高|minimal data with name, age, and height;仅显示姓名与一句人物定位|name plus a one-line character role;无文字，保留空白资料区|no text, but preserve an empty information area")},
  profileTypography:{label:"资料字体风格",v:p("清晰现代无衬线体|clean modern sans-serif typography;高级时装杂志衬线体|premium fashion-magazine serif typography;日系杂志感字体（视觉风格，不决定语言）|Japanese-magazine visual typography style without forcing language;现代多语言无衬线体|modern multilingual sans-serif typography;技术图纸等宽字体|technical monospaced blueprint typography;体育数据粗体无衬线|bold athletic sans-serif typography;复古打字机字体|retro typewriter typography;瑞士国际主义网格字体|Swiss International grid typography;极简细字重字体|minimal light-weight typography;经典书籍衬线字体|classic book-serif typography;数字仪表界面字体|digital instrumentation typography;护照档案印刷字体|passport-dossier print typography")},
  layoutDiscipline:{label:"版式约束强度",v:p("严格锁定全部区域位置与比例|strictly lock every panel position and proportion;严格锁定内容，允许轻微间距调整|lock all content with minor spacing flexibility;保持分区不变，允许编辑式留白|preserve all sections with editorial whitespace flexibility;技术资料优先，禁止装饰遮挡|prioritize technical clarity and forbid decorative obstruction;文字可读性优先|prioritize typography legibility;人物比例与细节图优先|prioritize body proportions and detail panels")}
});
initialGroup.fields.initialBackground.v.unshift(initialGroup.fields.initialBackground.v.splice(2,1)[0]);

// Hosiery-specific controls supplement ordinary sock construction.
socksGroup.fields.sockType.v.push(...p("超薄透明短丝袜|ultra-sheer ankle hosiery;透明中筒丝袜|sheer mid-calf hosiery;透明及膝丝袜|sheer knee-high stockings;黑色薄丝袜|black sheer stockings;肤色薄丝袜|nude sheer stockings;灰色薄丝袜|gray sheer stockings;丝光尼龙长袜|silky nylon knee-high stockings;无缝商务丝袜|seamless business hosiery;半透明压力长袜|semi-sheer compression stockings;哑光超薄丝袜|matte ultra-sheer stockings;高光亮面丝袜|glossy sheer stockings;网眼丝袜|fine fishnet stockings;大网眼丝袜|wide fishnet stockings;连裤丝袜|full-length sheer pantyhose;踩脚丝袜|stirrup sheer tights"));
socksGroup.fields.sockMaterial.v.push(...p("超薄尼龙丝袜面料|ultra-sheer nylon hosiery;丝光尼龙|silky lustrous nylon;哑光尼龙|matte nylon hosiery;尼龙氨纶混纺|nylon-spandex hosiery blend;超细纤维丝袜|microfiber hosiery;透明弹力网纱|sheer stretch mesh;细密鱼网织物|fine fishnet knit;宽网眼弹力织物|wide fishnet stretch knit"));
Object.assign(socksGroup.fields,{
  sockDenier:{label:"丝袜丹尼数 / 厚度",v:p("不适用普通袜|not applicable for ordinary socks;5D 极致透明|5-denier ultra sheer;8D 超薄透明|8-denier ultra sheer;10D 清透|10-denier sheer;15D 薄透|15-denier sheer;20D 经典透明|20-denier classic sheer;30D 半透明|30-denier semi-sheer;40D 轻薄半透|40-denier light semi-opaque;60D 中等遮盖|60-denier medium coverage;80D 高遮盖|80-denier high coverage;100D 不透明|100-denier opaque;150D 厚实不透明|150-denier thick opaque")},
  sockSheen:{label:"丝袜表面光泽",v:p("自然棉袜质感|natural ordinary-sock finish;完全哑光|fully matte hosiery;低调微光泽|subtle low sheen;自然丝光|natural silky sheen;半光泽|semi-gloss finish;明显亮面|noticeably glossy finish;高光油亮感|high-gloss polished sheen;珠光微闪|subtle pearlescent shimmer;湿润反光效果|wet-look reflective finish")},
  sockToe:{label:"袜尖与脚底结构",v:p("普通缝合袜尖|standard seamed toe;无缝袜尖|seamless toe;透明袜尖|sheer toe;加固袜尖|reinforced toe;凉鞋袜尖|sandal toe with minimal reinforcement;分趾袜尖|split-toe construction;五指结构|individual toe construction;脚底加厚|reinforced cushioned sole;脚底与袜身同厚度|same thickness on sole and leg;露趾设计|open-toe design;露跟设计|open-heel design;露趾露跟设计|open-toe and open-heel design")}
});

const cardGroup={id:"card",title:"卡面设计",desc:"控制人物收藏卡、资料卡或运动员卡的视觉语言",fields:{
  cardStyle:{label:"卡面类型",v:p("极简人物档案卡|minimal character profile card;高级时装人物卡|premium fashion profile card;运动员数据卡|athlete statistics card;足球球员卡|football player card;篮球球星卡|basketball star card;偶像收藏卡|idol collectible card;电影角色海报卡|cinematic character poster card;复古拍立得卡|retro Polaroid-style card;护照档案卡|passport dossier card;科学体测资料卡|scientific physical-assessment card;游戏角色属性卡|game character stat card;赛博身份识别卡|cyber identity card;奢华黑金收藏卡|luxury black-and-gold collectible card;日系杂志人物卡|Japanese magazine profile card;透明亚克力感卡片|transparent acrylic-style card;全息稀有收藏卡|holographic rare collectible card;纸质复古交换卡|vintage paper trading card;技术蓝图人物卡|technical blueprint character card")},
  rarity:{label:"卡面稀有度",v:p("无稀有度标识|no rarity marking;N 普通|N common rarity;R 稀有|R rare;SR 超稀有|SR super rare;SSR 特级稀有|SSR special super rare;UR 极致稀有|UR ultra rare;LR 传奇|LR legendary rare;Secret 隐藏款|Secret hidden rarity;Limited 限定款|Limited edition;Anniversary 周年款|Anniversary edition;Prototype 原型款|Prototype edition;自定义符号稀有度|custom symbolic rarity")},
  cardPalette:{label:"卡面配色",v:p("黑白极简|minimal black and white;银灰科技|silver-gray technology palette;海军蓝与银|navy and silver;深蓝与金|deep blue and gold;黑金奢华|luxury black and gold;白金纯净|clean white and platinum;红黑竞技|competitive red and black;钴蓝运动|cobalt-blue sports palette;森林绿与铜|forest green and copper;紫色全息|violet holographic palette;青蓝赛博|cyan-blue cyber palette;酒红复古|burgundy vintage palette;奶油与墨黑|cream and ink-black;球队主题随机色|random coordinated team colors;低饱和杂志色|muted editorial palette;彩虹衍射色|rainbow diffraction palette")},
  cardLayout:{label:"卡面布局",v:p("纵版人物居中|vertical layout with centered character;横版人物资料卡|horizontal character profile card;左侧资料右侧人物|information on the left and character on the right;左侧人物右侧资料|character on the left and information on the right;全幅人物底部资料条|full-bleed character with bottom information strip;上方半身下方数据|portrait on top and statistics below;主图加多张细节缩略图|main image with multiple detail thumbnails;人物与能力雷达图|character with ability radar chart;人物与五项属性条|character with five stat bars;分栏式档案布局|segmented dossier layout;杂志封面式排版|magazine-cover layout;技术蓝图标注布局|technical blueprint annotation layout;无边框极简排版|borderless minimal layout;厚重收藏卡边框|heavy collectible-card frame;左右双面卡设计|front-and-back card design")},
  cardFrame:{label:"边框与装饰",v:p("无边框|minimal borderless design;细线边框|thin-line frame;双线金属边框|double-line metallic frame;圆角卡片边框|rounded card frame;切角机甲边框|cut-corner mechanical frame;古典雕花边框|ornate classical frame;运动速度线边框|athletic speed-line frame;全息箔边框|holographic foil border;烫金边框|gold-foil border;银色压印边框|silver embossed border;透明玻璃边缘|transparent glass edge;发光霓虹边框|glowing neon border;纸张磨损边缘|worn paper edges;徽章与星级装饰|badge and star decorations;极简网格线装饰|minimal grid-line decoration;稀有度联动闪光|rarity-linked sparkle effects")},
  cardBackground:{label:"卡面背景",v:p("纯色摄影棚延展|extended solid studio backdrop;抽象几何图形|abstract geometric forms;体育场灯光|stadium lights;球队赛场环境|team sports venue;城市夜景|city skyline at night;电影感烟雾光束|cinematic haze and light beams;金属拉丝纹理|brushed metal texture;高级纸张纹理|premium paper texture;全息星云|holographic nebula;赛博数据界面|cyber data interface;复古印刷网点|retro halftone print;技术蓝图网格|technical blueprint grid;速度感光轨|dynamic light trails;低调渐层色块|subtle gradient color blocks;透明亚克力层叠|layered transparent acrylic;人物原场景虚化|blurred version of the character's original scene")},
  cardData:{label:"卡面资料内容",v:p("姓名、年龄、身高、体重、脚码、MBTI|name, age, height, weight, shoe size, and MBTI;完整人物资料与角色简介|complete profile and short character biography;身高体重脚码与体型|height, weight, shoe size, and build;五项能力数值|five ability statistics;力量速度技巧魅力团队五项|power, speed, technique, charisma, and teamwork;人物标签与三条特点|character tags and three key traits;国籍职业时代与MBTI|nationality, occupation, era, and MBTI;姓名加一句人物标语|name plus a one-line character tagline;仅姓名与稀有度|name and rarity only;无文字纯视觉卡面|visual-only card with no text;完整双语资料（语言跟随资料文字语言）|complete bilingual data following the selected profile text language;日式收藏卡资料排版|Japanese collectible-card information layout")},
  cardFinish:{label:"印刷与表面效果",v:p("哑光纸面|matte paper finish;半光泽覆膜|semi-gloss laminate;高光覆膜|high-gloss laminate;局部UV上光|spot UV coating;金属箔压印|metallic foil stamping;全息镭射膜|holographic laser foil;珍珠光泽纸|pearlescent paper;磨砂透明材质|frosted transparent material;压纹厚卡纸|embossed heavy cardstock;复古旧化印刷|aged vintage print;彩虹衍射膜|rainbow diffraction film;无实体材质的数字卡|clean digital card without physical texture")}
}};
GROUPS.push(cardGroup);

// Continuous physical values avoid arbitrary jumps in otherwise numeric controls.
GROUPS.find(g=>g.id==="identity").fields.age.v=Array.from({length:48},(_,i)=>[`${18+i}岁`,`${18+i} years old`]);

// Reorder identity fields: insert apparent age after chronological age, expand MBTI meanings.
(()=>{
  const idGroup=GROUPS.find(g=>g.id==="identity");
  const next={};
  Object.entries(idGroup.fields).forEach(([key,field])=>{
    next[key]=field;
    if(key==="age"){
      next.apparentAge={label:"外表年龄",v:p(
        "外表与实际年龄一致|looks the same as his chronological age;"+
        "看上去更年轻约2岁|looks about 2 years younger than his age;"+
        "看上去更年轻约5岁|looks about 5 years younger than his age;"+
        "看上去更年轻约8岁|looks about 8 years younger than his age;"+
        "看上去更成熟约2岁|looks about 2 years more mature than his age;"+
        "看上去更成熟约5岁|looks about 5 years more mature than his age;"+
        "看上去更成熟约8岁|looks about 8 years more mature than his age;"+
        "外表偏少年感|youthful teenage-adjacent appearance;"+
        "外表偏大学生感|looks like a university-age young man;"+
        "外表偏社会新鲜人|looks like a fresh young professional;"+
        "外表偏成熟稳重|looks mature, settled, and composed;"+
        "外表偏沉稳中年感|looks like a composed middle-aged man;"+
        "娃娃脸与实际年龄反差|baby-faced appearance contrasting his real age;"+
        "轮廓硬朗显老成|hard-featured and older-looking for his age;"+
        "皮肤细腻显年轻|fine skin that makes him look younger;"+
        "疲惫感使外表偏大|tired features making him look older"
      )};
    }
  });
  next.mbti={label:"MBTI",v:p(
    "INTJ 建筑师：独立战略、理性规划、追求高效|INTJ Architect: independent strategist, rational planner, efficiency-driven;"+
    "INTP 逻辑学家：好奇分析、思辨内省、灵活变通|INTP Logician: curious analyst, reflective thinker, flexible and abstract;"+
    "ENTJ 指挥官：果断领导、目标导向、统筹全局|ENTJ Commander: decisive leader, goal-oriented, big-picture organizer;"+
    "ENTP 辩论家：机敏创新、乐于挑战、思维跳跃|ENTP Debater: witty innovator, challenge-seeking, quick and inventive;"+
    "INFJ 提倡者：洞察人心、理想主义、温和坚定|INFJ Advocate: insightful idealist, empathetic, quietly determined;"+
    "INFP 调停者：真诚感性、价值驱动、温柔内敛|INFP Mediator: sincere and values-driven, gentle and introspective;"+
    "ENFJ 主人公：热情感染、善于协调、关怀他人|ENFJ Protagonist: warm and inspiring, people-oriented coordinator;"+
    "ENFP 竞选者：活力开朗、想象力强、自由热情|ENFP Campaigner: energetic, imaginative, free-spirited and warm;"+
    "ISTJ 物流师：可靠务实、条理清晰、责任心强|ISTJ Logistician: reliable, practical, orderly and responsible;"+
    "ISFJ 守卫者：细心体贴、忠诚稳重、默默付出|ISFJ Defender: careful, loyal, steady and supportive;"+
    "ESTJ 总经理：组织力强、讲求效率、直接务实|ESTJ Executive: organized, efficient, direct and pragmatic;"+
    "ESFJ 执政官：热心合群、重视和谐、照顾周到|ESFJ Consul: sociable, harmony-seeking, attentive caretaker;"+
    "ISTP 鉴赏家：冷静动手、观察敏锐、灵活务实|ISTP Virtuoso: calm problem-solver, sharp observer, adaptable;"+
    "ISFP 探险家：随性审美、温和敏感、活在当下|ISFP Adventurer: aesthetic, gentle, present-focused and flexible;"+
    "ESTP 企业家：行动派、胆大直接、临场应变|ESTP Entrepreneur: action-oriented, bold, spontaneous and sharp;"+
    "ESFP 表演者：外向热情、享受当下、感染力强|ESFP Entertainer: outgoing, lively, present-focused and expressive"
  )};
  idGroup.fields=next;
})();
const bodyFields=GROUPS.find(g=>g.id==="body").fields;
bodyFields.height.v=Array.from({length:56},(_,i)=>[`${150+i}cm`,`${150+i} cm tall`]);
bodyFields.weight.v=Array.from({length:96},(_,i)=>[`${45+i}kg`,`${45+i} kg body weight`]);
bodyFields.shoeSize.v=Array.from({length:22},(_,i)=>{
  const cm=22.5+i*.5,eu=Math.round((cm+1.5)*1.5);
  return [`${cm}cm / EU ${eu}`,`${cm} cm foot length, EU ${eu}`];
});

const wardrobeFields=GROUPS.find(g=>g.id==="wardrobe").fields;
wardrobeFields.top.v.push(...p("纯色亨利领短袖|solid short-sleeve Henley;华夫格长袖T恤|waffle-knit long-sleeve T-shirt;修身V领T恤|fitted V-neck T-shirt;重磅落肩T恤|heavyweight drop-shoulder T-shirt;无袖背心|sleeveless undershirt;罗纹工字背心|ribbed racerback tank;网眼运动背心|mesh athletic tank top;棒球七分袖上衣|baseball raglan shirt;古巴领短袖衬衫|Cuban-collar short-sleeve shirt;夏威夷印花衬衫|Hawaiian print shirt;丝绒晚宴衬衫|velvet evening shirt;牛仔衬衫|denim shirt;法兰绒格纹衬衫|flannel plaid shirt;军装口袋衬衫|military pocket shirt;透视薄纱衬衫|sheer organza shirt;粗针麻花毛衣|chunky cable-knit sweater;半拉链针织衫|half-zip knit sweater;高领羊毛衫|wool roll-neck sweater;学院风V领针织衫|preppy V-neck sweater;橄榄球长袖衫|long-sleeve rugby shirt;复古足球球衣|retro football jersey;篮球运动背心|basketball jersey;紧身压缩长袖|fitted compression long sleeve;机能拼接上衣|technical paneled top;和风立领上衣|Japanese-inspired stand-collar top;中式盘扣衬衫|Chinese frog-button shirt;无领礼服衬衫|collarless formal shirt;褶皱设计师衬衫|pleated designer shirt;短款针织上衣|cropped knit top;皮革无袖上衣|sleeveless leather top"));
wardrobeFields.bottom.v.push(...p("深蓝原色牛仔裤|raw indigo jeans;复古喇叭牛仔裤|retro flared jeans;宽松滑板牛仔裤|baggy skate jeans;锥形九分西裤|tapered cropped trousers;双褶高腰西裤|double-pleated high-waist trousers;侧条纹礼服长裤|side-stripe tuxedo trousers;羊毛法兰绒长裤|wool flannel trousers;亚麻抽绳长裤|linen drawstring trousers;尼龙束脚裤|nylon jogger pants;训练紧身裤|athletic compression tights;宽松篮球短裤|loose basketball shorts;复古运动短裤|retro running shorts;工装多袋短裤|multi-pocket cargo shorts;牛仔短裤|denim shorts;百褶裙裤|pleated culottes;皮革短裤|leather shorts;日式袴型宽裤|Japanese hakama-inspired trousers;中式宽腿长裤|Chinese wide-leg trousers;背带工装裤|utility overalls;连体工作裤|workwear jumpsuit;剪裁连体衣|tailored jumpsuit;睡衣长裤|pajama trousers;沙滩亚麻短裤|linen beach shorts;骑行紧身短裤|cycling shorts"));
wardrobeFields.outerwear.v.push(...p("双排扣羊毛大衣|double-breasted wool coat;短款海军呢大衣|cropped pea coat;长款皮风衣|long leather trench coat;机车皮夹克|biker leather jacket;复古赛车夹克|retro racing jacket;哈灵顿夹克|Harrington jacket;教练夹克|coach jacket;防风尼龙外套|nylon windbreaker;轻量冲锋衣|lightweight shell jacket;抓绒户外夹克|fleece outdoor jacket;羽绒夹克|puffer jacket;绗缝夹克|quilted jacket;日式刺子织外套|Japanese sashiko jacket;和风羽织|Japanese haori jacket;中式立领外套|Chinese stand-collar jacket;披肩式斗篷|draped cape;无袖长马甲|long sleeveless vest;西装马甲|tailored waistcoat;双排扣礼服西装|double-breasted tuxedo jacket;燕尾礼服外套|tailcoat evening jacket;亮片舞台夹克|sequined stage jacket;透明防雨外套|transparent raincoat;做旧工装外套|distressed workwear jacket;羊羔绒夹克|sherpa jacket;粗呢猎装夹克|tweed safari jacket"));
wardrobeFields.shoes.v.push(...p("黑色便士乐福鞋|black penny loafers;马衔扣乐福鞋|horsebit loafers;孟克带皮鞋|monk-strap shoes;布洛克雕花鞋|brogue shoes;漆皮礼服鞋|patent evening shoes;厚底乐福鞋|chunky platform loafers;复古德训鞋|retro German trainer sneakers;极简皮质球鞋|minimal leather sneakers;越野跑鞋|trail running shoes;足球训练鞋|football training shoes;拳击高帮鞋|high-top boxing shoes;摩托骑士靴|motorcycle boots;系带工装靴|lace-up work boots;牛仔靴|cowboy boots;长筒皮靴|knee-high leather boots;分趾鞋|split-toe shoes;编织草鞋|woven espadrilles;皮质凉拖|leather slide sandals;运动凉鞋|sport sandals;木底拖鞋|wooden clogs;室内便鞋|house slippers;雨靴|rubber rain boots;复古高尔夫鞋|retro golf shoes;袜靴|sock boots"));
wardrobeFields.accessories.v.push(...p("无框眼镜|rimless glasses;圆形金属眼镜|round metal glasses;飞行员太阳镜|aviator sunglasses;运动护目镜|sport visor glasses;方巾头带|bandana headband;贝雷帽|beret;宽檐礼帽|wide-brim felt hat;报童帽|newsboy cap;渔夫帽|bucket hat;皮革手套|leather gloves;半指手套|fingerless gloves;细领带|slim necktie;宽领带|wide necktie;领结|bow tie;胸针|brooch;口袋巾|pocket square;金属袖扣|metal cufflinks;多层项链|layered necklaces;粗链项链|chunky chain necklace;皮革项圈|leather choker;手链叠戴|stacked bracelets;智能手表|smartwatch;复古机械表|vintage mechanical watch;腰链|waist chain;吊带|suspenders;皮革胸包|leather chest bag;双肩背包|backpack;公文包|briefcase;雨伞|umbrella;手杖|walking cane"));
Object.assign(wardrobeFields,{
  outfitSilhouette:{label:"整体廓形",v:p("修身利落|slim and sharp silhouette;自然合体|naturally fitted silhouette;上松下紧|relaxed top with tapered bottom;上紧下松|fitted top with wide bottom;全身宽松|fully relaxed silhouette;直筒极简|straight minimal silhouette;高腰长腿比例|high-waisted long-leg silhouette;短上衣高腰|cropped top with high-waisted bottom;层叠长线条|layered elongated silhouette;宽肩收腰|broad-shouldered tapered-waist silhouette;运动机能贴身|athletic technical fitted silhouette;复古箱型|retro boxy silhouette")},
  layering:{label:"叠穿方式",v:p("单层简洁穿着|clean single-layer styling;衬衫内搭T恤|shirt layered over a T-shirt;针织衫内搭衬衫|knitwear layered over a shirt;外套内搭高领衫|jacket over a turtleneck;双外套叠穿|double-outerwear layering;马甲叠穿衬衫|vest layered over a shirt;连帽卫衣叠穿夹克|hoodie layered under a jacket;长短层次叠穿|layered contrasting garment lengths;同色系三层叠穿|three tonal layers;腰间系衬衫|shirt tied around the waist;披肩式穿外套|outerwear draped over shoulders;开放式外套露出内层|open outerwear revealing base layers")},
  colorCoordination:{label:"服装配色",v:p("黑白单色|black-and-white monochrome;全黑造型|all-black styling;全白造型|all-white styling;海军蓝与灰|navy and gray;米白与卡其|off-white and khaki;大地色层次|layered earth tones;冷灰蓝同色系|tonal cool gray-blue;暖棕酒红|warm brown and burgundy;森林绿与黑|forest green and black;蓝白清爽配色|fresh blue-and-white palette;高对比红黑|high-contrast red and black;低饱和莫兰迪|muted Morandi colors;复古多色拼接|retro multicolor blocking;随机协调配色|random coordinated palette")},
  dressCode:{label:"穿衣场合",v:p("日常休闲|everyday casual;商务休闲|business casual;正式商务|formal business;黑领结晚宴|black-tie evening;时装编辑大片|fashion editorial;大学校园|university campus;街头潮流|streetwear;运动训练|athletic training;户外徒步|outdoor hiking;海滨度假|seaside resort;音乐节|music festival;舞台演出|stage performance;约会晚餐|dinner date;婚礼宾客|wedding guest;旅行通勤|travel commute;居家放松|at-home lounge")}
});

// Bare-body wardrobe defaults: no outer clothing, underwear remains the covering layer.
wardrobeFields.top.v.unshift(...p("无上装，仅保留内裤|no upper garment, underwear only remains"));
wardrobeFields.bottom.v.unshift(...p("无下装，仅保留内裤|no bottoms, underwear only remains"));

const presenceFields=GROUPS.find(g=>g.id==="presence").fields;
presenceFields.mood.v.push(...p("慵懒随性|lazy and casual;锋利攻击性|sharp and aggressive;忧郁诗意|melancholic and poetic;玩世不恭|cynical and playful;沉静禁欲|ascetic and restrained;贵气矜持|aristocratic and reserved;朴实厚道|honest and down-to-earth;机敏狡黠|sharp-witted and sly;忧郁英雄|brooding heroic aura;学院优等生|top-student academic aura;摇滚反叛|rock-and-roll rebellious;静谧禅意|zen and tranquil;都市夜游者|urban night-owl aura;温暖治愈系|warm and healing presence;冷感模特|cool high-fashion model aura;军人干练|military-sharp presence;艺术家落拓|disheveled artist aura;孤狼独立|lone-wolf independence;少年气蓬勃|youthful vibrant energy;大叔温柔|gentle mature-man warmth;赛博冷感|cyber cool detachment;霸总强势|dominant CEO energy;浪子不羁|roguish free-spirited aura"));
presenceFields.expression.v.push(...p("轻蔑冷笑|slight contemptuous smirk;咬唇隐忍|biting lip with restrained emotion;恍惚失神|dazed vacant expression;惊讶微张嘴|slightly open-mouthed surprise;得意浅笑|smug soft smile;专注咬牙|focused gritted teeth;慵懒半睁眼|lazy half-lidded eyes;热泪盈眶|eyes brimming with tears;挑衅对视|challenging stare;温柔凝视|tender soft gaze;坏笑露齿|mischievous toothy grin;抿唇克制|lips pressed in restraint;仰头叹息|tilting head back with a sigh;侧脸含笑|profile smile;震惊瞪大眼|wide-eyed shock;戏谑挑眉|playfully raised eyebrow;认真讲解神态|attentive explanatory expression;嘴角下撇|downturned mouth corners;吞咽紧张|tense swallow expression;唇齿轻启|lips slightly parted;冷笑挑眉|cold smirk with raised brow;温暖眼角笑纹|warm crow's-feet smile;疲惫揉眉心|rubbing the brow in fatigue;恍然大悟|sudden realization expression"));
Object.assign(presenceFields,{
  gazeDirection:{label:"视线方向",v:p("直视镜头|looking directly at the camera;看向镜头左侧|looking camera-left;看向镜头右侧|looking camera-right;看向远方|gazing into the distance;低头看地面|looking down at the ground;抬头看上方|looking upward;侧身回望镜头|looking back toward the camera;闭眼放松|eyes closed in relaxation;看向手中物品|looking at an object in his hands;透过窗户向外看|looking out through a window;视线略过镜头|gaze passing just beside the lens;与画外人物对视|making eye contact with someone off-camera;斜视镜头|sidelong glance at the camera;低头看手机|looking down at a phone;看向肩膀后方|looking over the shoulder;注视桌面文件|looking at documents on a desk;仰望天空|looking up at the sky;看向镜中自己|looking at himself in a mirror;余光扫过镜头|peripheral glance past the camera;专注屏幕|focused on a screen;看向画外左侧远处|looking far off-camera left;看向画外右侧远处|looking far off-camera right;半睁眼向下看|half-lidded downward gaze;闭眼仰头|eyes closed facing upward;眼神游移不定|wandering unfocused gaze;眯眼看强光|squinting at bright light;看向脚尖|looking toward his own toes;扫视人群|scanning a crowd;注视镜头上方|looking just above the camera;眼帘低垂|downcast eyes;突然转头看向声源|snapping head toward a sound;凝视灯光|gazing at a light source;透过刘海看人|looking through bangs;短暂闭眼深呼吸|briefly closing eyes to breathe deeply")}
});

// Body pose banks: five categories; each keeps pose / action / hands / legs physically coherent.
const BODY_MODE={
  standing:{
    pose:p("自然站立|standing naturally;正面站姿|front-facing standing pose;四分之三站姿|three-quarter standing pose;侧身回头站姿|standing side profile looking back;双手插袋站立|standing with hands in pockets;双臂交叉站立|standing with arms crossed;单手扶领口站立|standing while adjusting the collar;倚靠墙面站立|standing while leaning against a wall;整理袖口站立|standing while adjusting a shirt cuff;手扶后颈站立|standing with one hand behind the neck;单膝微曲站立|standing with one knee slightly bent;背对镜头回望站立|standing back to camera looking over shoulder;双脚并拢标准站姿|formal standing pose with feet together;双脚与肩同宽站姿|standing with feet shoulder-width apart;重心落在单腿|standing with weight on one leg;交叉腿站姿|standing with legs crossed;扶门框站立|standing with one hand on a doorframe;背靠栏杆站立|standing while leaning back against a railing;扶门侧身站立|standing sideways in a doorway;站在风中外套扬起|standing in wind with outerwear moving;倚窗而立|standing by a window;踮脚取物|standing on tiptoes reaching up;单手撑墙站立|standing with one hand braced against a wall;手扶行李箱站立|standing with a hand on luggage;双手插兜侧身站|side-standing with hands in pockets;倚靠汽车站立|standing while leaning against a car;双手抱在脑后站立|standing with both hands behind the head;一手扶腰站立|standing with one hand on the waist;轻微俯身靠近镜头|standing and leaning slightly toward the camera;挺直军姿站立|upright formal military-like stance"),
    action:p("安静站立看镜头|quietly standing and facing the camera;站立端着咖啡|standing while holding a cup of coffee;站立戴上耳机|standing while putting on headphones;站立整理外套|standing while adjusting his coat;站立查看手机|standing while checking his phone;站在窗边向外看|standing by a window looking out;站立弹奏吉他|standing while playing a guitar;厨房里站立备餐|standing in a kitchen preparing food;站在自行车旁停住|standing paused beside a bicycle;站立点燃香烟|standing outdoors lighting a cigarette;站立系领带|standing while tying a necktie;站立擦拭眼镜|standing while cleaning his glasses;迎风站立|standing against the wind;站在工作台前专注|standing focused at a workbench;站立抚摸胡须|standing while touching his beard thoughtfully;站立随音乐轻摆|standing and swaying gently to music;扣上衬衫袖扣|standing while fastening shirt cufflinks;卷起衬衫袖口|standing while rolling up shirt sleeves;拉上夹克拉链|standing while zipping up a jacket;推开玻璃门|standing while pushing open a glass door;站台等候地铁|standing and waiting for a train;吧台前站立喝水|standing at a counter drinking water;站立检查相机|standing while checking a camera;唱片店站立选碟|standing in a record shop browsing records;站立接听电话|standing while answering a phone call;站立低头读消息|standing while reading a message;站立拉开窗帘|standing while opening curtains;镜前站立整理衣领|standing at a mirror adjusting the collar;站立倒咖啡|standing while pouring coffee;站立系围巾|standing while tying a scarf;站立摘下帽子|standing while removing a hat;站立浇灌植物|standing while watering a plant;站立举起相机取景|standing while framing a shot with a camera;站立整理领带结|standing while adjusting a necktie knot;站立拉开车门|standing while opening a car door;阳台站立远望|standing on a balcony looking out;刷卡进站|standing while tapping a transit card;电梯前站立等候|standing and waiting for an elevator;站立弯腰系鞋带|standing bent over tying shoelaces;站立轻扶帽檐|standing while touching a hat brim"),
    hand:p("双手自然垂落|both hands relaxed at the sides;单手插袋|one hand in a pocket;双手插袋|both hands in pockets;双臂交叉|arms crossed;双手轻握身前|hands loosely clasped in front;一手扶领口|one hand touching the collar;一手触碰后颈|one hand touching the back of the neck;一手整理头发|one hand adjusting the hair;一手扶眼镜|one hand adjusting glasses;拇指勾住腰带|thumb hooked into the belt;双手放在身后|both hands behind the back;一手插发间|one hand running through hair;双手插腰|both hands on hips;手持手机|holding a phone;手持咖啡杯|holding a coffee cup;手持书本|holding a book;手持雨伞|holding an umbrella;一手提包|one hand holding a bag;抓握栏杆|gripping a railing;手持相机|holding a camera;松领带|loosening a necktie;卷袖口中|midway rolling up sleeves;扶着帽檐|touching the hat brim;双手插帽兜|hands in hoodie pocket;轻抚袖口|smoothing a cuff;指向远方|pointing into the distance;单手撑伞|one hand holding an open umbrella;手持钥匙|holding keys"),
    legs:p("双腿平行站立|legs parallel while standing;双脚与肩同宽|feet shoulder-width apart;前后错步站立|staggered standing stance;一腿在前站立|one leg forward while standing;一腿微曲站立|one knee slightly bent while standing;双腿交叉站立|legs crossed while standing;重心落在左腿|weight on the left leg;重心落在右腿|weight on the right leg;脚尖轻微外展|toes slightly turned outward;脚尖朝前|toes pointing straight ahead;双腿并拢正式站|formal feet-together stance;大步开立|wide standing stance;脚跟提起|heels slightly lifted;踮脚站立|standing on tiptoes;一脚踩在低台上|one foot resting on a low step;后撤半步|half-step backward stance;一脚踩墙辅助站|one foot against a wall for balance;放松撇腿站|relaxed splayed-leg standing stance")
  },
  sitting:{
    pose:p("坐在椅边|sitting on the edge of a chair;放松坐姿|relaxed seated pose;坐在桌沿|sitting on the edge of a desk;反坐椅子|sitting backward on a chair;盘腿坐地|sitting cross-legged on the floor;坐在楼梯上|sitting on stairs;盘腿在床上|sitting cross-legged on a bed;坐在窗台|sitting on a windowsill;跨坐长椅|straddling a bench;靠坐在高脚凳|sitting on a bar stool while leaning;坐在沙发上|sitting on a sofa;侧身坐姿|sideways seated pose;前倾坐姿|seated leaning slightly forward;后靠坐姿|seated leaning back;单腿叠坐|seated with one leg crossed over the other;坐在地板靠墙|sitting on the floor against a wall;骑坐摩托车|sitting astride a motorcycle;坐在自行车座上|sitting on a bicycle seat;坐在长椅中央|sitting in the middle of a bench;办公椅端正坐姿|upright seated pose in an office chair;沙发一角蜷坐|curled seated pose in a sofa corner;课桌前坐姿|seated at a school desk;吧台高脚凳坐姿|seated on a tall bar stool;车内后座坐姿|seated in a car back seat;公园长椅坐姿|seated on a park bench;餐桌旁坐姿|seated at a dining table;窗边扶手椅坐姿|seated in an armchair by a window"),
    action:p("坐着安静看镜头|sitting quietly facing the camera;坐着阅读一本书|sitting while reading a book;坐着端着咖啡|sitting while holding a cup of coffee;坐着戴上耳机|sitting while putting on headphones;坐着查看手机|sitting while checking his phone;坐在窗边向外看|sitting by a window looking out;坐着弹奏吉他|sitting while playing a guitar;坐在工作台前专注|sitting focused at a workbench;坐着抚摸胡须|sitting while touching his beard thoughtfully;坐着翻阅杂志|sitting while flipping through a magazine;坐着接听电话|sitting while answering a phone call;坐着低头读消息|sitting while reading a message;坐着在笔记本书写|sitting while writing in a notebook;坐着在电脑前打字|sitting while typing on a laptop;坐着给吉他调音|sitting while tuning a guitar;坐着在书店翻页|sitting in a bookstore turning pages;坐着点燃蜡烛|sitting while lighting a candle;坐着收拾桌面|sitting while tidying a desktop;坐着喝水休息|sitting while drinking water and resting;坐着擦拭眼镜|sitting while cleaning his glasses;坐着整理袖口|sitting while adjusting a shirt cuff;坐着托腮思考|sitting with chin on hand in thought;坐着看向远方|sitting and gazing into the distance;沙发上坐着看屏幕|sitting on a sofa looking at a screen;餐桌前坐着用餐前等待|sitting at a table waiting before a meal;吧台坐着喝饮品|sitting at a bar with a drink;课桌前坐着写字|sitting at a desk writing;窗台坐着吹风|sitting on a windowsill in the breeze;楼梯上坐着休息|sitting on stairs resting;长椅上坐着等人|sitting on a bench waiting for someone"),
    hand:p("双手交叠放膝上|hands folded on the lap;单手托腮|one hand propping the chin;双手轻握放腿上|hands loosely clasped on the legs;一手扶下巴|one hand resting on the chin;手持手机|holding a phone;手持咖啡杯|holding a coffee cup;手持书本|holding a book;手持笔写字|holding a pen while writing;双手放在桌面|both hands resting on a table;轻敲桌面|fingers tapping a table;一手扶眼镜|one hand adjusting glasses;一手整理头发|one hand adjusting the hair;双手捧热饮|both hands cupping a warm drink;一手扶椅背|one hand on the chair back;双臂交叉放胸前|arms crossed while seated;手持相机放腿上|camera resting on the lap;一手撑座面|one hand supporting on the seat;手指交叠|fingers interlaced;一手触碰后颈|one hand touching the back of the neck;双手自然放大腿|both hands resting on the thighs"),
    legs:p("坐姿双脚平放|seated with both feet flat;坐姿双腿交叠|seated with legs crossed;坐姿一腿伸出|seated with one leg extended;坐姿一腿搭膝|seated with one ankle on the opposite knee;坐姿双腿并拢|seated with legs together;坐姿双腿略分开|seated with legs slightly apart;盘腿席地|floor-seated crossed legs;坐姿脚尖点地|seated with toes lightly on the floor;坐姿一脚收起|seated with one foot tucked back;高脚凳脚踩横杆|seated on a stool with feet on the footrest;沙发坐姿腿斜伸|seated on a sofa with legs extended diagonally;窗台坐姿小腿悬空|seated on a windowsill with lower legs hanging;摩托车坐姿双脚踩踏|motorcycle seated stance with feet on pegs")
  },
  lying:{
    pose:p("仰躺草地|lying on grass looking up;侧卧沙发|lying on side on a sofa;半躺沙发|reclining on a sofa;仰躺床上|lying supine on a bed;侧卧床上|lying on side on a bed;俯卧垫上撑肘|lying prone on a mat propped on elbows;仰躺地板|lying on the floor face up;沙发上仰躺|lying face up on a sofa;床上半坐半躺|semi-reclined on a bed against pillows;侧卧回望镜头|lying on side looking back at the camera;仰躺双手枕后脑|lying supine with hands behind the head;侧卧蜷腿|lying on side with knees drawn up;沙滩仰躺|lying on a beach looking up;沙发扶手侧卧|lying sideways against a sofa arm;瑜伽垫仰躺放松|lying supine on a yoga mat relaxing;床沿半躺|half-reclined along the edge of a bed;露营垫仰躺|lying on a camping mat looking up;医院检查床仰躺|lying supine on an exam table;草地侧卧撑头|lying on grass propped on one elbow;地板仰卧屈膝|lying on the floor with knees bent"),
    action:p("仰躺安静看镜头|lying quietly facing the camera;躺着阅读一本书|lying while reading a book;躺着戴耳机听音乐|lying while listening with headphones;躺着查看手机|lying while checking his phone;躺着看向天花板|lying while looking at the ceiling;躺着仰望天空|lying while gazing at the sky;运动后躺下休息|lying down resting after exercise;躺着抚摸胡须|lying while touching his beard thoughtfully;躺着闭眼放松|lying with eyes closed relaxing;躺着接听电话|lying while answering a phone call;躺着低头读消息|lying while reading a message;躺着翻杂志|lying while flipping through a magazine;躺着随音乐轻点头|lying and nodding lightly to music;躺着远望窗外|lying while looking out a window;躺着深呼吸放松|lying while taking a deep breath to relax;沙发上躺着看屏幕|lying on a sofa looking at a screen;草地躺着看云|lying on grass watching clouds;床上躺着刚醒来|lying in bed just after waking;躺着托着后脑思考|lying with hands behind head thinking;躺着擦汗休息|lying while wiping sweat and resting;躺着喝水|lying while drinking water;躺着把书放在胸口|lying with a book resting on the chest;侧卧回望对话|lying on side looking back as if in conversation;躺着伸懒腰|lying while stretching the body;枕头上侧卧休息|lying on a pillow resting on one side"),
    hand:p("双手枕在后脑|both hands behind the head;一手撑头侧卧|one hand propping the head while lying;双手放在腹部|both hands resting on the abdomen;一手持手机举着|one hand holding a phone above the face;一手持书本|one hand holding a book;双手自然放身侧|both hands relaxed along the sides;一手搭在额头|one hand resting on the forehead;双手交叠放胸口|hands folded on the chest;一手垂落沙发外|one hand hanging off the sofa edge;一手轻触太阳穴|one hand lightly touching the temple;双手捧热饮放胸前|both hands holding a warm drink near the chest;一手放在身侧抓床单|one hand resting on the sheet;双手交叉枕于脑后|hands crossed behind the head;一手搭在腰侧|one hand resting on the waist while lying"),
    legs:p("仰躺双腿伸直|lying with both legs extended;仰躺双膝弯曲|lying with both knees bent;侧卧双腿交叠|lying on side with legs stacked;侧卧双膝蜷起|lying on side with knees drawn up;仰躺一腿弯曲一腿伸直|lying with one leg bent and one extended;半躺小腿搭扶手|reclining with lower legs over an armrest;仰躺脚踝交叠|lying with ankles crossed;俯卧小腿抬起|lying prone with lower legs lifted;仰躺双脚分开放松|lying with feet apart and relaxed;侧卧上腿略前|lying on side with the upper leg slightly forward")
  },
  walking:{
    pose:p("自然步伐行走|walking with a natural stride;大步行走|walking with a long stride;轻快小跑前的走姿|brisk walking pace;迈步向前|stepping forward mid-stride;回头边走边看|walking while looking back;侧身走姿|walking in three-quarter view;背对镜头远去走姿|walking away from the camera;迎面走来|walking directly toward the camera;上台阶中|mid-step climbing stairs;下台阶中|mid-step descending stairs;斑马线中行走|walking across a crosswalk;撑伞行走|walking under an umbrella;提公文包行走|walking with a briefcase;双手插袋漫步|strolling with hands in pockets;雨中低头快走|walking quickly with head down in rain;夜街悠闲散步|casual night-street stroll;海边湿沙行走|walking on wet sand by the sea;人行道并肩机位行走|sidewalk walking tracked from the side;推门而出行走|walking out through a doorway;车站转角快步|brisk walk around a station corner"),
    action:p("在雨中行走|walking in the rain;提着公文包行走|walking with a briefcase;走下楼梯|walking down stairs;走上楼梯|walking up stairs;斑马线行走|crossing a pedestrian crossing;迎着镜头走来|walking directly toward the camera;离开镜头向远处走|walking away into the distance;撑伞行走|walking under an umbrella;遛狗行走|walking a dog;边走边查看手机|walking while checking a phone;边走边接电话|walking while talking on the phone;推着自行车行走|walking while pushing a bicycle;拎购物袋行走|walking with shopping bags;边走边整理外套|walking while adjusting a coat;从地铁口走出|walking out of a subway exit;穿过走廊|walking through a corridor;夜路独自漫步|walking alone on a night road;海边赤脚行走|walking barefoot along the shore;边走边回头浅笑|walking while glancing back with a faint smile;赶路快步行走|walking hurriedly to catch time"),
    hand:p("双手自然随步伐摆动|both arms swinging naturally while walking;单手插袋行走|one hand in a pocket while walking;双手插袋漫步|both hands in pockets while strolling;一手提包|one hand holding a bag;一手提公文包|one hand holding a briefcase;一手撑伞|one hand holding an open umbrella;一手持手机贴耳|one hand holding a phone to the ear;一手拉行李箱|one hand pulling rolling luggage;一手牵狗绳|one hand holding a dog leash;一手提购物袋|one hand holding shopping bags;一手扶自行车把|one hand on a bicycle handlebar;双手自然垂摆|both hands swinging loosely;一手整理衣领边走|one hand adjusting the collar while walking;一手插帽兜|one hand in a hoodie pocket"),
    legs:p("自然中步幅|natural mid-stride gait;大步开跨|long-stride gait;轻快小步|brisk short steps;前后错步明显|clear staggered walking stance;后脚跟刚离地|heel just lifted mid-walk;前脚掌着地瞬间|forefoot contact mid-step;上台阶单腿承重|one-leg weight on a stair step;下台阶重心前移|forward weight while descending stairs;雨天小步快走|short quick steps in rain;悠闲甩步步态|relaxed strolling gait")
  },
  sports:{
    pose:p("跑步途中抓拍|captured mid-run;慢跑姿态|jogging posture;冲刺起步姿势|sprint starting stance;深蹲休息姿势|resting in a deep squat;弓步拉伸|lunging stretch pose;单膝跪地拉伸|kneeling on one knee in a stretch;俯身双手撑膝喘息|leaning forward with hands on knees catching breath;高抬腿训练姿态|high-knee training pose;开合跳中途|midway through a jumping jack;引体向上顶端|at the top of a pull-up;俯卧撑低点|bottom position of a push-up;平板支撑|plank hold;硬拉起身姿态|deadlift lockout stance;杠铃深蹲最低点|barbell squat at the bottom;壶铃摇摆顶点|kettlebell swing at the top;投篮出手瞬间|mid basketball shot release;带球突破姿态|dribbling breakthrough posture;足球停球姿态|football ball-control stance;网球发球准备|tennis serve ready stance;拳击戒备姿势|boxing guard stance;跳绳腾空瞬间|mid-air jump-rope moment;骑行踏板发力|cycling power stroke on the pedals;游泳转身出水|swimming turn breaking the surface;瑜伽战士二式|yoga warrior-two pose;徒手开肩拉伸|standing shoulder-opening stretch"),
    action:p("操场跑步|running on a track;街道慢跑|jogging on a street;健身房力量训练|strength training in a gym;深蹲训练|performing squats;硬拉训练|performing a deadlift;俯卧撑训练|doing push-ups;引体向上|doing pull-ups;跳绳训练|jumping rope;拉伸热身|warming up with stretches;训练后擦汗|wiping sweat after training;篮球投篮|shooting a basketball;足球带球|dribbling a football;网球挥拍|swinging a tennis racket;拳击出拳|throwing a boxing punch;骑行训练|cycling training;游泳划水|swimming freestyle stroke;瑜伽练习|practicing yoga;核心平板支撑|holding a core plank;冲刺冲线|sprinting toward the finish;壶铃训练|training with a kettlebell;战绳甩动|slamming battle ropes;药球砸地|slamming a medicine ball;敏捷梯训练|agility-ladder footwork;波比跳训练|doing burpees;训练间歇喝水|drinking water between sets"),
    hand:p("双手自然跑步摆臂|both arms pumping naturally while running;双手撑膝喘息|both hands on knees while catching breath;一手擦汗|one hand wiping sweat;双手握杠铃|both hands gripping a barbell;双手撑地俯卧撑|both hands planted for a push-up;双手抓单杠|both hands on a pull-up bar;双手握拳戒备|both hands in boxing guard;一手持篮球|one hand holding a basketball;双手持球准备投篮|both hands ready to shoot;一手持网球拍|one hand holding a tennis racket;双手握壶铃|both hands on a kettlebell;双手抓战绳|both hands gripping battle ropes;双手前伸平板支撑|both hands extended in a plank;一手扶膝盖拉伸|one hand on a knee during a stretch;双手叉腰喘息|both hands on hips catching breath"),
    legs:p("跑步腾空步态|running mid-air stride;慢跑小步幅|short jogging stride;冲刺大步幅|long sprinting stride;深蹲双脚平行|parallel feet in a squat;弓步前后开立|front-to-back lunge stance;单腿支撑平衡|single-leg balance stance;开合跳分腿|split-leg jumping-jack stance;骑行曲膝发力|bent-knee cycling power position;拳击前后脚戒备|boxing staggered foot guard;拉伸单腿前伸|one leg extended in a stretch")
  }
};
const BODY_MODE_KEYS=["standing","sitting","lying","walking","sports"];
const MOTION_DETAIL_KEYS=["pose","action","handGesture","legStance"];
const MOTION_DETAIL_LABELS={pose:"具体姿势",action:"情景动作",handGesture:"手部动作",legStance:"腿部姿态"};
// Index 0 of each detail select = off, so conflicting groups can be omitted independently.
const MOTION_OFF_OPTION=["关闭（不使用此项）","disabled — omit this detail from the prompt"];
function withMotionOff(list){return [MOTION_OFF_OPTION,...list];}
function isMotionDetailOff(pair){
  if(!pair)return true;
  return pair[0]==="关闭（不使用此项）"||/disabled — omit this detail/i.test(pair[1]||"");
}
function isMotionDetailKeyOff(key){
  const el=$(key);
  if(!el)return false;
  return Number(el.value)===0&&isMotionDetailOff(fields()[key]?.v?.[0]);
}

const motionGroup={
  id:"motion",
  title:"动作姿态",
  desc:"先选姿态类型（站 / 坐 / 躺 / 走 / 运动）；下方四项可各自「关闭」以避免互相冲突，默认开启",
  fields:{
    poseCategory:{label:"姿态类型",v:p("站|standing;坐|sitting;躺|lying;走|walking;运动|sports and training")},
    pose:{label:"具体姿势",v:withMotionOff(BODY_MODE.standing.pose)},
    action:{label:"情景动作",v:withMotionOff(BODY_MODE.standing.action)},
    handGesture:{label:"手部动作",v:withMotionOff(BODY_MODE.standing.hand)},
    legStance:{label:"腿部姿态",v:withMotionOff(BODY_MODE.standing.legs)}
  }
};
GROUPS.splice(GROUPS.findIndex(g=>g.id==="presence")+1,0,motionGroup);

// Three top-level workbench modules — switched only from the left panel.
const MODULES=[
  {id:"character",title:"人物",en:"Character",desc:"基础身份、五官、发型、体毛与身体比例",groupIds:["identity","face","hair","bodyhair","body"]},
  {id:"styling",title:"造型",en:"Styling",desc:"内裤、袜子、穿搭、动作姿态与气质神态",groupIds:["underwear","socks","wardrobe","motion","presence"]},
  {id:"shooting",title:"拍摄",en:"Shooting",desc:"初始出图、画面与镜头、卡面设计",groupIds:["initial","camera","card"]}
];
// Right-side prompt tabs map to shooting groups only (not to the three left modules).
const SHOOTING_PROMPT_BY_GROUP={initial:"initial",camera:"outfit",card:"card"};
const SHOOTING_GROUP_BY_PROMPT={initial:"initial",outfit:"camera",card:"card"};
const PROMPT_FOCUS_LABEL={
  initial:{tab:"初始人物",shoot:"初始出图"},
  outfit:{tab:"服装造型",shoot:"画面与镜头"},
  card:{tab:"卡面风格",shoot:"卡面设计"}
};
const GROUP_BY_ID=()=>Object.fromEntries(GROUPS.map(g=>[g.id,g]));
const CHARACTER_GROUP_IDS=new Set(MODULES.find(m=>m.id==="character").groupIds);

const cameraFields=GROUPS.find(g=>g.id==="camera").fields;
cameraFields.scene.v.push(...p("博物馆展厅|museum gallery;美术馆白盒子|white-cube art gallery;书店二楼窗边|bookstore loft by a window;唱片行过道|record-shop aisle;老式理发店|vintage barbershop;日式温泉更衣室|onsen changing room;澡堂蒸汽间|steamy bathhouse interior;医院走廊|hospital corridor;实验室工作台|laboratory workbench;法庭休息区|courthouse lobby;机场贵宾室|airport lounge;高铁车厢内|inside a high-speed train car;出租车后座|back seat of a taxi;天桥之上|on a pedestrian overpass;地下通道|underground pedestrian passage;雨夜巷弄|rainy night alley;废弃工厂|abandoned factory;集装箱码头|shipping container yard;温室花房|glass greenhouse;竹林小径|bamboo forest path;雪后街道|street after snowfall;沙漠公路旁|beside a desert highway;湖边栈道|lakeside boardwalk;球场看台|stadium bleachers;拳击台角落|boxing-ring corner;瑜伽教室|yoga studio;钢琴练习室|piano practice room;落地窗顶层公寓|penthouse with floor-to-ceiling windows;老式电影院门厅|vintage cinema lobby;夜市灯火中|among night-market lights;清晨公园长椅|park bench at dawn;教堂侧廊|church side aisle;天台泳池边|rooftop poolside;木屋壁炉前|log cabin by a fireplace"));
cameraFields.lighting.v.push(...p("北向画室柔光|soft north-facing studio light;黄昏暖窗光|warm dusk window light;月光冷银光|cool silver moonlight;篝火跳动光|flickering campfire light;街灯昏黄光|dim amber streetlight;广告牌反光|billboard reflected light;屏幕蓝光映脸|blue screen glow on the face;手术灯冷白|cold surgical white light;隧道顶灯序列|sequential tunnel overhead lights;雨天湿地面反光|wet-ground reflections on a rainy day;烟雾体积光|volumetric light through haze;丁达尔光束|god-ray light beams;环形补光|ring-light fill;双柔光箱夹光|dual softbox clamshell lighting;硬侧光切割脸部|hard side light cutting the face;顶光压暗眼窝|overhead light darkening the eye sockets;逆光发丝光|backlit hair light;阴天港口漫射|diffused harbor overcast light;日落长影硬光|hard sunset light with long shadows;霓虹单色光|single-color neon wash;火光与冷环境混光|firelight mixed with cool ambient;清晨薄雾散射|early-morning mist diffusion;地下车库冷光|cool parking-garage lighting;餐厅吊灯点光|restaurant pendant practical lights;阳光穿过树叶|dappled sunlight through leaves"));
cameraFields.framing.v.push(...p("超近眼部特写|extreme eye close-up;嘴部与下颌特写|mouth and jaw close-up;手部特写入画|hands-focused close-up;过肩中景|over-the-shoulder medium shot;双人对话构图|two-shot conversation framing;全身偏左留白|full body with left-side negative space;全身偏右留白|full body with right-side negative space;对角线动态构图|diagonal dynamic composition;框架式门廊构图|doorway frame-within-frame;窗框构图|window-frame composition;低角度全身仰拍构图|low-angle full-body framing;高角度俯瞰全身|high-angle full-body overlook;行走跟拍中景|walking tracking medium shot;静止中心肖像|static centered portrait;不对称倾斜构图|asymmetric tilted composition;头顶大量天空留白|generous sky headroom;脚部完整入镜|feet fully in frame;半身侧面构图|half-body profile composition;倒影对称构图|reflection-symmetry composition;前景虚化人物清晰|foreground blur with sharp subject;背景叙事环境构图|background-story environmental framing;杂志封面式竖构图|magazine-cover vertical framing;电影宽画幅人物偏侧|cinemascope subject offset framing;群像中突出主角|hero isolated within a group frame"));
cameraFields.angle.v.push(...p("微仰英雄角|slight heroic low angle;极端仰拍|extreme low angle looking up;鸟瞰俯拍|bird's-eye overhead angle;斜上方四十五度|forty-five-degree high angle;正对胸口高度|chest-height straight-on angle;坐姿平视|seated eye-level angle;跟拍侧后方|tracking from rear-side;迎面跟拍|tracking straight toward the subject;绕射弧形机位|arcing orbit camera angle;门缝窥视角|door-gap voyeur angle;车内后视视角|from inside a car looking out;窗外看向室内|looking indoors from outside a window;镜中观察角|observed-through-mirror angle;楼梯上下对望|stairwell looking up or down;肩并肩同行角|side-by-side walking angle;跪姿仰视镜头|kneeling subject looking up at camera;站立俯视地面人物|standing high angle looking down at subject;镜头贴近下巴仰角|camera tight under the chin;侧面低机位行走|low side angle while walking;远景长焦压缩角|distant compressed long-lens angle;第一人称主观视角|first-person POV angle;第三人称过肩|third-person over-shoulder angle;轻微手持晃动角|subtle handheld shaky angle;稳定器平滑跟拍角|gimbal-smooth tracking angle"));
cameraFields.lens.v.push(...p("20mm超广角环境|20mm ultra-wide environmental lens;40mm人文街拍|40mm street documentary lens;58mm经典人像|58mm classic portrait lens;70-200mm长焦压缩|70-200mm telephoto compression;微距细节镜头|macro detail lens;移轴建筑感|tilt-shift architectural look;变形宽银幕镜头|anamorphic widescreen lens;老镜头柔边光晕|vintage soft-edge lens flare look;高对比黑白镜头感|high-contrast black-and-white lens character;奶油散景大光圈|creamy large-aperture bokeh;全景深纪实清晰|deep-focus documentary clarity;轻微暗角胶片镜头|subtle vignette film lens;鱼眼夸张透视|fisheye exaggerated perspective;长焦背景完全虚化|long-lens fully blurred background;中焦环境人像|medium-focal environmental portrait lens;电影感镜头呼吸|cinematic lens breathing feel;干净无畸变商业镜头|clean low-distortion commercial lens;街头抓拍变焦感|street-snap zoomed-in feel;人像长焦浅景深|portrait telephoto shallow DOF;环境叙事广角|storytelling wide environmental lens;静物级锐利细节|still-life level sharp detail;柔焦梦境镜头|soft-focus dreamy lens"));
cameraFields.texture.v.push(...p("35mm胶片颗粒|35mm film grain texture;中画幅通透感|medium-format clarity;大画幅细腻层次|large-format tonal depth;宝丽来即时成像|Polaroid instant-film look;过期胶片偏色|expired film color shift;数码锐利商业感|sharp digital commercial look;低保真复古录像|lo-fi retro video still;VHS磁带质感|VHS tape texture;电影感颗粒暗部|cinematic grain in shadows;高ISO夜景噪点|high-ISO night noise;干净无颗粒棚拍|clean grain-free studio look;湿版火棉胶质感|wet-plate collodion look;赛璐珞动画质感|cel-animation texture;厚涂油画质感|thick oil-painting texture;水彩淡染插画|watercolor wash illustration;赛博朋克数码噪点|cyberpunk digital noise;杂志铜版印刷感|magazine coated-print look;社交平台直出感|social-media native snapshot look;广告灯箱透光感|backlit lightbox ad look;纪录片手持质感|documentary handheld texture;时装秀后台抓拍|fashion-show backstage candid;运动赛事转播截帧|sports-broadcast still frame;独立电影低饱和|indie-film desaturated look;日杂清新印刷|Japanese magazine fresh print look"));
cameraFields.palette.v.push(...p("青橙电影调色|teal-and-orange cinematic grade;冷白极简|cool white minimal palette;暖琥珀室内|warm amber interior palette;暮光紫粉|twilight purple-pink palette;雾灰蓝绿|misty gray-teal palette;沙漠土黄|desert sand and ochre;深海蓝银|deep ocean blue and silver;秋叶红棕|autumn red-brown palette;春日嫩绿|fresh spring green palette;午夜靛蓝|midnight indigo palette;琥珀与炭灰|amber and charcoal;玫瑰金与灰|rose-gold and gray;铬银冷金属|chrome silver metallic cool;复古褐色调|sepia vintage tone;漂白高调白|bleached high-key white;浓郁暗调低key|rich low-key dark palette;糖果色街头|candy-colored street palette;军绿卡其|military green and khaki;酒红丝绒|burgundy velvet palette;冰蓝与炭黑|ice blue and charcoal black;落日珊瑚橙|sunset coral orange;苔藓森林色|moss forest palette;黑金奢华调|black-and-gold luxury palette;雾面马卡龙低饱和|matte low-saturation macaron palette;单色蓝调|monochrome blue tone"));

const STYLE={photo:{zh:"写实男性人物摄影，真实自然的人体结构与皮肤纹理",en:"photorealistic male portrait, realistic anatomy and natural skin texture"},cinema:{zh:"电影剧照风格男性人物，叙事性画面，细腻电影调色",en:"cinematic male character still, narrative visual, nuanced film color grading"},anime:{zh:"高质量男性动漫角色插画，精致线条与细腻上色",en:"high-quality male anime character illustration, refined linework and detailed coloring"}};
const NEG={zh:"低质量，低分辨率，模糊，失焦，塑料皮肤，过度磨皮，过度锐化，五官错位，脸部不对称，错误人体结构，肢体扭曲，多余肢体，多余手指，手部畸形，不自然姿势，重复人物，女性化身体，儿童，文字，字幕，水印，标志，边框，过曝，欠曝，色带，JPEG伪影",en:"low quality, low resolution, blurry, out of focus, plastic skin, over-smoothed skin, oversharpened, misaligned facial features, severe facial asymmetry, bad anatomy, distorted limbs, extra limbs, extra fingers, malformed hands, unnatural pose, duplicated person, feminine body, child, text, subtitles, watermark, logo, border, overexposed, underexposed, color banding, JPEG artifacts"};
const state={style:"photo",locked:new Set(),activePrompt:"initial",activeModule:"character",characterName:"",initialized:false,fixedCharacter:false};
const $=id=>document.getElementById(id);
const fields=()=>Object.assign({},...GROUPS.map(g=>g.fields));

function renderGroupSection(group,indexLabel){
  return `<section class="feature-section" id="${group.id}" data-group="${group.id}"><div class="section-heading"><span class="section-index">${indexLabel}</span><div><h2>${group.title}</h2><p>${group.desc}</p></div><button class="group-random" data-group-random="${group.id}" aria-label="随机${group.title}">随机此区域</button></div><div class="control-grid">${Object.entries(group.fields).map(([key,f])=>`<div class="control"><div class="control-head"><label for="${key}">${f.label}<span class="option-total">${f.v.length}项</span></label><button class="lock-btn" data-lock="${key}" title="锁定此项" aria-label="锁定${f.label}">◇</button></div><select id="${key}">${f.v.map((v,n)=>`<option value="${n}">${v[0]}</option>`).join("")}</select></div>`).join("")}</div></section>`;
}

/** Global 01–13 labels across modules for stable numbering. */
function buildGroupIndexMap(){
  const map={};
  let n=0;
  MODULES.forEach(module=>{
    module.groupIds.forEach(id=>{
      n+=1;
      map[id]=String(n).padStart(2,"0");
    });
  });
  return map;
}

function renderModuleSubnav(activeModuleId){
  const subnav=$("moduleSubnav");
  if(!subnav)return;
  const byId=GROUP_BY_ID();
  const indexMap=buildGroupIndexMap();
  const module=MODULES.find(m=>m.id===activeModuleId);
  if(!module){
    subnav.innerHTML="";
    return;
  }
  subnav.innerHTML=module.groupIds.map(id=>{
    const g=byId[id];
    if(!g)return"";
    return `<button type="button" class="module-sub" data-module-link="${module.id}" data-group-link="${g.id}"><span class="outline-num">${indexMap[id]}</span><span class="outline-sub-title">${g.title}</span></button>`;
  }).join("");
}

function build(){
  const byId=GROUP_BY_ID();
  const indexMap=buildGroupIndexMap();

  // Horizontal module tabs: 人物 | 造型 | 拍摄
  $("moduleTabRow").innerHTML=MODULES.map((module,moduleIndex)=>
    `<button type="button" class="module-tab" role="tab" data-focus-module="${module.id}" data-nav-module="${module.id}" aria-selected="false">
      <span class="module-tab-index">0${moduleIndex+1}</span>
      <span class="module-tab-label">${module.title}</span>
    </button>`
  ).join("");

  // Detail content always present; visibility switched by active module (not expand/collapse).
  $("groups").innerHTML=MODULES.map((module,moduleIndex)=>{
    const sections=module.groupIds.map(id=>{
      const g=byId[id];
      if(!g)return"";
      return renderGroupSection(g,indexMap[id]);
    }).join("");
    return `<section class="module-block" id="module-${module.id}" data-module="${module.id}">
      <header class="module-header">
        <div class="module-kicker">MODULE 0${moduleIndex+1} / ${module.en}</div>
        <div class="module-title-row"><h2>${module.title}</h2><span class="module-count">${module.groupIds.length} 个分区</span></div>
        <p>${module.desc}</p>
      </header>
      <div class="module-body">${sections}</div>
    </section>`;
  }).join("");

  const all=Object.values(fields());
  $("dimensionCount").textContent=all.length;
  $("optionCount").textContent=all.reduce((sum,f)=>sum+f.v.length,0)+"+";
  syncModuleFocus();
  syncPromptFocusHint();
  syncFixedCharacterUI();
}

/** Tabs in a row; subnav shows 01/02… for active module; detail area only switches content. */
function syncModuleFocus(){
  let active=state.activeModule||"character";
  if(state.fixedCharacter&&active==="character")active="styling";
  if(!MODULES.some(m=>m.id===active))active="character";
  if(state.fixedCharacter&&active==="character")active="styling";
  state.activeModule=active;
  document.body.dataset.activeModule=active;

  MODULES.forEach(module=>{
    const el=$(`module-${module.id}`);
    const tab=$("moduleTabRow")?.querySelector(`[data-focus-module="${module.id}"]`);
    const hideForFixed=state.fixedCharacter&&module.id==="character";
    const focused=!hideForFixed&&module.id===active;
    if(el){
      el.hidden=!focused;
      el.classList.toggle("is-active-module",focused);
      el.classList.toggle("is-hidden",hideForFixed);
    }
    if(tab){
      tab.hidden=hideForFixed;
      tab.classList.toggle("is-active",focused);
      tab.setAttribute("aria-selected",focused?"true":"false");
    }
  });
  renderModuleSubnav(active);
}

function setActiveModule(moduleId,{scroll=false,persist=true}={}){
  const module=MODULES.find(m=>m.id===moduleId);
  if(!module)return;
  if(state.fixedCharacter&&module.id==="character"){
    toast("指定人物模式下人物模块已关闭");
    return;
  }
  state.activeModule=module.id;
  syncModuleFocus();
  if(scroll)$(`module-${module.id}`)?.scrollIntoView({behavior:"smooth",block:"start"});
  if(persist&&state.initialized)persistCurrent();
}

/** Right panel only: which prompt text is shown (maps to shooting groups). */
function syncPromptFocusHint(){
  const active=state.activePrompt||"initial";
  document.body.dataset.promptFocus=active;
  document.body.classList.toggle("focus-initial",active==="initial");
  document.body.classList.toggle("focus-outfit",active==="outfit");
  document.body.classList.toggle("focus-card",active==="card");
  // Highlight the corresponding shooting subsection when shooting module is open.
  ["initial","camera","card"].forEach(groupId=>{
    const section=$(groupId);
    if(!section)return;
    const matched=SHOOTING_GROUP_BY_PROMPT[active]===groupId;
    section.classList.toggle("is-prompt-linked",matched);
  });
  const focusHint=$("focusHint");
  if(focusHint){
    const info=PROMPT_FOCUS_LABEL[active]||PROMPT_FOCUS_LABEL.initial;
    focusHint.textContent=state.fixedCharacter&&active==="initial"
      ?"指定人物模式：初始人物已关闭，请使用服装造型或卡面风格"
      :`当前提示词：${info.tab}　·　对应拍摄分区：${info.shoot}`;
  }
}

function syncFixedCharacterUI(){
  const on=!!state.fixedCharacter;
  document.body.classList.toggle("fixed-character",on);
  const btn=$("fixedCharacterBtn");
  if(btn){
    btn.classList.toggle("active",on);
    btn.setAttribute("aria-pressed",on?"true":"false");
    btn.innerHTML=on?`指定人物 <span>ON</span>`:`指定人物 <span>OFF</span>`;
  }
  document.querySelectorAll("[data-prompt-tab='initial']").forEach(el=>{
    el.disabled=on;
    el.classList.toggle("is-disabled-tab",on);
    el.title=on?"指定人物模式下已关闭人物生成":"对应拍摄分区：初始出图";
  });
  if(on&&state.activePrompt==="initial")activatePromptTab("outfit",{persist:false});
  if(on&&state.activeModule==="character")setActiveModule("styling",{scroll:false,persist:false});
  else syncModuleFocus();
  syncPromptFocusHint();
}

function setFixedCharacter(on,{notify=true}={}){
  state.fixedCharacter=!!on;
  syncFixedCharacterUI();
  render();
  if(notify)toast(state.fixedCharacter?"已开启指定人物：仅生成造型与拍摄提示词":"已关闭指定人物：恢复完整人物生成");
}
function chosen(){return Object.fromEntries(Object.entries(fields()).map(([k,f])=>[k,f.v[Number($(k).value)]]));}
function currentBodyModeKey(){
  return BODY_MODE_KEYS[Number($("poseCategory")?.value||0)]||"standing";
}
function applyBodyMode(modeIndex,{reset=false}={}){
  const key=BODY_MODE_KEYS[Number(modeIndex)]||"standing";
  const bank=BODY_MODE[key];
  const motion=GROUPS.find(g=>g.id==="motion")?.fields;
  if(!motion||!bank)return;
  motion.pose.v=withMotionOff(bank.pose);
  motion.action.v=withMotionOff(bank.action);
  motion.handGesture.v=withMotionOff(bank.hand);
  motion.legStance.v=withMotionOff(bank.legs);
  MOTION_DETAIL_KEYS.forEach(id=>{
    const label=MOTION_DETAIL_LABELS[id];
    const el=$(id);
    if(!el)return;
    const options=motion[id].v;
    const prev=Number(el.value)||0;
    const wasOff=prev===0;
    el.innerHTML=options.map((v,n)=>`<option value="${n}">${v[0]}</option>`).join("");
    // 0 = 关闭；启用时从 1 开始（第一项真实细节）
    if(reset)el.value=options.length>1?"1":"0";
    else if(wasOff)el.value="0";
    else el.value=String(Math.min(Math.max(prev,1),options.length-1));
    const total=el.closest(".control")?.querySelector(".option-total");
    if(total)total.textContent=`${Math.max(0,options.length-1)}项 +关闭`;
    const control=el.closest(".control");
    if(control)control.classList.toggle("is-motion-off",Number(el.value)===0);
    const lockBtn=control?.querySelector(".lock-btn");
    if(lockBtn)lockBtn.setAttribute("aria-label",`锁定${label}`);
  });
  if($("poseCategory")&&String($("poseCategory").value)!==String(modeIndex))$("poseCategory").value=String(modeIndex);
  syncMotionDetailOffUI();
}

function syncMotionDetailOffUI(){
  MOTION_DETAIL_KEYS.forEach(id=>{
    const el=$(id);
    if(!el)return;
    el.closest(".control")?.classList.toggle("is-motion-off",Number(el.value)===0);
  });
}

function randomize(respectLocks=true){
  const canChange=key=>!respectLocks||!state.locked.has(key);
  const deferredMotion=new Set(["pose","action","handGesture","legStance"]);
  const characterKeys=new Set(Object.keys(Object.assign({},...MODULES.find(m=>m.id==="character").groupIds.map(id=>GROUPS.find(g=>g.id===id)?.fields||{}))));
  Object.entries(fields()).forEach(([key,field])=>{
    if(deferredMotion.has(key))return;
    if(state.fixedCharacter&&characterKeys.has(key))return;
    if(canChange(key))$(key).value=Math.floor(Math.random()*field.v.length);
  });

  // Keep generated body measurements and garment construction internally plausible.
  const buildBmi=[18,19.5,22,21.5,23,23,23,24,24.5,25,27.5,30,20,29,31,30,28,21.5];
  const heightCm=Number($("height")?.selectedOptions?.[0]?.textContent.replace(/[^0-9.]/g,"")||0);
  if(!state.fixedCharacter&&canChange("weight")&&$("weight")&&heightCm){
    const bmi=buildBmi[Number($("build").value)]||23;
    const target=heightCm*heightCm*bmi/10000+(Math.random()*4-2);
    const weightField=fields().weight;
    let best=0,diff=Infinity;
    weightField.v.forEach((option,index)=>{const value=Number(option[0].replace(/[^0-9.]/g,""));if(Math.abs(value-target)<diff){best=index;diff=Math.abs(value-target)}});
    $("weight").value=best;
  }
  if(!state.fixedCharacter&&canChange("shoeSize")&&$("shoeSize")&&heightCm){
    const target=heightCm*0.151+(Math.random()*1.2-.6);
    const shoeField=fields().shoeSize;
    let best=0,diff=Infinity;
    shoeField.v.forEach((option,index)=>{const value=Number(option[0].split("cm")[0]);if(Math.abs(value-target)<diff){best=index;diff=Math.abs(value-target)}});
    $("shoeSize").value=best;
  }
  if(canChange("underwearLength")&&$("underwearLength")){
    const compatible=[
      [2,3],[1,2],[3,4],[4,5],[2,3,4],[0],[0],[0,1],[3,4,5],[1,2],[0,1],[3,4,5],
      [1,2],[2,3,4],[1,2,3],[2,3],[2,3],[0],[0],[0],[0],[0,1],[3,4,5],[3,4,5],
      [3,4,5],[2,3,4],[2,3],[1,2,3],[1,2],[3,4,5],[3,4,5],[1,2]
    ][Number($("underwearType").value)]||[1,2,3];
    $("underwearLength").value=compatible[Math.floor(Math.random()*compatible.length)];
  }
  if(!state.fixedCharacter&&$("hairOverall")){
    const densityMax={chestHair:8,abdominalHair:7,happyTrail:7,armpitHair:6,armHair:6,handHair:6,thighHair:7,legHair:7,footHair:6,backHair:7};
    const overall=Number($("hairOverall").value);
    Object.entries(densityMax).forEach(([key,max])=>{
      if(!canChange(key)||!$(key))return;
      if(overall===8){$(key).value=fields()[key].v.length-1;return}
      if(overall===9){$(key).value=Math.floor(Math.random()*(max+1));return}
      const center=Math.round(Math.min(overall,7)/7*max);
      $(key).value=Math.max(0,Math.min(max,center+(Math.floor(Math.random()*3)-1)));
    });
  }

  // Pose category: prefer standing as the default mass; then load matching action banks.
  const lockedMotion={};
  ["pose","action","handGesture","legStance"].forEach(key=>{
    if(!canChange(key)&&$(key))lockedMotion[key]=Number($(key).value);
  });
  const modeBefore=Number($("poseCategory")?.value||0);
  if(canChange("poseCategory")){
    // 0站 1坐 2躺 3走 4运动 — standing remains the default mass.
    const roll=Math.random();
    $("poseCategory").value=roll<0.34?0:roll<0.54?1:roll<0.66?2:roll<0.84?3:4;
  }
  const modeAfter=Number($("poseCategory")?.value||0);
  applyBodyMode(modeAfter,{reset:true});
  MOTION_DETAIL_KEYS.forEach(key=>{
    if(!$(key)||!fields()[key])return;
    const len=fields()[key].v.length;
    if(lockedMotion[key]!=null&&modeAfter===modeBefore){
      $(key).value=Math.min(lockedMotion[key],len-1);
    }else if(canChange(key)){
      // Randomize among enabled options only (skip index 0 = 关闭)
      $(key).value=len>1?String(1+Math.floor(Math.random()*(len-1))):"0";
    }else if(lockedMotion[key]!=null){
      $(key).value=Math.min(lockedMotion[key],len-1);
    }
  });

  // Presence harmony: keep mood / expression / gaze / hands coherent within the active posture.
  harmonizePresence(canChange);
  // Camera harmony: scene / light / lens / texture / palette combine naturally.
  harmonizeCamera(canChange);
  // If feet are fully barefoot, keep sockState on the barefoot option.
  if(canChange("sockState")&&isShoesBarefootOption(Number($("shoes").value))&&Math.random()<0.55){
    $("sockState").value=0;
  }
  render();
}

function isFullBarefootSockState(selection){
  const pair=selection?.sockState;
  if(!pair)return false;
  return pair[0].includes("赤脚，不穿袜子")||pair[1].includes("barefoot with no socks");
}
function isShoesBarefootOption(index){
  const pair=fields().shoes?.v?.[index];
  return !!pair&&(pair[0]==="赤脚"||pair[1]==="barefoot");
}
function isShoesBarefoot(selection){
  return isShoesBarefootOption(Number($("shoes")?.value ?? -1))||(!!selection?.shoes&&(selection.shoes[0]==="赤脚"||selection.shoes[1]==="barefoot"));
}
function isNoUpperGarment(selection){
  return !!selection?.top&&(selection.top[0].includes("无上装")||selection.top[1].includes("no upper garment"));
}
function isNoBottomGarment(selection){
  return !!selection?.bottom&&(selection.bottom[0].includes("无下装")||selection.bottom[1].includes("no bottoms"));
}
function buildSocksPromptList(selection,lang,idx,density){
  // Fully barefoot: never dump sock construction details into the prompt.
  if(isFullBarefootSockState(selection)){
    return lang==="zh"
      ?["赤脚，双脚完全不穿袜子、丝袜、船袜或任何袜类面料，脚趾与脚背完全可见"]
      :["completely barefoot on both feet with no socks, stockings, hosiery, ankle socks, or any sock fabric; toes and tops of feet fully visible"];
  }
  const group=GROUPS.find(g=>g.id==="socks");
  const list=Object.keys(group.fields).map(key=>selection[key][idx]);
  return density==="compact"?list.slice(0,6):list;
}
function syncSockControls(){
  const bare=!!$("sockState")&&Number($("sockState").value)===0;
  const sockFieldKeys=Object.keys(GROUPS.find(g=>g.id==="socks")?.fields||{}).filter(key=>key!=="sockState");
  sockFieldKeys.forEach(key=>{
    const el=$(key);
    if(!el)return;
    el.disabled=bare;
    el.closest(".control")?.classList.toggle("is-disabled",bare);
  });
}

/** Pick a random index from candidates, falling back to full range. */
function pickIndex(candidates, length){
  if(candidates&&candidates.length)return candidates[Math.floor(Math.random()*candidates.length)];
  return Math.floor(Math.random()*length);
}

/** Soft keyword match on bilingual option text. */
function optionText(fieldKey, index){
  const option=fields()[fieldKey]?.v[index];
  return option?`${option[0]} ${option[1]}`.toLowerCase():"";
}

function findOptionIndices(fieldKey, predicates){
  const list=fields()[fieldKey]?.v||[];
  return list.map((option,index)=>({index,text:`${option[0]} ${option[1]}`.toLowerCase()}))
    .filter(item=>predicates.some(fn=>fn(item.text)))
    .map(item=>item.index);
}

/**
 * Re-roll aura fields and keep hands/actions coherent with the active body mode.
 * Pose category banks already prevent standing/sitting/lying/walking/sports mix-ups.
 */
function harmonizePresence(canChange){
  const all=fields();
  if(!all.mood||!all.expression)return;

  const moodText=optionText("mood", Number($("mood").value));
  const calmMood=/安静|克制|沉稳|理性|神秘|内敛|疲惫|书卷|禁欲|禅意|忧郁|孤狼|冷感|矜持|疏离|quiet|restrained|calm|rational|mysterious|reserved|tired|bookish|ascetic|zen|melanchol|lone-wolf|cool|distant|aristocrat/.test(moodText);
  const warmMood=/温柔|亲和|阳光|开朗|邻家|治愈|大叔|少年|自然|gentle|approachable|bright|cheerful|boy-next-door|healing|youthful|warm|natural/.test(moodText);
  const sharpMood=/自信|精英|干练|军人|霸总|锋利|攻击|冷峻|模特|confident|professional|military|ceo|sharp|aggressive|cool high-fashion|distant and cool/.test(moodText);
  const wildMood=/野性|街头|摇滚|不羁|乐队|冒险|浪子|运动|活力|wild|streetwise|rock|rebellious|band|adventurous|roguish|sporty|energetic/.test(moodText);
  const mode=currentBodyModeKey();

  if(canChange("expression")){
    const expr=all.expression.v;
    let pool=findOptionIndices("expression", [
      text=>mode==="sports"&&/专注|咬牙|疲惫|严肃|露齿|挑眉|focused|gritted|tired|serious|toothy|raised eyebrow/.test(text),
      text=>mode==="walking"&&/中性|微笑|浅笑|若有所思|疲惫|neutral|smile|half-smile|thoughtful|tired/.test(text),
      text=>calmMood&&/中性|若有所思|疲惫|闭眼|沉思|抿唇|低|皱眉|失神|克制|neutral|thoughtful|tired|closed|pensive|pressed|frown|dazed|restraint|downcast|downturned/.test(text),
      text=>warmMood&&/微笑|浅笑|露齿|大笑|温柔|眼角|含笑|smile|laugh|tender|warm|toothy|half-smile/.test(text),
      text=>sharpMood&&/严肃|冷淡|挑眉|直视|冷笑|挑衅|凝视|serious|cool direct|raised eyebrow|smirk|challenging|stare|contempt/.test(text),
      text=>wildMood&&/大笑|坏笑|挑眉|露齿|得意|挑衅|laugh|mischievous|grin|raised eyebrow|smug|challenging/.test(text)
    ]);
    const classics=[0,1,2,4,5,6].filter(i=>i<expr.length);
    pool=[...new Set([...pool,...classics])];
    if(pool.length)$("expression").value=pickIndex(pool, expr.length);
  }

  if(canChange("gazeDirection")&&all.gazeDirection){
    const exprText=optionText("expression", Number($("expression").value));
    let pool;
    if(/闭眼|closed eyes/.test(exprText)){
      pool=findOptionIndices("gazeDirection", [text=>/闭眼|eyes closed/.test(text)]);
    }else if(mode==="lying"){
      pool=findOptionIndices("gazeDirection", [text=>/天花板|天空|镜头|闭眼|手机|手中|ceiling|sky|camera|closed|phone|object|upward|above/.test(text)]);
    }else if(mode==="walking"){
      pool=findOptionIndices("gazeDirection", [text=>/前方|远方|镜头|回望|低头|地面|ahead|distance|camera|looking back|down|ground|path/.test(text)]);
    }else if(mode==="sports"){
      pool=findOptionIndices("gazeDirection", [text=>/前方|镜头|目标|专注|远方|ahead|camera|target|focused|distance|upward/.test(text)]);
    }else if(/低头|沉思|looking down|pensive|向下/.test(exprText)){
      pool=findOptionIndices("gazeDirection", [text=>/低头|地面|手中|手机|脚尖|文件|眼帘|down|ground|object|phone|toes|document|downcast|half-lidded/.test(text)]);
    }else if(/直视|对视|挑衅|冷淡|凝视|direct eye|challenging|stare|cool direct/.test(exprText)){
      pool=findOptionIndices("gazeDirection", [text=>/直视镜头|略过镜头|斜视|镜头上方|looking directly|beside the lens|sidelong|above the camera|off-camera/.test(text)]);
    }else if(/远处|远方|distance|回望|looking back/.test(exprText)){
      pool=findOptionIndices("gazeDirection", [text=>/远方|窗外|画外|天空|distance|window|off-camera|sky|over the shoulder/.test(text)]);
    }else{
      pool=findOptionIndices("gazeDirection", [text=>/.*/.test(text)]);
      if(Math.random()<0.55){
        const cameraish=findOptionIndices("gazeDirection", [text=>/镜头|camera|lens/.test(text)]);
        const ambient=findOptionIndices("gazeDirection", [text=>!/镜头|camera|lens/.test(text)]);
        pool=Math.random()<0.5?cameraish:ambient;
      }
    }
    if(pool&&pool.length)$("gazeDirection").value=pickIndex(pool, all.gazeDirection.v.length);
  }

  if(canChange("handGesture")&&all.handGesture&&!isMotionDetailKeyOff("handGesture")){
    const poseText=isMotionDetailKeyOff("pose")?"":optionText("pose", Number($("pose").value));
    const actionText=isMotionDetailKeyOff("action")?"":optionText("action", Number($("action").value));
    let pool;
    if(mode==="walking"){
      pool=findOptionIndices("handGesture", [text=>/摆动|插袋|提包|公文包|伞|手机|行李箱|狗|购物袋|自行车|walking|swing|pocket|bag|briefcase|umbrella|phone|luggage|leash|shopping|bicycle|handlebar/.test(text)]);
    }else if(mode==="sports"){
      pool=findOptionIndices("handGesture", [text=>/摆臂|撑膝|擦汗|杠铃|俯卧撑|单杠|拳|篮球|网球|壶铃|战绳|平板|膝盖|叉腰|running|knees|sweat|barbell|push-up|pull-up|boxing|basketball|tennis|kettlebell|battle|plank|hips/.test(text)]);
    }else if(/插袋|pocket/.test(poseText+actionText)){
      pool=findOptionIndices("handGesture", [text=>/插袋|pocket|腰带|belt|垂落|sides|身后|behind/.test(text)]);
    }else if(/双臂交叉|arms crossed/.test(poseText)){
      pool=findOptionIndices("handGesture", [text=>/双臂交叉|arms crossed|轻握|clasped|交叠|interlaced/.test(text)]);
    }else if(/手机|phone|消息|message/.test(actionText)){
      pool=findOptionIndices("handGesture", [text=>/手机|phone|垂落|sides|膝|lap/.test(text)]);
    }else if(/咖啡|书|coffee|book|杂志|magazine|笔|pen|笔记本|notebook/.test(actionText)){
      pool=findOptionIndices("handGesture", [text=>/咖啡|cup|书|book|笔|pen|热饮|drink|桌|table|膝|lap|捧|holding/.test(text)]);
    }else if(mode==="sitting"){
      pool=findOptionIndices("handGesture", [text=>/膝|lap|托腮|chin|桌|table|垂|rest|交叠|clasped|手机|phone|咖啡|cup|书|book/.test(text)]);
    }else if(mode==="lying"){
      pool=findOptionIndices("handGesture", [text=>/后脑|head|腹部|abdomen|身侧|sides|胸口|chest|手机|phone|书|book|额头|forehead|撑头|propping/.test(text)]);
    }else{
      const free=findOptionIndices("handGesture", [text=>!/手持|holding|捧|提包|雨伞|相机|笔|钥匙|umbrella|camera|pen|keys|bag|drink/.test(text)]);
      const holding=findOptionIndices("handGesture", [text=>/手持|holding|捧|提包|雨伞|相机|笔|钥匙|umbrella|camera|pen|keys|bag|drink/.test(text)]);
      pool=Math.random()<0.65?free:holding;
    }
    if(pool&&pool.length){
      // Never auto-pick the "关闭" option during harmony.
      const enabled=pool.filter(i=>i>0);
      $("handGesture").value=pickIndex(enabled.length?enabled:pool, all.handGesture.v.length);
      if(Number($("handGesture").value)===0&&all.handGesture.v.length>1)$("handGesture").value=1;
    }
  }

  if(canChange("action")&&all.action&&!isMotionDetailKeyOff("action")){
    let pool=findOptionIndices("action", [
      text=>mode==="sports"&&/跑|训练|深蹲|投篮|拉伸|游泳|骑行|拳击|run|training|squat|shoot|stretch|swim|cycling|boxing|jump/.test(text),
      text=>mode==="walking"&&/行走|漫步|走来|远去|楼梯|斑马线|雨中|walk|stroll|stairs|crosswalk|rain|toward|away/.test(text),
      text=>calmMood&&/阅读|窗|咖啡|看镜头|安静|休息|闭眼|book|window|coffee|quietly|rest|closed|looking/.test(text),
      text=>warmMood&&/咖啡|厨房|食物|植物|书店|coffee|kitchen|food|plant|bookstore|drink/.test(text),
      text=>sharpMood&&/领带|袖扣|公文包|镜前|地铁|电梯|电脑|打字|cufflink|necktie|briefcase|mirror|train|elevator|laptop|typing/.test(text),
      text=>wildMood&&/吉他|运动|雨中|风|自行车|香烟|训练|音乐|guitar|exercise|rain|wind|bicycle|cigarette|training|music|towel/.test(text)
    ]).filter(i=>i>0);
    const everyday=[1,2,3,4,5,6,7,8,9].filter(i=>i<all.action.v.length);
    pool=[...new Set([...pool,...everyday])];
    if(pool.length)$("action").value=pickIndex(pool, all.action.v.length);
  }
}

function buildPresencePromptList(s,lang,idx,density){
  const aura=density==="compact"
    ?[s.mood[idx],s.expression[idx]]
    :[s.mood[idx],s.expression[idx],s.gazeDirection[idx]];
  // poseCategory always included; each detail group can be independently closed.
  const motion=[s.poseCategory[idx]];
  const detailKeys=density==="compact"?["pose","action"]:MOTION_DETAIL_KEYS;
  detailKeys.forEach(key=>{
    if(isMotionDetailOff(s[key]))return;
    motion.push(s[key][idx]);
  });
  return [...aura,...motion];
}

/** Identity list: preset name overrides nameRule so random generated names never leak in. */
function buildIdentityPromptList(s,lang,idx,density){
  const group=GROUPS.find(g=>g.id==="identity");
  const keys=Object.keys(group.fields).filter(key=>{
    if(key!=="nameRule")return true;
    // When a saved/preset character name exists, drop name-generation rules entirely.
    return !state.characterName;
  });
  let list=keys.map(key=>s[key][idx]);
  if(density==="compact")list=list.slice(0,6);
  if(state.characterName){
    list.unshift(
      lang==="zh"
        ?`人物姓名固定为「${state.characterName}」，禁止按姓名规则另生成、翻译、音译或改写姓名`
        :`character name is fixed as "${state.characterName}"; do not generate, translate, transliterate, or rewrite the name via any name rule`
    );
  }
  return list;
}

function profileTextLanguageNote(s,lang){
  const zh=s.profileTextLanguage?.[0]||"仅中文";
  const en=s.profileTextLanguage?.[1]||"Chinese text only";
  if(/无文字|no on-image text/i.test(`${zh} ${en}`)){
    return lang==="zh"
      ?"画面内禁止出现任何语言文字、姓名标签或资料字母"
      :"forbid any on-image text, name labels, or written characters in any language";
  }
  return lang==="zh"
    ?`画面内资料文字语言必须严格为「${zh}」，禁止混用未选中的语言，禁止随机切换中/英/日/韩等语言`
    :`on-image profile text language must strictly be "${en}"; do not mix unselected languages or randomly switch among Chinese, English, Japanese, Korean, etc.`;
}

/**
 * Soft-harmonize camera fields so scene, light, lens, texture and palette
 * mix old and new options without clashing (e.g. studio light on a rainy alley).
 */
function harmonizeCamera(canChange){
  const all=fields();
  if(!all.scene||!all.lighting)return;

  const sceneText=optionText("scene", Number($("scene").value));
  const isStudio=/摄影棚|无缝|studio|seamless|backdrop|白盒子|white-cube/.test(sceneText);
  const isNight=/夜晚|霓虹|夜市|月光|雨夜|neon|night|midnight|moonlight/.test(sceneText);
  const isOutdoor=/街道|海边|森林|港口|屋顶|天台|球场|公路|雪|沙漠|公园|竹林|巷|码头|street|seaside|forest|harbor|rooftop|court|highway|snow|desert|park|bamboo|alley|pier|overpass|boardwalk/.test(sceneText);
  const isIndoor=/公寓|咖啡馆|图书馆|办公室|工作室|走廊|卧室|厨房|书店|理发|温泉|实验室|车厢|影院|教室|apartment|cafe|library|office|workshop|corridor|bedroom|kitchen|bookstore|barber|onsen|laboratory|train|cinema|studio interior|penthouse|cabin/.test(sceneText);
  const isUrban=/城市|地铁|霓虹|便利店|停车场|天桥|地下|夜市|机场|city|subway|neon|convenience|parking|overpass|underground|night-market|airport|taxi/.test(sceneText);
  const isNature=/森林|海边|高山|湖|竹林|沙漠|雪|公园|温室|forest|seaside|mountain|lake|bamboo|desert|snow|park|greenhouse|harbor|boardwalk/.test(sceneText);

  if(canChange("lighting")){
    let pool=findOptionIndices("lighting", [
      text=>isStudio&&/柔光|柔光箱|蝴蝶|伦勃朗|分割|正面|环形|夹光|棚|softbox|Rembrandt|butterfly|split|frontal|ring|clamshell|studio|north-facing/.test(text),
      text=>isNight&&/霓虹|月光|街灯|广告牌|屏幕|低调|轮廓|汽车灯|舞台|neon|moonlight|streetlight|billboard|screen|low-key|rim|headlights|spotlight|tunnel/.test(text),
      text=>isOutdoor&&!isNight&&/自然|阴天|清晨|日落|正午|金色|漫射|树叶|港口|window|overcast|morning|golden|midday|sunset|diffused|dappled|harbor|mist/.test(text),
      text=>isIndoor&&!isStudio&&/窗光|室内|暖色|荧光|餐厅|吊灯|烛光|window|interior|warm practical|fluorescent|pendant|candle|screen glow|amber/.test(text)
    ]);
    const classics=[0,1,2,3,5,6,8,10].filter(i=>i<all.lighting.v.length);
    pool=[...new Set([...pool,...classics])];
    if(pool.length)$("lighting").value=pickIndex(pool, all.lighting.v.length);
  }

  if(canChange("lens")){
    const framingText=optionText("framing", Number($("framing")?.value||0));
    let pool;
    if(/特写|close-up|眼部|嘴部|手部/.test(framingText)){
      pool=findOptionIndices("lens", [text=>/85|105|135|人像|微距|浅景深|长焦|portrait|macro|shallow|telephoto|bokeh|58|70-200/.test(text)]);
    }else if(/环境|全身|宽银幕|environmental|full-body|wide cinematic|群像|天空/.test(framingText)){
      pool=findOptionIndices("lens", [text=>/24|28|20|35|环境|广角|深景深|纪实|wide|environmental|deep focus|documentary|anamorphic|storytelling/.test(text)]);
    }else if(isStudio){
      pool=findOptionIndices("lens", [text=>/50|85|105|中画幅|商业|标准|portrait|standard|medium-format|commercial|clean|58/.test(text)]);
    }else if(isUrban||isOutdoor){
      pool=findOptionIndices("lens", [text=>/35|28|40|50|街拍|纪实|手持|documentary|street|handheld|40mm|35mm|28mm/.test(text)]);
    }
    if(pool&&pool.length){
      const classics=[0,1,2,3,8,9].filter(i=>i<all.lens.v.length);
      pool=[...new Set([...pool,...classics])];
      $("lens").value=pickIndex(pool, all.lens.v.length);
    }
  }

  if(canChange("texture")){
    let pool=findOptionIndices("texture", [
      text=>isStudio&&/商业|棚拍|杂志|时装|干净|commercial|studio|fashion editorial|grain-free|catalog|magazine/.test(text),
      text=>isNight&&/夜景|颗粒|霓虹|电影|高ISO|VHS|night|grain|cinematic|neon|noise|lo-fi|cyberpunk/.test(text),
      text=>isOutdoor&&/纪实|街头|抓拍|胶片|手持|documentary|street|candid|film|handheld|snapshot/.test(text),
      text=>isNature&&/胶片|清透|日系|自然|电影|film|airy|Japanese|natural|cinematic|desaturated/.test(text)
    ]);
    const classics=[0,1,2,3,5,6,7].filter(i=>i<all.texture.v.length);
    pool=[...new Set([...pool,...classics])];
    if(pool.length)$("texture").value=pickIndex(pool, all.texture.v.length);
  }

  if(canChange("palette")){
    const lightText=optionText("lighting", Number($("lighting").value));
    let pool=findOptionIndices("palette", [
      text=>isNight&&/霓虹|靛蓝|青橙|冷|蓝紫|午夜|neon|indigo|teal-and-orange|cool|violet|midnight|chrome|ice blue/.test(text),
      text=>/金色日落|暖|篝火|琥珀|餐厅|golden|warm|firelight|amber|sunset|candle/.test(lightText)&&/暖|金|琥珀|橙|日落|棕|暖金|warm|gold|amber|orange|sunset|brown|coral/.test(text),
      text=>isStudio&&/中性|黑白|冷白|极简|海军|自然|neutral|monochrome|cool white|minimal|navy|black-and-white|high-key/.test(text),
      text=>isNature&&/绿|森林|海|沙漠|秋|春|苔藓|forest|ocean|desert|autumn|spring|moss|earthy|teal/.test(text),
      text=>isUrban&&/冷灰|霓虹|青橙|铬银|蓝|gray-blue|neon|teal-and-orange|chrome|city|candy/.test(text)
    ]);
    const classics=[0,1,2,3,4,8].filter(i=>i<all.palette.v.length);
    pool=[...new Set([...pool,...classics])];
    if(pool.length)$("palette").value=pickIndex(pool, all.palette.v.length);
  }

  if(canChange("angle")&&canChange("framing")){
    const framingText=optionText("framing", Number($("framing").value));
    if(/特写|close-up|头肩|chest-up|半身|waist-up/.test(framingText)){
      const pool=findOptionIndices("angle", [text=>/平视|轻微|正面|四分之三|眼|eye-level|slightly|straight-on|three-quarter|chest-height|profile/.test(text)]);
      if(pool.length&&Math.random()<0.7)$("angle").value=pickIndex(pool, all.angle.v.length);
    }else if(/全身|full-body|环境|environmental|宽银幕|cinemascope/.test(framingText)){
      const pool=findOptionIndices("angle", [text=>/低机位|俯拍|平视|远距离|跟拍|腰部|地面|low|high angle|eye-level|telephoto|tracking|waist-level|ground|orbit|heroic/.test(text)]);
      if(pool.length&&Math.random()<0.7)$("angle").value=pickIndex(pool, all.angle.v.length);
    }
  }
}
function randomizeGroup(groupId){
  const group=GROUPS.find(item=>item.id===groupId);
  if(!group)return;
  const originalLocks=new Set(state.locked);
  Object.keys(fields()).forEach(key=>{if(!Object.hasOwn(group.fields,key))state.locked.add(key)});
  randomize(true);
  state.locked=originalLocks;
  render();
  toast(`已随机调整“${group.title}”`);
}
function render(){
  const lang=$("language").value,idx=lang==="zh"?0:1,s=chosen(),density=$("density").value;
  const sep=lang==="zh"?"，":", ",stop=lang==="zh"?"。":". ";
  const valueList=(id,compactCount)=>{
    const group=GROUPS.find(g=>g.id===id);
    const list=Object.keys(group.fields).map(key=>s[key][idx]);
    return density==="compact"?list.slice(0,compactCount):list;
  };
  const section=(zh,en,list)=>`${lang==="zh"?zh:en}${lang==="zh"?"：":": "}${list.join(sep)}`;
  const custom=$("customInput").value.trim(),model=$("model").value,ratio=$("ratio").value;
  const ratioCode=ratio.split(" ")[0];
  const ratioText=lang==="zh"?ratio:{"2:3 竖版":"2:3 portrait","3:4 竖版":"3:4 portrait","1:1 方形":"1:1 square","16:9 横版":"16:9 landscape"}[ratio];
  const addModelSyntax=(text,forcedRatio,promptKind="initial")=>{
    const r=forcedRatio||ratioCode;
    if(model==="midjourney")return `${text} --ar ${r} --style raw`;
    if(model==="sdxl")return `${lang==="zh"?"主体描述":"subject description"}: ${text}`;
    if(model==="gpt"){
      if(promptKind==="outfit")return lang==="zh"?`GPT Image 生成指令：请完整遵循以下人物、穿搭与构图设定。输出纯净单人写真，不要在画面中生成任何文字或人物资料。${text}`:`GPT Image instruction: Follow every character, wardrobe, and composition requirement below. Output a clean single-subject photo with no on-image text or character data. ${text}`;
      return lang==="zh"?`GPT Image 生成指令：请完整遵循以下人物、构图与材质设定，不省略关键细节。${text}`:`GPT Image instruction: Follow every character, composition, and material requirement below without omitting key details. ${text}`;
    }
    if(model==="nanobanana"){
      if(promptKind==="outfit")return lang==="zh"?`Nano Banana Pro 图像指令：【首要目标】保持同一成年男性的身份与外貌绝对一致。【执行原则】先锁定人物身份，再执行服装与场景变化；生成纯净服装写真，禁止画面出现文字、资料栏或档案信息。${text}`:`Nano Banana Pro image instruction: [Primary goal] Keep the same adult male identity and appearance absolutely consistent. [Execution order] Lock identity first, then apply wardrobe and scene changes; generate a clean fashion photo with no on-image text, profile panels, or dossier data. ${text}`;
      return lang==="zh"?`Nano Banana Pro 图像指令：【首要目标】保持同一成年男性的身份、脸部和身体数据绝对一致。【执行原则】先锁定人物身份，再执行服装或卡面变化；严格遵循多视图、文字和材质要求。${text}`:`Nano Banana Pro image instruction: [Primary goal] Keep the same adult male identity, face, and body measurements absolutely consistent. [Execution order] Lock identity first, then apply wardrobe or card changes; strictly follow view, typography, and material requirements. ${text}`;
    }
    if(model==="grok"){
      if(promptKind==="outfit")return lang==="zh"?`Grok Image 生成指令：生成清晰、直接、细节充分的单人服装写真。不要自由改写人物身份；逐项执行以下设定，优先保证自然解剖与真实材质；画面中不要出现任何文字或人物资料信息。${text}`:`Grok Image instruction: Create a clear, direct, richly detailed single-subject wardrobe photo. Do not reinterpret the character identity; execute every requirement below and prioritize natural anatomy and realistic materials; do not render any text or character data in the image. ${text}`;
      return lang==="zh"?`Grok Image 生成指令：生成清晰、直接、细节充分的画面。不要自由改写人物身份；逐项执行以下设定，并优先保证自然解剖、真实材质和可读信息。${text}`:`Grok Image instruction: Create a clear, direct, richly detailed image. Do not reinterpret the character identity; execute every requirement below and prioritize natural anatomy, realistic materials, and legible information. ${text}`;
    }
    return text;
  };

  const identity=buildIdentityPromptList(s,lang,idx,density),face=valueList("face",6),hair=valueList("hair",3),bodyHair=valueList("bodyhair",6),body=valueList("body",7),underwear=valueList("underwear",8),presence=buildPresencePromptList(s,lang,idx,density),wardrobe=valueList("wardrobe",4),initial=valueList("initial",10),camera=valueList("camera",5),card=valueList("card",6);
  const barefootOnly=isFullBarefootSockState(s);
  const underwearOnlyOutfit=isNoUpperGarment(s)&&isNoBottomGarment(s);
  const socks=buildSocksPromptList(s,lang,idx,density);
  const fixedMode=!!state.fixedCharacter;
  const textLangConstraint=profileTextLanguageNote(s,lang);
  const standardDossier=s.initialOutput[0].startsWith("标准综合人物资料板");
  const initialRatio=standardDossier||s.initialOutput[0].includes("16:9")?"16:9":ratioCode;
  let initialPrompt="";
  if(fixedMode){
    initialPrompt=lang==="zh"
      ?"【指定人物模式】已关闭人物生成。当前只需生成造型与拍摄提示词：请切换到「服装造型」或「卡面风格」。"
      :"[Fixed-character mode] Character generation is disabled. Only styling and shooting prompts are needed — switch to Outfit or Card.";
  }else{
    const initialIntro=barefootOnly
      ?(lang==="zh"?"创建一位成年男性的非色情、非挑逗性人物基础设定图。人物仅穿所选内裤，双脚赤脚且不穿任何袜子或鞋履，不穿其他服装。画面用于角色建模、服装试穿与身份一致性参考":"Create a non-erotic, non-suggestive base character reference of one adult man. He wears only the selected underwear, is completely barefoot with no socks or footwear, and wears no other clothing. The image is intended for character modeling, virtual fitting, and identity-consistency reference")
      :(lang==="zh"?"创建一位成年男性的非色情、非挑逗性人物基础设定图。人物仅穿所选内裤，足部状态按袜子选项执行，不穿其他服装或鞋履。画面用于角色建模、服装试穿与身份一致性参考":"Create a non-erotic, non-suggestive base character reference of one adult man. He wears only the selected underwear; follow the chosen sock or barefoot state, with no other clothing or footwear. The image is intended for character modeling, virtual fitting, and identity-consistency reference");
    const layoutBlueprint=standardDossier
      ?(lang==="zh"
        ?`硬性版式蓝图：使用16:9横向单张画布和清晰、互不重叠的分区网格。左侧约20%宽度是从上到下的完整人物档案栏；中间约36%宽度只放同一人物的全身正面与严格90度侧面，必须从头顶完整显示到脚底；右侧约44%宽度分成上下两层，右上是等大的面部正面特写与面部90度侧面特写，右下是双腿正面、单脚侧面与双脚脚底三个放大细节格；画布最底部横跨全宽设置一条单行核心资料带。不得放置第三个背面全身像，不得把画布替换成三个等宽全身视图，不得省略面部和足部放大格。文字资料使用所选资料栏版式、信息密度与字体，但不能占用或遮挡人物细节区域。${textLangConstraint}`
        :`Mandatory layout blueprint: use one 16:9 landscape canvas with a clean, non-overlapping panel grid. The left 20% is a full top-to-bottom character dossier column. The center 36% contains only a full-body front view and a strict 90-degree side view of the same man, each completely visible from head to soles. The right 44% is divided into two rows: the upper row contains equally sized front-face and strict 90-degree profile close-ups; the lower row contains three enlarged detail panels showing both legs from the front, one foot from the side, and both soles. Add one full-width single-line core-data strip across the very bottom. Do not add a third full-body back view, do not replace this board with three equal full-body views, and do not omit the enlarged face or foot panels. Apply the selected information-panel layout, density, and typography without covering any character-detail area. ${textLangConstraint}`)
      :(lang==="zh"
        ?`硬性版式要求：严格按照“${s.initialOutput[0]}”组织画布，完整保留所选视图和细节区域。除非图片类型明确写有背面，否则禁止增加背面全身像；禁止擅自简化为三个等宽全身视图。文字资料必须采用“${s.profileDisplay[0]}”，信息密度为“${s.profileDensity[0]}”，字体为“${s.profileTypography[0]}”，且不得遮挡人物。${textLangConstraint}`
        :`Mandatory layout requirement: organize the canvas exactly as "${s.initialOutput[1]}" and preserve every requested view and detail panel. Do not add a full-body back view unless the selected image type explicitly requests one, and never simplify the result into three equal full-body views. Use "${s.profileDisplay[1]}" for the information layout, "${s.profileDensity[1]}" for data density, and "${s.profileTypography[1]}" for typography without covering the character. ${textLangConstraint}`);
    const initialQuality=barefootOnly
      ?(lang==="zh"?"采用中性专业模特姿态，完整显示头顶到脚底；身高、体重、体型和脚码在视觉上相互合理；准确表现胸毛、腹毛、肚脐下方毛线、腋毛、臂毛、手背毛、大腿毛、小腿毛、脚背趾毛和背毛的独立分布。所有全身与特写视图必须是同一人物、同一内裤、同一毛发分布、同一身体比例和同一发型。面部特写是全身人物的放大裁切，不是新人物；脚部特写必须准确对应全身人物，且必须是赤脚、无任何袜子。皮肤、体毛与内裤面料真实，私密部位被内裤完整遮盖":"Use a neutral professional model stance and show the body completely from head to soles. Height, weight, build, and shoe size must look mutually plausible. Accurately depict the independent distribution of chest, abdominal, happy-trail, underarm, arm, hand, thigh, lower-leg, foot, toe, and back hair. Every full-body and close-up view must show the same identity, underwear, body-hair map, proportions, and hairstyle. Facial close-ups must be magnified crops of the full-body subject, not a new person; foot close-ups must match the full-body subject exactly and remain fully barefoot with no socks. Render realistic skin, body hair, and underwear fabric; underwear fully covers intimate anatomy")
      :(lang==="zh"?"采用中性专业模特姿态，完整显示头顶到脚底；身高、体重、体型和脚码在视觉上相互合理；准确表现胸毛、腹毛、肚脐下方毛线、腋毛、臂毛、手背毛、大腿毛、小腿毛、脚背趾毛和背毛的独立分布。所有全身与特写视图必须是同一人物、同一内裤、同一毛发分布、同一身体比例和同一发型。面部特写是全身人物的放大裁切，不是新人物；脚部特写必须准确对应全身人物。皮肤、体毛、内裤面料与袜子材质真实，私密部位被内裤完整遮盖":"Use a neutral professional model stance and show the body completely from head to soles. Height, weight, build, and shoe size must look mutually plausible. Accurately depict the independent distribution of chest, abdominal, happy-trail, underarm, arm, hand, thigh, lower-leg, foot, toe, and back hair. Every full-body and close-up view must show the same identity, underwear, body-hair map, proportions, and hairstyle. Facial close-ups must be magnified crops of the full-body subject, not a new person; foot close-ups must match the full-body subject exactly. Render realistic skin, body hair, underwear fabric, and hosiery; underwear fully covers intimate anatomy");
    const footSectionTitle=barefootOnly?["足部状态","Foot state"]:["袜子与足部状态","Socks and foot state"];
    initialPrompt=[STYLE[state.style][lang],initialIntro,section("身份资料","Identity profile",identity),section("脸部与头发","Face and head hair",[...face,...hair]),section("身体资料","Body profile",body),section("体毛分区","Body-hair map",bodyHair),section("内裤造型","Underwear styling",underwear),section(footSectionTitle[0],footSectionTitle[1],socks),section("初始图规格","Base-image specification",initial),layoutBlueprint,section("影像质感","Image treatment",camera.slice(-3)),custom&&(lang==="zh"?`补充要求：${custom}`:`Additional requirements: ${custom}`),lang==="zh"?`画幅：${initialRatio}`:`Aspect ratio: ${initialRatio}`,initialQuality].filter(Boolean).join(stop)+(lang==="zh"?"。":".");
    initialPrompt=addModelSyntax(initialPrompt,initialRatio,"initial");
  }

  const fixedRef=lang==="zh"
    ?"【指定人物模式】以外貌已确定的同一成年男性为唯一身份参考，不要重新设计五官、年龄感、体型或体毛；只执行造型与拍摄变化"
    :"[Fixed-character mode] Use the already-defined adult male appearance as the sole identity reference; do not redesign face, age appearance, build, or body hair; only apply styling and shooting changes";
  const outfitIntro=fixedMode
    ?(underwearOnlyOutfit
      ?(lang==="zh"?"基于指定人物生成一张纯净的单人造型写真。保持人物身份完全一致，不穿上装与下装，仅保留所选内裤作为遮盖，可按选项保留鞋履、袜子与配饰":"Based on the fixed character, generate a clean single-subject styling photo. Keep identity fully consistent; no top or bottoms—only the selected underwear as coverage; shoes, socks, and accessories may follow selections")
      :(lang==="zh"?"基于指定人物生成一张纯净的服装造型写真。保持人物身份完全一致，只改变服装造型、动作和场景":"Based on the fixed character, generate a clean wardrobe styling photograph. Keep identity fully consistent and change only wardrobe, action, and scene"))
    :(underwearOnlyOutfit
      ?(lang==="zh"?"使用初始人物设定图中的同一位成年男性作为唯一身份参考，生成一张纯净的单人写真。严格保持他的脸部结构、年龄感、肤色、发型、身高体感、体型、脚型与体毛分布不变。人物不穿上装与下装，仅保留所选内裤作为遮盖，可按选项保留鞋履、袜子与配饰。这是单人造型写真，不是人物资料板、设定表或收藏卡":"Use the exact same adult man from the base character reference as the sole identity reference and generate one clean single-subject photograph. Preserve his facial structure, age appearance, skin tone, hairstyle, height impression, build, foot shape, and body-hair distribution. He wears no top or bottoms—only the selected underwear as coverage—while shoes, socks, and accessories may follow the selected options. This is a single-subject styling photo, not a character dossier, reference sheet, or collectible card")
      :(lang==="zh"?"使用初始人物设定图中的同一位成年男性作为唯一身份参考，生成一张纯净的服装造型写真。严格保持他的脸部结构、年龄感、肤色、发型、身高体感、体型、脚型与体毛分布不变，只进行服装造型、动作和场景变化。这是单人时尚/生活写真，不是人物资料板、设定表或收藏卡":"Use the exact same adult man from the base character reference as the sole identity reference and generate one clean wardrobe styling photograph. Preserve his facial structure, age appearance, skin tone, hairstyle, height impression, build, foot shape, and body-hair distribution; change only wardrobe, action, and scene. This is a single-subject fashion/lifestyle photo, not a character dossier, reference sheet, or collectible card"));
  // Visual-only identity for outfit: omit name / name-rule / MBTI so models don't paint stats onto the image.
  const outfitIdentity=fixedMode
    ?[fixedRef]
    :[s.age[idx],s.apparentAge?.[idx],s.ethnicity[idx],s.nationality[idx],s.occupation[idx],s.era[idx],...body,...face.slice(0,4),...hair].filter(Boolean);
  const outfitNoText=lang==="zh"
    ?"硬性画面禁令：画面中不得出现任何文字、字母、数字、姓名、年龄、身高、体重、脚码、MBTI、职业标签、人物简介、资料栏、档案边框、参数表、字幕、水印、标志或 UI 信息层；身高体重等数据仅用于塑造身体比例，禁止以可读文字或标注形式出现"
    :"Hard image ban: no text, letters, numbers, names, age, height, weight, shoe size, MBTI, job labels, biography, profile panels, dossier frames, stat tables, captions, subtitles, watermarks, logos, or UI overlays may appear in the image; measurements exist only to shape proportions and must never be rendered as readable text or callouts";
  const outfitQuality=underwearOnlyOutfit
    ?(barefootOnly
      ?(lang==="zh"?"人物不穿上装、下装与外套，仅保留所选内裤；双脚赤脚，禁止生成袜子或鞋履。内裤版型、面料与贴合真实，私密部位被内裤完整遮盖。姿态重心自然，背景服务于人物，光影方向统一，保持同一人物身份。输出必须是干净的单人影像画面，无文字、无资料叠加":"He wears no top, bottoms, or outerwear—only the selected underwear. Feet are completely barefoot; do not generate socks or footwear. Underwear construction, fabric, and fit must look real, fully covering intimate anatomy. Keep a balanced pose, supportive background, coherent lighting, and the exact same identity. Output must be a clean single-subject photograph with no text and no information overlay")
      :(lang==="zh"?"人物不穿上装、下装与外套，仅保留所选内裤作为遮盖；鞋履、袜子与配饰按选项执行。内裤与足部细节真实，私密部位被内裤完整遮盖。姿态重心自然，背景服务于人物，光影方向统一，保持同一人物身份。输出必须是干净的单人影像画面，无文字、无资料叠加":"He wears no top, bottoms, or outerwear—only the selected underwear as coverage; shoes, socks, and accessories follow the selected options. Underwear and foot details must look real, with intimate anatomy fully covered. Keep a balanced pose, supportive background, coherent lighting, and the exact same identity. Output must be a clean single-subject photograph with no text and no information overlay"))
    :(barefootOnly
      ?(lang==="zh"?"穿搭必须符合所选时代、职业和人物气质。上装、下装、外套、鞋履、配饰与内裤在层级上合理；若鞋履为赤脚，则双脚不得出现任何袜子。面料厚度、接缝、褶皱与裤脚真实；被衣服遮挡的体毛无需透出。人物姿态重心自然，背景服务于穿搭，光影方向统一，保持同一人物身份。输出必须是干净的单人影像画面，无文字、无资料叠加":"Wardrobe must suit the selected era, occupation, and personality. Tops, bottoms, outerwear, shoes, accessories, and underwear must layer logically; if footwear is barefoot, do not render any socks. Fabric weight, seams, folds, and hems must look real; body hair hidden by garments must not show through. Keep a balanced pose, supportive background, coherent lighting, and the exact same identity. Output must be a clean single-subject photograph with no text and no information overlay")
      :(lang==="zh"?"穿搭必须符合所选时代、职业和人物气质。上装、下装、外套、鞋履、配饰、内裤和袜子在层级上合理，面料厚度、接缝、褶皱、裤脚与袜口真实；被衣服遮挡的体毛无需透出。人物姿态重心自然，背景服务于穿搭，光影方向统一，保持同一人物身份。输出必须是干净的单人影像画面，无文字、无资料叠加":"Wardrobe must suit the selected era, occupation, and personality. Tops, bottoms, outerwear, shoes, accessories, underwear, and socks must layer logically, with realistic fabric weight, seams, folds, hems, and sock cuffs; body hair hidden by garments must not show through. Keep a balanced pose, supportive background, coherent lighting, and the exact same identity. Output must be a clean single-subject photograph with no text and no information overlay"));
  const sockOutfitSection=barefootOnly
    ?section("足部状态","Foot state",socks)
    :section("袜子造型","Sock styling",socks);
  let outfitPrompt=[STYLE[state.style][lang],outfitIntro,fixedMode&&fixedRef,outfitNoText,section(fixedMode?"身份约束":"外貌参考（仅视觉一致性）",fixedMode?"Identity constraint":"Appearance reference (visual consistency only)",outfitIdentity),section("内裤底层","Underwear base layer",underwear),sockOutfitSection,section(underwearOnlyOutfit?"穿着状态":"完整穿搭",underwearOnlyOutfit?"Dress state":"Complete outfit",wardrobe),section("气质神态与动作姿态","Presence and body action",presence),section("场景与镜头","Scene and camera",camera),custom&&(lang==="zh"?`补充要求：${custom}`:`Additional requirements: ${custom}`),lang==="zh"?`画幅：${ratioText}`:`Aspect ratio: ${ratioText}`,outfitQuality].filter(Boolean).join(stop)+(lang==="zh"?"。":".");
  outfitPrompt=addModelSyntax(outfitPrompt,null,"outfit");

  const cardIntro=fixedMode
    ?(lang==="zh"?"基于指定人物与当前服装造型，制作收藏卡或人物资料卡。不要重新设计人物外貌，只执行卡面版式与视觉设计":"Based on the fixed character and current outfit styling, create a collectible or profile card. Do not redesign the character appearance; only apply card layout and visual design")
    :(barefootOnly
      ?(lang==="zh"?"把服装造型图中的同一位成年男性制作成收藏卡或人物资料卡。人物身份、脸部、身体比例、服装必须与前两套提示词完全一致，双脚保持赤脚无袜子，不重新设计角色":"Turn the exact same adult man from the styled-outfit image into a collectible card or profile card. Identity, face, body proportions, and outfit must remain fully consistent with the previous two prompts; keep both feet barefoot with no socks; do not redesign the character")
      :(lang==="zh"?"把服装造型图中的同一位成年男性制作成收藏卡或人物资料卡。人物身份、脸部、身体比例、服装和袜子必须与前两套提示词完全一致，不重新设计角色":"Turn the exact same adult man from the styled-outfit image into a collectible card or profile card. Identity, face, body proportions, outfit, and socks must remain fully consistent with the previous two prompts; do not redesign the character"));
  const cardNameRule=state.characterName
    ?(lang==="zh"
      ?`若显示文字，姓名必须固定为「${state.characterName}」，禁止另造、翻译或改写姓名`
      :`if text is shown, the name must stay fixed as "${state.characterName}"; do not invent, translate, or rewrite the name`)
    :(lang==="zh"
      ?"若显示文字且需要姓名，再按姓名规则与国籍生成一次即可，禁止同时输出多个候选姓名"
      :"if text requires a name and none is fixed, generate one name from the name rule and nationality only; never output multiple candidate names");
  const cardQuality=lang==="zh"
    ?`卡面信息层级清楚，人物是第一视觉焦点，边框、背景、稀有度和表面效果符合统一设计系统。${cardNameRule}；年龄、身高、体重、脚码与MBTI必须准确沿用人物资料；文字保持可读，不生成真实品牌标志或受保护商标。属性数值应与职业、体型和气质合理对应。${textLangConstraint}`
    :`Use a clear information hierarchy with the character as the primary focus. Frame, background, rarity, and surface finish must form one coherent design system. ${cardNameRule}; accurately preserve age, height, weight, shoe size, and MBTI; keep typography legible and avoid real brand logos or protected trademarks. Attribute values should plausibly reflect occupation, build, and personality. ${textLangConstraint}`;
  const cardData=fixedMode
    ?[fixedRef,state.characterName?(lang==="zh"?`人物姓名固定：${state.characterName}`:`fixed character name: ${state.characterName}`):null].filter(Boolean)
    :[...identity,...body,...face.slice(0,3),...hair];
  let cardPrompt=[cardIntro,section(fixedMode?"身份约束":"人物资料",fixedMode?"Identity constraint":"Character data",cardData),section("卡面人物造型","Card character styling",[...wardrobe,...socks,...presence]),section("卡面设计","Card design",card),section("色彩参考","Color reference",camera.slice(-1)),custom&&(lang==="zh"?`补充要求：${custom}`:`Additional requirements: ${custom}`),lang==="zh"?`画幅：${ratioText}`:`Aspect ratio: ${ratioText}`,cardQuality].filter(Boolean).join(stop)+(lang==="zh"?"。":".");
  cardPrompt=addModelSyntax(cardPrompt,null,"card");

  const extraNeg=$("negativeInput").value.trim();
  const barefootNeg=barefootOnly?(lang==="zh"?"袜子，船袜，中筒袜，丝袜，任何袜类，脚上织物":"socks, ankle socks, crew socks, stockings, hosiery, any sock fabric on the feet"):"";
  const neg=lang==="zh"?"低质量，低分辨率，模糊，失焦，塑料皮肤，过度磨皮，错误人体结构，肢体扭曲，多余肢体，多余手指，手部畸形，脚趾畸形，视图之间身份不一致，身高体重比例矛盾，体毛分布在不同视图中变化，内裤透明，内裤无法完整遮盖私密部位，色情姿势，挑逗性构图，未成年人，重复人物，服装穿模，错误文字，乱码文字，虚构品牌标志，水印，过曝，欠曝，色带，JPEG伪影":"low quality, low resolution, blurry, out of focus, plastic skin, over-smoothed skin, bad anatomy, distorted limbs, extra limbs, extra fingers, malformed hands, malformed toes, inconsistent identity between views, implausible height-to-weight ratio, changing body-hair distribution between views, transparent underwear, underwear failing to cover intimate anatomy, erotic pose, suggestive composition, minor, duplicated person, clothing clipping, illegible text, misspelled text, fabricated brand logo, watermark, overexposed, underexposed, color banding, JPEG artifacts";
  $("initialPrompt").textContent=initialPrompt;$("outfitPrompt").textContent=outfitPrompt;$("cardPrompt").textContent=cardPrompt;
  $("initialCharCount").textContent=`${initialPrompt.length} ${lang==="zh"?"字":"chars"}`;$("outfitCharCount").textContent=`${outfitPrompt.length} ${lang==="zh"?"字":"chars"}`;$("cardCharCount").textContent=`${cardPrompt.length} ${lang==="zh"?"字":"chars"}`;
  $("negativePrompt").textContent=[neg,barefootNeg,extraNeg].filter(Boolean).join(sep);
  $("profileStrip").innerHTML=[
    fixedMode?"指定人物":null,
    s.age?.[0],s.apparentAge?.[0],s.nationality?.[0],s.height?.[0],s.weight?.[0],s.shoeSize?.[0],s.build?.[0],s.hairOverall?.[0],s.underwearType?.[0],barefootOnly?"赤脚":s.sockState?.[0],underwearOnlyOutfit?"仅内裤":s.top?.[0]
  ].filter(Boolean).map(x=>`<span>${x}</span>`).join("");
  const sockSummaryRows=barefootOnly
    ?[["足部状态","赤脚，不穿袜子"],["袜子细节","不适用（赤脚）"]]
    :[["足部状态",s.sockState[0]],["类型",s.sockType[0]],["袜筒",s.sockLength[0]],["颜色",s.sockColor[0]],["丹尼数",s.sockDenier[0]],["光泽",s.sockSheen[0]]];
  const summarySections=fixedMode?[
    ["模式",[["指定人物","开启"],["姓名",state.characterName||"未命名"],["说明","仅生成造型与拍摄提示词"]]],
    ["内裤",[["类型",s.underwearType[0]],["腰位",s.underwearRise[0]],["材质",s.underwearMaterial[0]],["颜色",s.underwearColor[0]],["图案",s.underwearPattern[0]]]],
    ["袜子",sockSummaryRows],
    ["穿搭",[["上装",s.top[0]],["下装",s.bottom[0]],["外套",s.outerwear[0]],["鞋履",s.shoes[0]]]],
    ["气质 / 动作",[["气质",s.mood[0]],["表情",s.expression[0]],["姿态类型",s.poseCategory[0]],["具体姿势",isMotionDetailOff(s.pose)?"关闭":s.pose[0]],["情景动作",isMotionDetailOff(s.action)?"关闭":s.action[0]],["手部动作",isMotionDetailOff(s.handGesture)?"关闭":s.handGesture[0]],["腿部姿态",isMotionDetailOff(s.legStance)?"关闭":s.legStance[0]]]],
    ["初始出图",[["类型",s.initialOutput[0]],["背景",s.initialBackground[0]],["光线",s.initialLighting[0]],["资料版式",s.profileDisplay[0]],["文字语言",s.profileTextLanguage[0]],["字体",s.profileTypography[0]]]],
    ["卡面",[["类型",s.cardStyle[0]],["稀有度",s.rarity[0]],["配色",s.cardPalette[0]],["布局",s.cardLayout[0]]]]
  ]:[
    ["基本资料",[["姓名",state.characterName||"未命名"],["姓名规则",state.characterName?"已由预设姓名覆盖":s.nameRule[0]],["年龄",s.age[0]],["外表年龄",s.apparentAge[0]],["时代",s.era[0]],["国籍",s.nationality[0]],["职业",s.occupation[0]],["MBTI",s.mbti[0]]]],
    ["脸部特征",[["脸型",s.faceShape[0]],["眼型",s.eyes[0]],["鼻型",s.nose[0]],["嘴唇",s.lips[0]],["发型",s.hairstyle[0]]]],
    ["体型 / 身体",[["身高",s.height[0]],["体重",s.weight[0]],["体型",s.build[0]],["脚码",s.shoeSize[0]],["脚型",s.footShape[0]]]],
    ["体毛概览",[["总体",s.hairOverall[0]],["胸毛",s.chestHair[0]],["腹毛",s.abdominalHair[0]],["腋毛",s.armpitHair[0]],["腿毛",s.legHair[0]]]],
    ["内裤",[["类型",s.underwearType[0]],["腰位",s.underwearRise[0]],["材质",s.underwearMaterial[0]],["颜色",s.underwearColor[0]],["图案",s.underwearPattern[0]]]],
    ["袜子",sockSummaryRows],
    ["穿搭",[["上装",s.top[0]],["下装",s.bottom[0]],["外套",s.outerwear[0]],["鞋履",s.shoes[0]]]],
    ["气质 / 动作",[["气质",s.mood[0]],["表情",s.expression[0]],["姿态类型",s.poseCategory[0]],["具体姿势",isMotionDetailOff(s.pose)?"关闭":s.pose[0]],["情景动作",isMotionDetailOff(s.action)?"关闭":s.action[0]],["手部动作",isMotionDetailOff(s.handGesture)?"关闭":s.handGesture[0]],["腿部姿态",isMotionDetailOff(s.legStance)?"关闭":s.legStance[0]]]],
    ["初始出图",[["类型",s.initialOutput[0]],["背景",s.initialBackground[0]],["光线",s.initialLighting[0]],["资料版式",s.profileDisplay[0]],["文字语言",s.profileTextLanguage[0]],["字体",s.profileTypography[0]]]],
    ["卡面",[["类型",s.cardStyle[0]],["稀有度",s.rarity[0]],["配色",s.cardPalette[0]],["布局",s.cardLayout[0]]]]
  ];
  $("summaryGrid").innerHTML=summarySections.map(([title,rows])=>`<section class="summary-section"><h4>${title}</h4>${rows.map(([label,value])=>`<div class="summary-row"><span>${label}</span><strong>${value}</strong></div>`).join("")}</section>`).join("");
  $("activePresetName").textContent=state.characterName||(fixedMode?"指定人物":"未命名人物");
  $("lockCount").textContent=`${state.locked.size} 项已锁定`;
  syncSockControls();
  syncMotionDetailOffUI();
  // Preset name locks nameRule UI so "生成符合国籍的自然姓名" cannot override it.
  const nameRuleEl=$("nameRule");
  if(nameRuleEl){
    const lockedByName=!!state.characterName;
    nameRuleEl.disabled=lockedByName;
    nameRuleEl.closest(".control")?.classList.toggle("is-disabled",lockedByName);
  }
  syncModuleFocus();
  syncPromptFocusHint();
  if(state.initialized)persistCurrent();
}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>$("toast").classList.remove("show"),1600)}
function getHistory(){return JSON.parse(localStorage.getItem("malePromptHistoryV2")||"[]")}
function updateHistory(){$("historyCount").textContent=getHistory().length}
function renderHistory(){const items=getHistory();$("historyList").innerHTML=items.length?items.map(x=>`<article class="history-item"><time>${x.time}</time><p>${x.prompt}</p></article>`).join(""):`<p class="empty-history">还没有保存的提示词</p>`}

const PRESET_KEY="malePromptStudioPresetsV4";
const CURRENT_KEY="malePromptStudioCurrentV4";
function escapeHtml(text){return String(text).replace(/[&<>'"]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]))}
function getPresets(){try{const value=JSON.parse(localStorage.getItem(PRESET_KEY)||"[]");return Array.isArray(value)?value:[]}catch{return[]}}
function setPresets(items){localStorage.setItem(PRESET_KEY,JSON.stringify(items));updatePresetCount()}
function updatePresetCount(){$("presetCount").textContent=getPresets().length}
function captureConfig(){
  return {
    version:4,
    characterName:state.characterName,
    style:state.style,
    activePrompt:state.activePrompt||"initial",
    activeModule:state.activeModule||"character",
    fixedCharacter:!!state.fixedCharacter,
    locked:[...state.locked],
    selections:Object.fromEntries(Object.keys(fields()).map(key=>[key,$(key)?.value]).filter(([,value])=>value!=null)),
    settings:{language:$("language").value,density:$("density").value,model:$("model").value,ratio:$("ratio").value,custom:$("customInput").value,negative:$("negativeInput").value}
  };
}
function activatePromptTab(type,{persist=true}={}){
  let target=["initial","outfit","card"].includes(type)?type:"initial";
  if(state.fixedCharacter&&target==="initial")target="outfit";
  state.activePrompt=target;
  document.querySelectorAll("[data-prompt-tab]").forEach(button=>button.classList.toggle("active",button.dataset.promptTab===target));
  document.querySelectorAll("[data-prompt-view]").forEach(view=>view.classList.toggle("active",view.dataset.promptView===target));
  // Right tabs only switch prompt content — they never control left modules.
  syncPromptFocusHint();
  if(persist&&state.initialized)persistCurrent();
}
function applyConfig(config,notify=true){
  if(!config||typeof config!=="object")throw new Error("资料格式无效");
  const selections=config.selections||{};
  // Restore pose category first so pose/action option banks match saved indices.
  const modeIndex=selections.poseCategory!=null?Number(selections.poseCategory):0;
  if($("poseCategory")){
    $("poseCategory").value=String(Number.isFinite(modeIndex)?Math.max(0,Math.min(BODY_MODE_KEYS.length-1,modeIndex)):0);
    applyBodyMode(Number($("poseCategory").value),{reset:true});
  }
  Object.entries(selections).forEach(([key,value])=>{
    if(key==="poseCategory")return;
    const element=$(key);
    if(!element||element.tagName!=="SELECT")return;
    const normalized=String(value);
    if([...element.options].some(option=>option.value===normalized))element.value=normalized;
  });
  const settings=config.settings||{};
  ["language","density","model","ratio"].forEach(key=>{if(settings[key]!=null&&$(key)&&[...$(key).options].some(option=>option.value===String(settings[key])||option.textContent===String(settings[key])))$(key).value=String(settings[key])});
  if(settings.custom!=null)$("customInput").value=String(settings.custom).slice(0,300);
  if(settings.negative!=null)$("negativeInput").value=String(settings.negative).slice(0,300);
  state.style=["photo","cinema","anime"].includes(config.style)?config.style:"photo";
  // Never keep a sticky characterName from presets/import — it was locking nameRule forever.
  // Form selections (including nameRule) already carry the loaded information.
  state.characterName="";
  state.fixedCharacter=!!config.fixedCharacter;
  state.activeModule=["character","styling","shooting"].includes(config.activeModule)?config.activeModule:"character";
  if(state.fixedCharacter&&state.activeModule==="character")state.activeModule="styling";
  state.locked=new Set((config.locked||[]).filter(key=>Object.hasOwn(fields(),key)));
  document.querySelectorAll(".segmented button").forEach(button=>button.classList.toggle("active",button.dataset.style===state.style));
  document.querySelectorAll(".lock-btn").forEach(button=>{const locked=state.locked.has(button.dataset.lock);button.classList.toggle("locked",locked);button.textContent=locked?"◆":"◇"});
  syncFixedCharacterUI();
  syncModuleFocus();
  activatePromptTab(config.activePrompt||(state.fixedCharacter?"outfit":"initial"),{persist:false});
  render();
  if(notify)toast(`已载入“${state.characterName||"未命名人物"}”`);
}
// Session draft is intentionally not persisted: presets apply only when the user loads one.
// Opening the page always starts clean so a previous preset cannot stick across visits.
function persistCurrent(){/* no-op: do not auto-restore last character/preset on next visit */}
function clearSessionDraft(){try{localStorage.removeItem(CURRENT_KEY)}catch{/* ignore */}}
function configLabel(config,key){const field=fields()[key],index=Number(config?.selections?.[key]);return field?.v?.[index]?.[0]||"—"}
function renderPresets(){
  const presets=getPresets();
  $("presetList").innerHTML=presets.length?presets.map(item=>`<article class="preset-item"><div><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(configLabel(item.config,"age"))} · ${escapeHtml(configLabel(item.config,"height"))} · ${escapeHtml(configLabel(item.config,"top"))}</span></div><button data-load-preset="${item.id}">载入</button><button class="delete-preset" data-delete-preset="${item.id}">删除</button></article>`).join(""):`<p class="empty-history">还没有保存的人物预设</p>`;
}
function saveNamedPreset(){
  const name=$("presetName").value.trim();
  if(!name){toast("请输入人物名称");$("presetName").focus();return}
  // Snapshot current form; keep preset library name separate from live name-rule binding.
  const config=captureConfig();
  config.characterName=name.slice(0,40);
  const items=getPresets(),existing=items.find(item=>item.name===name);
  const record={id:existing?.id||`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,name:name.slice(0,40),updatedAt:new Date().toISOString(),config};
  const next=existing?items.map(item=>item.id===existing.id?record:item):[record,...items];
  setPresets(next.slice(0,100));
  renderPresets();
  $("presetName").value="";
  // Saving must not lock nameRule / keep a sticky "active preset" in the workbench.
  state.characterName="";
  render();
  toast(existing?"已更新人物预设":"已保存人物预设");
}

/** Apply a preset once, then detach so it no longer overrides name rules. */
function loadPresetOnce(item){
  if(!item?.config)return;
  applyConfig(item.config,false);
  // Keep all loaded field values; clear sticky preset identity so nameRule works again.
  state.characterName="";
  const nameRuleEl=$("nameRule");
  if(nameRuleEl){
    nameRuleEl.disabled=false;
    nameRuleEl.closest(".control")?.classList.remove("is-disabled");
  }
  $("activePresetName")&&($("activePresetName").textContent="未命名人物");
  render();
  toast(`已载入「${item.name}」的选项；预设已复位，姓名规则恢复可选`);
}
function exportData(){
  const payload={schema:"male-prompt-studio",version:4,exportedAt:new Date().toISOString(),current:captureConfig(),presets:getPresets()};
  const json=JSON.stringify(payload,null,2);$("exportText").value=json;$("exportFallback").hidden=false;
  const blob=new Blob([json],{type:"application/json"});
  const url=URL.createObjectURL(blob),link=document.createElement("a");
  const safeName=(state.characterName||"male-prompt-data").replace(/[\\/:*?"<>|]+/g,"-");
  link.href=url;link.download=`${safeName}-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("资料已导出");
}
async function importData(file){
  if(!file)return;
  try{
    const data=JSON.parse(await file.text());
    if(data.schema==="male-prompt-studio"){
      const merged=getPresets();
      (Array.isArray(data.presets)?data.presets:[]).forEach(incoming=>{if(!incoming?.config)return;const index=merged.findIndex(item=>item.name===incoming.name);if(index>=0)merged[index]=incoming;else merged.push(incoming)});
      setPresets(merged.slice(0,100));
      if(data.current)applyConfig(data.current,false);
    }else if(data.selections){applyConfig(data,false)}else throw new Error("不支持的资料文件");
    renderPresets();toast("资料导入完成");
  }catch(error){toast(`导入失败：${error.message||"文件无效"}`)}finally{$("importFile").value=""}
}

build();
applyBodyMode(0,{reset:true});
$("customIndex").textContent="＋";
// Always start clean: presets stay in the library, but only apply when the user clicks 载入.
clearSessionDraft();
state.characterName="";
state.fixedCharacter=false;
state.activeModule="character";
state.activePrompt="initial";
randomize(false);
["initialOutput","initialBackground","initialLighting","initialPose","profileDisplay","profileTextLanguage","profileDensity","profileTypography","layoutDiscipline","sockState","poseCategory"].forEach(key=>{if($(key))$(key).value=0});
applyBodyMode(0,{reset:true});
syncFixedCharacterUI();
syncModuleFocus();
activatePromptTab("initial",{persist:false});
render();
state.initialized=true;updateHistory();updatePresetCount();
$("groups").addEventListener("change",e=>{
  if(e.target?.id==="poseCategory"){
    // Keep each detail group's on/off (index 0) when switching pose category banks.
    const offState=Object.fromEntries(MOTION_DETAIL_KEYS.map(key=>[key,Number($(key)?.value)===0]));
    applyBodyMode(Number(e.target.value)||0,{reset:false});
    MOTION_DETAIL_KEYS.forEach(key=>{
      if(offState[key]&&$(key))$(key).value="0";
      else if($(key)&&Number($(key).value)===0)$(key).value="1";
    });
  }
  if(MOTION_DETAIL_KEYS.includes(e.target?.id))syncMotionDetailOffUI();
  render();
});
$("groups").addEventListener("click",e=>{
  const region=e.target.closest("[data-group-random]");
  if(region){
    const groupId=region.dataset.groupRandom;
    if(state.fixedCharacter&&CHARACTER_GROUP_IDS.has(groupId)){toast("指定人物模式下人物分区已锁定");return}
    randomizeGroup(groupId);
    return;
  }
  const b=e.target.closest("[data-lock]");
  if(!b)return;
  const k=b.dataset.lock;
  if(state.fixedCharacter&&CHARACTER_GROUP_IDS.has(Object.keys(fields()).includes(k)?GROUPS.find(g=>g.fields[k])?.id:"")){
    // still allow locks on styling; character fields are hidden so this is rare
  }
  state.locked.has(k)?state.locked.delete(k):state.locked.add(k);
  b.classList.toggle("locked",state.locked.has(k));
  b.textContent=state.locked.has(k)?"◆":"◇";
  render();
});
$("sectionNav")?.addEventListener("click",e=>{
  const moduleBtn=e.target.closest("[data-focus-module]");
  if(moduleBtn){
    e.preventDefault();
    setActiveModule(moduleBtn.dataset.focusModule,{scroll:false});
    return;
  }
  const sub=e.target.closest("[data-group-link]");
  if(sub){
    e.preventDefault();
    const moduleId=sub.dataset.moduleLink;
    const groupId=sub.dataset.groupLink;
    if(state.fixedCharacter&&moduleId==="character"){toast("指定人物模式下人物模块已关闭");return}
    if(state.activeModule!==moduleId)setActiveModule(moduleId,{scroll:false,persist:true});
    requestAnimationFrame(()=>{
      const target=$(groupId);
      if(target){
        target.classList.add("is-jump-target");
        target.scrollIntoView({behavior:"smooth",block:"start"});
        setTimeout(()=>target.classList.remove("is-jump-target"),900);
      }
    });
    if(groupId&&SHOOTING_PROMPT_BY_GROUP[groupId])activatePromptTab(SHOOTING_PROMPT_BY_GROUP[groupId]);
  }
});
$("groups")?.addEventListener("focusin",e=>{
  const section=e.target.closest(".feature-section[data-group]");
  if(!section)return;
  const groupId=section.dataset.group;
  if(SHOOTING_PROMPT_BY_GROUP[groupId])activatePromptTab(SHOOTING_PROMPT_BY_GROUP[groupId],{persist:false});
});
document.querySelector(".segmented").addEventListener("click",e=>{if(!e.target.dataset.style)return;state.style=e.target.dataset.style;document.querySelectorAll(".segmented button").forEach(b=>b.classList.toggle("active",b===e.target));render()});
[$("language"),$("density"),$("model"),$("ratio")].forEach(el=>el.addEventListener("change",render));[$("customInput"),$("negativeInput")].forEach(el=>el.addEventListener("input",render));
$("generateBtn").addEventListener("click",()=>randomize(false));$("rerollUnlockedBtn").addEventListener("click",()=>randomize(true));
$("unlockBtn").addEventListener("click",()=>{state.locked.clear();document.querySelectorAll(".lock-btn").forEach(b=>{b.classList.remove("locked");b.textContent="◇"});render();toast("已全部解锁")});
$("resetBtn").addEventListener("click",()=>{
  Object.keys(fields()).forEach(k=>{if($(k))$(k).value=0});
  applyBodyMode(0,{reset:true});
  $("customInput").value="";
  $("negativeInput").value="";
  state.characterName="";
  state.fixedCharacter=false;
  state.activeModule="character";
  state.locked.clear();
  document.querySelectorAll(".lock-btn").forEach(button=>{button.classList.remove("locked");button.textContent="◇"});
  syncFixedCharacterUI();
  syncModuleFocus();
  activatePromptTab("initial",{persist:false});
  render();
});
$("fixedCharacterBtn")?.addEventListener("click",()=>setFixedCharacter(!state.fixedCharacter));
document.querySelectorAll(".copy-button").forEach(b=>b.addEventListener("click",async()=>{await navigator.clipboard.writeText($(b.dataset.copy).textContent);b.classList.add("copied");b.textContent="已复制";toast("提示词已复制");setTimeout(()=>{b.classList.remove("copied");b.textContent="复制"},1400)}));
document.querySelector(".prompt-tabs").addEventListener("click",e=>{
  const tab=e.target.closest("[data-prompt-tab]");
  if(!tab||tab.disabled)return;
  activatePromptTab(tab.dataset.promptTab);
});
$("saveBtn").addEventListener("click",()=>{$("presetName").value=state.characterName;renderPresets();$("presetDialog").showModal()});
$("presetBtn").addEventListener("click",()=>{$("presetName").value=state.characterName;renderPresets();$("presetDialog").showModal()});
$("closePreset").addEventListener("click",()=>$("presetDialog").close());
$("savePresetBtn").addEventListener("click",saveNamedPreset);$("presetName").addEventListener("keydown",e=>{if(e.key==="Enter")saveNamedPreset()});
$("presetList").addEventListener("click",e=>{
  const load=e.target.closest("[data-load-preset]"),remove=e.target.closest("[data-delete-preset]");
  if(load){
    const item=getPresets().find(preset=>preset.id===load.dataset.loadPreset);
    if(item){
      loadPresetOnce(item);
      $("presetDialog").close();
    }
    return;
  }
  if(remove){
    setPresets(getPresets().filter(preset=>preset.id!==remove.dataset.deletePreset));
    renderPresets();
    toast("已删除人物预设");
  }
});
$("exportBtn").addEventListener("click",exportData);$("importBtn").addEventListener("click",()=>$("importFile").click());$("importFile").addEventListener("change",e=>importData(e.target.files?.[0]));
$("copyExportBtn").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("exportText").value);toast("JSON 文本已复制")}catch{toast("复制失败，请手动选择文本")}});
$("historyBtn").addEventListener("click",()=>{renderHistory();$("historyDialog").showModal()});$("closeHistory").addEventListener("click",()=>$("historyDialog").close());$("clearHistory").addEventListener("click",()=>{localStorage.removeItem("malePromptHistoryV2");renderHistory();updateHistory()});$("themeBtn").addEventListener("click",()=>document.body.classList.toggle("dark"));

/* Motion: scroll reveals, module stagger replay, result-panel spotlight */
(function initStudioMotion(){
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce){
    document.querySelectorAll("[data-reveal]").forEach(el=>el.classList.add("is-revealed"));
    return;
  }

  const revealObserver=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entry.target.classList.add("is-revealed");
      revealObserver.unobserve(entry.target);
    });
  },{threshold:0.12,rootMargin:"0px 0px -6% 0px"});

  document.querySelectorAll("[data-reveal]").forEach(el=>revealObserver.observe(el));

  // Replay staggered control entrance when switching modules.
  const replayModuleMotion=()=>{
    const block=$(`module-${state.activeModule}`);
    if(!block)return;
    block.querySelectorAll(".control").forEach((control,index)=>{
      control.style.animation="none";
      void control.offsetWidth;
      control.style.animation="";
      control.style.animationDelay=`${Math.min(index,12)*0.03}s`;
    });
  };
  document.getElementById("sectionNav")?.addEventListener("click",e=>{
    if(e.target.closest("[data-focus-module], [data-group-link]")){
      requestAnimationFrame(replayModuleMotion);
    }
  });

  const shell=document.querySelector(".result-shell");
  if(shell){
    shell.addEventListener("pointermove",e=>{
      const rect=shell.getBoundingClientRect();
      const x=((e.clientX-rect.left)/rect.width)*100;
      const y=((e.clientY-rect.top)/rect.height)*100;
      shell.style.setProperty("--spot-x",`${x}%`);
      shell.style.setProperty("--spot-y",`${y}%`);
    });
  }

  // Subtle parallax on ambient orbs.
  const orbs=document.querySelectorAll(".orb");
  if(orbs.length){
    window.addEventListener("pointermove",e=>{
      const px=(e.clientX/window.innerWidth-0.5)*12;
      const py=(e.clientY/window.innerHeight-0.5)*10;
      orbs.forEach((orb,i)=>{
        const depth=(i+1)*0.35;
        orb.style.translate=`${px*depth}px ${py*depth}px`;
      });
    },{passive:true});
  }
})();
