/* ========== 数据定义 ========== */

/* 美食 Featured（6项重点展示） */
const featuredFoodItems = [
  {
    id: 'food-1',
    name: '南昌瓦罐煨汤',
    subtitle: '千年瓦罐，一汤知赣',
    image: '../images/美食非遗/南昌瓦罐汤.png',
    description: '以"煨"字为核心，将食材与清水装入小瓦罐，封口后置于一米多高的大瓦缸内，以硬质木炭恒温煨制7小时以上。不施明火、不伤食材，汤色如茶、鲜香醇厚。2020年入选江西省省级非物质文化遗产名录。',
    location: '📍 南昌',
    category: '美食非遗',
    audio: ''
  },
  {
    id: 'food-2',
    name: '莲花血鸭',
    subtitle: '赣西辣味，一菜双绝',
    image: '../images/美食非遗/莲花血鸭.png',
    description: '源自吉安市莲花县，将鸭肉剁成碎块，与新鲜鸭血、红亮干椒、大量姜蒜一同爆炒，出锅时油润红亮，香气霸道。传说南宋文天祥抗元路过莲花，伙夫误将血酒倒入炒鸭，意外成就此菜。已列入江西省省级非物质文化遗产。',
    location: '📍 吉安·莲花',
    category: '美食非遗',
    audio: ''
  },
  {
    id: 'food-3',
    name: '修水哨子',
    subtitle: '山区的团圆味，一口思乡情',
    image: '../images/美食非遗/修水哨子.png',
    description: '九江市修水县最具代表性的传统小吃，外皮以蒸熟的毛芋头与红薯粉揉制而成，软糯Q弹、带有芋香；内馅多为鲜肉、冬笋、香菇等山野时鲜，咸香鲜美。已列入江西省省级非物质文化遗产。',
    location: '📍 九江·修水',
    category: '美食非遗',
    audio: ''
  },
  {
    id: 'food-4',
    name: '兴国鱼丝',
    subtitle: '一缕鱼香，寄托相思',
    image: '../images/美食非遗/兴国鱼丝.png',
    description: '谐音"与你相思"。以鲜活草鱼肉为原料，去骨取肉剁成细腻鱼茸，与红薯粉揉和、擀成薄饼、上锅蒸熟，最后切成细丝晾干。可炸可煮可凉拌，入口鲜香、劲道弹牙。已列入江西省省级非物质文化遗产。',
    location: '📍 赣州·兴国',
    category: '美食非遗',
    audio: ''
  },
  {
    id: 'food-5',
    name: '吉安薄酥饼',
    subtitle: '六百年香酥，一口江南月',
    image: '../images/美食非遗/吉安薄酥饼.png',
    description: '江西糕点中的"老资格"，相传已有六七百年历史。饼芯以芝麻粉为主，用纯猪油揉面，成品层层起酥，入口即化，甜中带咸。元末时曾作为中秋祭品。已列入江西省省级非物质文化遗产。',
    location: '📍 吉安',
    category: '美食非遗',
    audio: ''
  },
  {
    id: 'food-6',
    name: '九江桂花茶饼',
    subtitle: '四香合一，茶点之王',
    image: '../images/美食非遗/九江桂花茶饼.png',
    description: '"江西四大糕点"之一，小巧圆润，色泽金黄，皮薄如纸。茶油的清洌、丹桂的馥郁、芝麻的醇厚、苏打的奇香，四种香气同时在口中绽放。苏东坡曾赋诗赞美。已列入江西省省级非物质文化遗产。',
    location: '📍 九江',
    category: '美食非遗',
    audio: ''
  }
];

/* 美食 Compact（5项简要展示） */
const compactFoodItems = [
  {
    id: 'cfood-1',
    name: '永新豆腐',
    image: '../images/美食非遗/永新豆腐.png',
    shortDesc: '南宋文天祥命名，嫩滑久煮不碎',
    fullDesc: '永新豆腐将豆腐的柔韧与赣菜的咸鲜微辣结合，选用上好黄豆以传统石膏点制，嫩滑却久煮不碎。烹制时加入辣椒粉、生抽等慢火煨炖，汤汁浓郁。已列入江西省省级非物质文化遗产。'
  },
  {
    id: 'cfood-2',
    name: '赣南客家擂茶',
    image: '../images/美食非遗/赣南客家擂茶1.png',
    shortDesc: '中国茶文化的活化石',
    fullDesc: '将茶叶、花生、芝麻、薄荷、陈皮等十几种食材放入擂钵研磨成糊，冲入滚水。茶汤色如琥珀，香、甜、苦、辣四味交织。作为"中国传统制茶技艺"子项目，已列入联合国教科文组织人类非物质文化遗产代表作名录。'
  },
  {
    id: 'cfood-3',
    name: '丰城冻米糖',
    image: '../images/美食非遗/丰城冻米糖.png',
    shortDesc: '江南小切，乾隆点赞的酥甜',
    fullDesc: '以糯米为原料，经"冻米"工艺处理后与麦芽糖、芝麻等混合压制而成。成品洁白晶亮，酥脆松爽。相传明代邓子龙发明为行军干粮，乾隆御赐"江南小切"之名。已列入江西省省级非物质文化遗产。'
  },
  {
    id: 'cfood-4',
    name: '奉新黄连麻糍',
    image: '../images/美食非遗/赣南客家擂茶2.png',
    shortDesc: '黄年糕里的《天工开物》',
    fullDesc: '色泽金黄明亮，源自"黄连柴"烧灰取水浸泡糯米，再经蒸熟、捶打成型。工艺被宋应星记载于《天工开物》。可蒸可煎可炸可煮，咸甜皆宜。已列入江西省省级非物质文化遗产。'
  },
  {
    id: 'cfood-5',
    name: '赣南黄元米果',
    image: '../images/美食非遗/赣南黄元米果.png',
    shortDesc: '千槌万打，打出一年黄金色',
    fullDesc: '起源于唐代，明代被列为皇家贡品。以黄元柴碱水浸泡大禾米，蒸熟后七八个壮汉用木棍捶打而成。软糯韧香，用腊肉蒜苗同炒最为经典。2010年赣县建起黄元米果传承基地。'
  }
];

/* 技艺 Featured（6项重点展示） */
const featuredCraftItems = [
  {
    id: 'craft-1',
    name: '景德镇手工制瓷技艺',
    subtitle: '一抔土，一窑火，一座城的千年坚守',
    image: '../images/技艺非遗/Pictures/景德镇陶瓷.png',
    description: '将高岭土经过72道工序、1300℃的淬炼，幻化成"白如玉、明如镜、薄如纸、声如磬"的绝世瓷器。揉泥、拉坯、利坯、画坯、施釉——匠人的指尖在旋转的泥胎上游走。已列入联合国教科文组织人类非物质文化遗产代表作名录。',
    location: '📍 景德镇',
    category: '技艺非遗',
    audio: ''
  },
  {
    id: 'craft-2',
    name: '铅山连四纸制作技艺',
    subtitle: '纸寿千年，文脉不绝',
    image: '../images/技艺非遗/Pictures/铅山连四纸制作.png',
    description: '被誉为"中国传统手工纸的活化石"。始于唐、盛于宋，以嫩毛竹为原料，经72道纯手工工序制成。洁白莹润、防虫耐热、久不变色。明代《十七史》、清代《古今图书集成》皆以此纸印制。',
    location: '📍 上饶·铅山',
    category: '技艺非遗',
    audio: ''
  },
  {
    id: 'craft-3',
    name: '贵溪錾铜雕刻',
    subtitle: '锤起锤落，铜板上的锦绣山河',
    image: '../images/技艺非遗/Pictures/贵溪錾铜雕刻.png',
    description: '始源于夏商时期。百余种錾子轮番上阵——勾、落、串、点、台，铜板渐渐浮现出雍容轮廓。匠人如同在金属上"绣花"，千锤百炼之后，冰冷的铜板有了温度。被誉为"江南第一錾"。',
    location: '📍 鹰潭·贵溪',
    category: '技艺非遗',
    audio: ''
  },
  {
    id: 'craft-4',
    name: '洞村竹编',
    subtitle: '四百年老手艺，在短视频时代拔节生长',
    image: '../images/技艺非遗/Pictures/洞村竹编.png',
    description: '在分宜县洞村乡，篾匠指尖翻飞将毛竹"化整为零"：破竹、刮青、分篾、拉丝——直至竹丝细如发丝。第五代传人李年根将这门老手艺搬上短视频平台，900多万网友被"竹编老李"的匠心打动。',
    location: '📍 新余·分宜',
    category: '技艺非遗',
    audio: ''
  },
  {
    id: 'craft-5',
    name: '吉州窑陶瓷烧制技艺',
    subtitle: '木叶天目，一片叶子的涅槃',
    image: '../images/技艺非遗/Pictures/吉州窑陶瓷烧制技艺.png',
    description: '最具代表性的"木叶天目"：将真实的桑叶置于盏中施釉入窑，1300℃高温下叶片燃尽，叶脉的痕迹却永远烙印在黑釉之上。注水入盏，那片叶子仿佛在水中重新舒展。这是中国陶瓷史上"禅意与民艺"的完美结合。',
    location: '📍 吉安',
    category: '技艺非遗',
    audio: ''
  },
  {
    id: 'craft-6',
    name: '余江木雕',
    subtitle: '木屑纷飞处，万象生',
    image: '../images/技艺非遗/Pictures/余江木雕.png',
    description: '余江"木雕之乡"盛名远扬，源于唐宋，兴盛于明清。以浮雕为主，融合镂空雕、透空双面雕等技法。匠人以刀为笔，将整块木头"减"出万千气象。余江雕刻文化示范园已成为国家3A级旅游景区。',
    location: '📍 鹰潭·余江',
    category: '技艺非遗',
    audio: ''
  }
];

/* 技艺 Compact（5项简要展示） */
const compactCraftItems = [
  {
    id: 'ccraft-1',
    name: '鄱阳脱胎漆器髹饰技艺',
    image: '../images/技艺非遗/Pictures/鄱阳脱胎漆器髹饰技艺.png',
    shortDesc: '轻如羽，亮如镜的"东方魔法"',
    fullDesc: '以夏布、丝绸为"骨"，天然大漆为"肉"，层层裱布髹漆后把内胎掏空。成品"轻若浮云、亮若镜面"，与景德镇瓷器、北京景泰蓝并称"中国传统工艺三绝"。已列入国家级非物质文化遗产。'
  },
  {
    id: 'ccraft-2',
    name: '莲花打锡',
    image: '../images/技艺非遗/Pictures/莲花打锡.png',
    shortDesc: '千锤百炼，奏响600年的金属乐章',
    fullDesc: '一门至少传承600年的古老技艺。一件锡器要经过熔锡、出料、画墨、开剪、归圆、焊缝、锉刮、抛光等十余道工序、上千次锤打方能成型。国家级非物质文化遗产。'
  },
  {
    id: 'ccraft-3',
    name: '万载花炮制作技艺',
    image: '../images/技艺非遗/Pictures/万载花炮制作技艺.png',
    shortDesc: '用硝药在夜空写诗',
    fullDesc: '"花炮之乡"万载，花炮始于宋、盛于清，已有1000多年历史。从原料加工到成品70多道工序环环相扣。每逢节庆，万载花炮在北京奥运会、上海世博会的夜空绽放。'
  },
  {
    id: 'ccraft-4',
    name: '临川篾编',
    image: '../images/技艺非遗/Pictures/临川篾编.png',
    shortDesc: '竹子里的《清明上河图》',
    fullDesc: '匠人徐建元用2年半时间、150多根竹子，编出20多米长的《清明上河图》，800多个人物栩栩如生。绝招叫"取雨点"——经篾间距精准到0.5到1毫米，明暗层次全靠这个窍门。已被国家版本馆收藏。'
  },
  {
    id: 'ccraft-5',
    name: '上饶打铁花',
    image: '../images/技艺非遗/Pictures/上饶打铁花.png',
    shortDesc: '一勺铁水，一棒星辰',
    fullDesc: '1600℃的铁水被奋力击向夜空，千万颗金红色火星如流星逆飞、如金菊怒放。600年来从古代铁匠铺的祭神仪式到今天上饶夜空下的文旅盛景，这门技艺从未断过。'
  }
];

/* 表演 Featured（6项重点展示） */
const featuredPerformItems = [
  {
    id: 'perf-1',
    name: '弋阳腔',
    subtitle: '一声入耳，六百年前的戏曲心跳',
    image: '../images/表演非遗/弋阳腔.png',
    description: '南戏流传到江西后与当地方言碰撞出的声腔奇迹。粗犷、高亢、直白，"一唱众和"没有丝竹管弦的缠绵，只有锣鼓敲击的铿锵。孕育了京腔、徽剧等数十个剧种，成为"高腔鼻祖"。2006年列入第一批国家级非遗名录。',
    location: '📍 上饶·弋阳',
    category: '表演非遗',
    audio: ''
  },
  {
    id: 'perf-2',
    name: '南丰跳傩',
    subtitle: '两千年未曾中断的"神的面孔"',
    image: '../images/表演非遗/南丰跳傩.png',
    description: '始于汉代，延续了两千多年从未断过。戴狰狞傩面具的"傩神"走村串户，驱疫逐鬼、护佑平安。傩面具红脸钟馗、黑脸开山、青面二郎神……每一副都住着一位神。今天南丰还有一百多个傩班在坚守。',
    location: '📍 抚州·南丰',
    category: '表演非遗',
    audio: ''
  },
  {
    id: 'perf-3',
    name: '兴国山歌',
    subtitle: '哎呀嘞！一声喊出客家人的魂',
    image: '../images/表演非遗/兴国山歌.png',
    description: '两千多年前秦末战火把中原百姓赶到赣南大山里，他们把苦难和思念编成歌。旋律高亢悠长，歌词即兴而编。苏区时期山歌成了革命的"传声筒"——"一首山歌三个师"。是客家人舌尖上的乡愁。',
    location: '📍 赣州·兴国',
    category: '表演非遗',
    audio: ''
  },
  {
    id: 'perf-4',
    name: '吉安采茶戏',
    subtitle: '田埂上长出来的戏班子',
    image: '../images/表演非遗/吉安采茶戏.png',
    description: '最早是农民在茶园里哼唱的小调，后演变成"三脚班"。唱腔里掺着吉安方言，绝活"矮子步"双膝下蹲、臀肩摆动，滑稽又生动。300多个剧目唱的都是家长里短、男女情事。是农民自己给自己演的生活。',
    location: '📍 吉安',
    category: '表演非遗',
    audio: ''
  },
  {
    id: 'perf-5',
    name: '宜黄戏',
    subtitle: '汤显祖亲选的首演剧种',
    image: '../images/表演非遗/宜黄戏.png',
    description: '1598年汤显祖辞官回抚州写就《牡丹亭》，选中宜黄戏班首演。唱腔以"二凡"为主，声调激越、起伏跌宕。鼎盛时宜黄有戏台遍布乡村，演员达3000余人。2006年列入第一批国家级非遗名录。',
    location: '📍 抚州·宜黄',
    category: '表演非遗',
    audio: ''
  },
  {
    id: 'perf-6',
    name: '婺源甲路抬阁',
    subtitle: '行走的戏文，悬空的神仙',
    image: '../images/表演非遗/婺源甲路抬阁.png',
    description: '七八个壮汉抬着楼阁，孩童身着戏服单脚站在细木柱上——悬在半空中的"神仙"。集杂技、戏剧、美术于一体，被抬着走街串巷。是婺源人春节最大的盛事。',
    location: '📍 上饶·婺源',
    category: '表演非遗',
    audio: ''
  }
];

/* 表演 Compact（5项简要展示） */
const compactPerformItems = [
  {
    id: 'cperf-1',
    name: '萍乡春锣',
    image: '../images/表演非遗/萍乡春锣.png',
    shortDesc: '一面锣，一张嘴，走遍萍乡',
    fullDesc: '身背小锣，边敲边唱，即兴编词张口就来。始于清代，最初是艺人走街串巷"报春"。后发展为节庆、婚嫁助兴节目。2008年列入第二批国家级非遗名录。'
  },
  {
    id: 'cperf-2',
    name: '江西莲花落',
    image: '../images/表演非遗/江西莲花落.png',
    shortDesc: '乞丐的竹板，唱成了国家级非遗',
    fullDesc: '最早是乞丐讨饭时唱的。明代中后期手持竹板走村串户，把所见所闻编成顺口溜。2021年列入国家级非遗名录。从乞讨到课堂，莲花落走过了最励志的非遗逆袭路。'
  },
  {
    id: 'cperf-3',
    name: '全丰花灯',
    image: '../images/表演非遗/全丰花灯.png',
    shortDesc: '花灯一亮，春天就来了',
    fullDesc: '修水县全丰镇延续上千年的习俗。彩纸糊的龙、凤、鹤造型花灯，烛火在夜色中被照得透亮。集灯彩、舞蹈、音乐、说唱于一体。2006年列入第一批国家级非遗名录。'
  },
  {
    id: 'cperf-4',
    name: '永新盾牌舞',
    image: '../images/表演非遗/永新盾牌舞.png',
    shortDesc: '战场的血性，乡土的守护',
    fullDesc: '舞者一手持盾一手持刀，模仿古代士兵攻防动作。相传源自明代抗倭名将戚继光的军队阵法。2006年列入第一批国家级非遗名录。是一支比任何舞蹈都硬核的"男儿舞"。'
  },
  {
    id: 'cperf-5',
    name: '赣南采茶戏',
    image: '../images/表演非遗/赣南采茶戏.png',
    shortDesc: '矮子步里走出的人间烟火',
    fullDesc: '四百年前九龙山茶农弯腰采茶时把劳作化作了舞步。"三绝"独步天下：矮子步如行云流水，单袖筒喜怒皆成文章，扇子花过头像葵花。2006年列入第一批国家级非遗名录。'
  }
];

/* ========== 渲染函数 ========== */

/** 渲染重点展示区（6项） */
function renderFeaturedItems(items, containerId, pageType) {
  const container = document.getElementById(containerId);
  if (!container || !items || items.length === 0) return;

  container.innerHTML = items.map(item => {
    const isPerform = pageType === 'perform';
    const audioHtml = isPerform && item.audio
      ? `<div class="audio-player"><audio src="${item.audio}" controls preload="none"></audio></div>`
      : '';

    return `
      <div class="col-12">
        <div class="heritage-card">
          <div class="row g-0">
            <div class="col-lg-5">
              <div class="card-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
              </div>
            </div>
            <div class="col-lg-7">
              <div class="card-text">
                <h3>${item.name}</h3>
                <div class="subtitle">${item.subtitle}</div>
                <p>${item.description}</p>
                <span class="location">${item.location}</span>
                ${audioHtml}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/** 渲染简要展示区（5项） */
function renderCompactItems(items, containerId) {
  const container = document.getElementById(containerId);
  if (!container || !items || items.length === 0) return;

  container.innerHTML = items.map((item, index) => `
    <div class="col-md-6 col-lg-4 reveal">
      <div class="compact-card">
        <div class="card-image">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="card-body">
          <h5>${item.name}</h5>
          <div class="short-desc">${item.shortDesc}</div>
          <div class="full-desc" id="desc-${item.id}">${item.fullDesc}</div>
          <button class="toggle-desc" onclick="toggleCompactDesc('${item.id}')" aria-expanded="false">
            展开更多 ▾
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

/** 切换简要展示卡片的展开/收起 */
function toggleCompactDesc(id) {
  const descEl = document.getElementById(`desc-${id}`);
  if (!descEl) return;
  const btn = descEl.nextElementSibling;
  const isShowing = descEl.classList.toggle('show');
  btn.textContent = isShowing ? '收起 ▴' : '展开更多 ▾';
  btn.setAttribute('aria-expanded', isShowing);
}

/** 轮播图自动播放 */
function initCarousel() {
  const element = document.getElementById('heroCarousel');
  if (!element) return;

  new bootstrap.Carousel(element, {
    interval: 5000,   // 5秒切换
    ride: 'carousel', // 页面加载后自动播放
    pause: 'hover',   // 鼠标悬停暂停
    wrap: true        // 循环播放
  });
}

/* ========== 交互函数 ========== */

/** 导航高亮 */
function initNavHighlight() {
  const path = window.location.pathname;
  const filename = path.split('/').pop() || 'index.html';
  const pageMap = {
    'index.html': 'home',
    'food.html': 'food',
    'craft.html': 'craft',
    'perform.html': 'perform'
  };
  const page = pageMap[filename] || 'home';

  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    if (link.dataset.page === page) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/** 毛玻璃效果 */
function initGlassEffect() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const toggle = () => {
    navbar.classList.toggle('navbar-scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
}

/** 滚动渐显 */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/** 返回顶部 */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/** 背景音乐控制 — 自动播放 + 循环，点击切换播放/停止 */
function initBgMusic() {
  const btn = document.getElementById('musicToggle');
  const audio = document.getElementById('bgMusic');
  if (!btn || !audio) return;

  audio.volume = 0.3;

  const startPlay = () => {
    audio.play().then(() => {
      btn.classList.add('playing');
      btn.classList.remove('waiting');
      btn.innerHTML = '<span>🔊</span>';
    }).catch(() => {});
  };

  // 尝试自动播放（大部分现代浏览器会拦截）
  startPlay();
  // 被拦截则等待用户首次点击页面任意位置
  document.addEventListener('click', startPlay, { once: true });
  document.addEventListener('touchstart', startPlay, { once: true });

  // 按钮切换播放/暂停
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (audio.paused) {
      startPlay();
    } else {
      audio.pause();
      btn.classList.remove('playing');
      btn.innerHTML = '<span>🎵</span>';
    }
  });
}

/** 视频播放时自动暂停背景音乐 */
function initVideoPauseBg() {
  const audio = document.getElementById('bgMusic');
  if (!audio) return;

  document.querySelectorAll('video').forEach(video => {
    video.addEventListener('play', () => {
      if (!audio.paused) {
        audio.pause();
        const btn = document.getElementById('musicToggle');
        if (btn) {
          btn.classList.remove('playing');
          btn.innerHTML = '<span>🎵</span>';
        }
      }
    });
  });
}

/* ========== DOMContentLoaded 入口 ========== */
document.addEventListener('DOMContentLoaded', function() {
  // 导航&全局交互
  initCarousel();
  initNavHighlight();
  initGlassEffect();
  initBackToTop();
  initBgMusic();
  initVideoPauseBg();

  // 判断当前页面，渲染对应数据
  const featuredContainer = document.getElementById('featuredContainer');
  const compactContainer = document.getElementById('compactContainer');
  const pageName = window.location.pathname.split('/').pop();

  const pageLookup = {
    'food.html': { featured: featuredFoodItems, compact: compactFoodItems, type: 'food' },
    'craft.html': { featured: featuredCraftItems, compact: compactCraftItems, type: 'craft' },
    'perform.html': { featured: featuredPerformItems, compact: compactPerformItems, type: 'perform' }
  };

  const pageData = pageLookup[pageName];
  if (pageData) {
    if (featuredContainer && pageData.featured) {
      renderFeaturedItems(pageData.featured, 'featuredContainer', pageData.type);
    }
    if (compactContainer && pageData.compact) {
      renderCompactItems(pageData.compact, 'compactContainer');
    }
  }

  // 首页精选推荐（M3.4）
  const recommendedContainer = document.getElementById('recommendedContainer');
  if (recommendedContainer) {
    renderRecommendedItems();
  }

  // 滚动渐显
  initScrollReveal();
});

/* ========== 首页精选推荐 ========== */
function renderRecommendedItems() {
  const container = document.getElementById('recommendedContainer');
  if (!container) return;

  const items = [
    {
      name: '赣南客家擂茶',
      badge: '联合国非遗',
      image: '../images/美食非遗/赣南客家擂茶3.png',
      description: '中国茶文化的活化石，茶叶、花生、芝麻等十几种食材在擂钵中研磨，冲入滚水即成。'
    },
    {
      name: '景德镇手工制瓷',
      badge: '联合国非遗',
      image: '../images/技艺非遗/Pictures/景德镇手工陶瓷.png',
      description: '千年瓷都，72道工序、1300℃淬炼，成就"白如玉、明如镜、薄如纸、声如磬"的绝世瓷器。'
    },
    {
      name: '弋阳腔',
      badge: '国家级非遗',
      image: '../images/表演非遗/首页弋阳腔.png',
      description: '高腔鼻祖，一唱众和，锣鼓铿锵。孕育了京腔、徽剧等数十个剧种，六百年声腔传奇。'
    }
  ];

  container.innerHTML = items.map(item => `
    <div class="col-lg-4 col-md-6 reveal">
      <div class="featured-card">
        <div class="card-img-wrapper">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="card-content">
          <span class="category-badge">${item.badge}</span>
          <h5>${item.name}</h5>
          <p>${item.description}</p>
        </div>
      </div>
    </div>
  `).join('');
}
