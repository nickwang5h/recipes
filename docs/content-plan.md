# 内容清单

slug 一旦发布就不改。✅ = 已发布。

## 原理

| slug | 标题 | category | 状态 |
|---|---|---|---|
| emulsification | 乳化 | colloids | ✅ |
| maillard-reaction | 美拉德反应 | reactions | ✅ |
| starch-gelatinization | 淀粉糊化 | starch-protein | ✅ |
| heat-transfer | 传热：传导、对流与辐射 | heat | ✅ |
| oil-temperature | 油温与油炸 | heat | ✅ |
| caramelization | 焦糖化 | reactions | ✅ |
| protein-coagulation | 蛋白质变性与凝固 | starch-protein | ✅ |
| collagen-gelatin | 胶原与明胶 | starch-protein | ✅ |
| gluten | 面筋 | starch-protein | ✅ |
| salt | 盐：调味、渗透与腌制 | seasoning | ✅ |
| acid | 酸：平衡、软化与稳定 | seasoning | ✅ |
| umami | 鲜味 | seasoning | ✅ |
| knife-work | 刀工与受热 | prep | ✅ |

## 菜谱

| slug | 标题 | 菜系 | 主要原理 | 状态 |
|---|---|---|---|---|
| mapo-tofu | 麻婆豆腐 | chinese | starch-gelatinization, maillard-reaction | ✅ |
| beurre-blanc | 黄油白酱 | french | emulsification | ✅ |
| cacio-e-pepe | 黑胡椒奶酪意面 | italian | emulsification, starch-gelatinization | ✅ |
| tomato-egg | 番茄炒蛋 | chinese | protein-coagulation, salt | ✅ |
| kung-pao-chicken | 宫保鸡丁 | chinese | starch-gelatinization, oil-temperature, knife-work | ✅ |
| hong-shao-rou | 红烧肉 | chinese | caramelization, collagen-gelatin | ✅ |
| steamed-fish | 清蒸鱼 | chinese | heat-transfer, protein-coagulation | ✅ |
| egg-fried-rice | 蛋炒饭 | chinese | starch-gelatinization, oil-temperature | ✅ |
| french-onion-soup | 法式洋葱汤 | french | maillard-reaction, caramelization | ✅ |
| boeuf-bourguignon | 勃艮第红酒炖牛肉 | french | collagen-gelatin, maillard-reaction | ✅ |
| french-omelette | 法式蛋卷 | french | protein-coagulation, heat-transfer | ✅ |
| hollandaise | 荷兰酱 | french | emulsification, protein-coagulation | ✅ |
| bechamel | 贝夏美酱 | french | starch-gelatinization | ✅ |
| carbonara | 罗马蛋黄培根意面 | italian | protein-coagulation, emulsification | ✅ |
| risotto-alla-milanese | 米兰烩饭 | italian | starch-gelatinization | ✅ |
| ragu-alla-bolognese | 博洛尼亚肉酱 | italian | maillard-reaction, collagen-gelatin | ✅ |
| aglio-olio | 蒜油辣椒意面 | italian | emulsification, starch-gelatinization | ✅ |
| fresh-egg-pasta | 手工鸡蛋面 | italian | gluten, protein-coagulation | ✅ |

## 第三批：HowToCook 改编

清单见 `docs/howtocook/selection.json`（251 道中式家常菜，已全部改编并审稿）。配料通过 `ref` 引用 `src/data/ingredients.yaml` 食材名录，为以后按现有食材匹配菜谱预留。新增原理：

| slug | 标题 | category | 状态 |
|---|---|---|---|
| blanching | 焯水与去腥 | prep | ✅ |
| fermentation | 发酵调味料 | reactions | ✅ |
| aromatics | 香料与香气提取 | seasoning | ✅ |

## 第四批：法餐、意大利菜补充与亚洲四国

清单见 `docs/round4/selection.json`（151 道：法餐 42、意大利菜 52、泰国菜 20、越南菜 11、日本料理 14、韩国菜 12）。其中 37 道改编自 [based.cooking](https://github.com/LukeSmithxyz/based.cooking)（The Unlicense），其余按 skill 列出的各菜系经典书写；Wikibooks（CC BY-SA）只用于核对事实，不改写文字。

新增菜系：泰国菜（thai）、越南菜（vietnamese）、日本料理（japanese）、韩国菜（korean）。导航改为单一“菜系”入口（`/cuisines/`）。

## 第五批：原理页补新菜系、中国地方菜

- 16 篇原理页的“在三个菜系里”改为“在各个菜系里”，泰、越、日、韩只在有招牌例子时补条目。
- 新增 `regions` 集合（`src/content/regions/zh/`）：鲁、川、粤、苏／淮扬、闽、浙、湘、徽八篇地方菜技法页，挂在 `/cuisines/chinese/<slug>/`。

## 第八轮：工作日能吃的菜

清单见 `docs/round8/selection.json`（60 道，偏向能带饭、一锅出和鸡翅，七个菜系都有）。菜谱新增 `tags`（`bento` 能带饭、`one-pot` 一锅出）和 `minor`（小菜降权）两个字段，旧菜谱按 `docs/round8/tag-existing.py` 补标。标准和审稿记录见 `docs/round8/README.md`。

## 草稿：overnight/new-pages（2026-11-22，待审）

补站里已经提到、却还没有页面的条目，并给两类没有原理页的做法（发面、打发）各写一篇原理。没有封面、步骤图和营养数据。

| slug | 标题 | 类型 | 菜系 / category | 缺口 |
|---|---|---|---|---|
| leavening | 膨松：酵母、小苏打与泡打粉 | 原理 | reactions | 17 道用酵母、泡打粉或小苏打的菜没有对应原理 |
| foams | 泡沫：打发蛋白、全蛋与奶油 | 原理 | colloids | 舒芙蕾、慕斯、沙巴雍等打发的菜没有对应原理 |
| veloute | 天鹅绒酱 | 菜谱 | french | 法餐页母酱表和淀粉糊化页提到，没有菜谱 |
| longjing-xia-ren | 龙井虾仁 | 菜谱 | chinese | 浙菜页第一节讲它，没有菜谱 |
| cha-shao-bao | 叉烧包 | 菜谱 | chinese | 示范 leavening：酵母加泡打粉 |
| seolleongtang | 雪浓汤 | 菜谱 | korean | 乳化页韩国条目提到，没有菜谱 |
| sushi-meshi | 寿司醋饭 | 菜谱 | japanese | 酸页日本条目提到，没有菜谱 |
| pan-di-spagna | 意式海绵蛋糕 | 菜谱 | italian | 示范 foams：全蛋打发 |

## 草稿：overnight/new-pages-2（2026-11-23，待审）

基于 overnight/new-pages。补站里点名提到却没有页面的菜和原理，并给两类没有原理页的做法（熬糖、鱼糜与肉馅）各写一篇原理。没有封面、步骤图和营养数据。

| slug | 标题 | 类型 | 菜系 / category | 缺口 |
|---|---|---|---|---|
| sugar-syrup | 熬糖：浓度、温度与结晶 | 原理 | reactions | 拔丝、冰糖葫芦、反沙芋头只挂了焦糖化，熬糖阶段和返砂没有原理 |
| meat-paste | 鱼糜与肉馅：盐、搅打与成胶 | 原理 | starch-protein | 鱼圆、丸子、狮子头的“上劲”和“打水”只在盐页提了一句 |
| qing-tang-yu-yuan | 清汤鱼圆 | 菜谱 | chinese | 浙菜页第二节讲它，没有菜谱 |
| oeufs-a-la-neige | 雪蛋 | 菜谱 | french | 泡沫页法餐条目提到，没有菜谱 |
| jokbal | 韩式酱猪蹄 | 菜谱 | korean | 胶原页韩国条目提到，没有菜谱 |
| croccante | 杏仁脆糖 | 菜谱 | italian | 焦糖化页意大利条目提到；示范 sugar-syrup |
| crema-pasticcera | 意式卡仕达酱 | 菜谱 | italian | 意式海绵蛋糕页提到的夹馅；淀粉让蛋奶酱经得起火 |
| chirashi-zushi | 散寿司 | 菜谱 | japanese | 酸页和寿司醋饭页提到，没有菜谱 |

## 第九批：法餐基础组件与经典菜（2026-12-07）

对照法式厨艺课程的常见菜单补缺口：先补站里缺的高汤和清汤（天鹅绒酱、半釉汁等页面原本依赖它们），再补经典菜。按 Escoffier《Le Guide culinaire》、Child《Mastering the Art of French Cooking》和核实过的网页写，用量和做法用自己的话重写。原理沿用胶原与明胶、蛋白质凝固、乳化等已有页面，没有新开原理页。没有封面、步骤图和营养数据。

| slug | 标题 | 类型 | 主要原理 | 状态 |
|---|---|---|---|---|
| fond-blanc-de-volaille | 白色鸡高汤 | 基础 | collagen-gelatin, protein-coagulation | ✅ |
| fond-brun | 褐色牛骨高汤 | 基础 | maillard-reaction, collagen-gelatin | ✅ |
| fumet-de-poisson | 鱼高汤 | 基础 | protein-coagulation, collagen-gelatin | ✅ |
| consomme | 法式清汤 | 基础 | protein-coagulation | ✅ |
| riz-pilaf | 法式黄油抓饭 | 菜谱 | starch-gelatinization | ✅ |
| beurre-maitre-dhotel | 香草黄油 | 基础 | emulsification | ✅ |
| pommes-frites | 法式薯条 | 菜谱 | oil-temperature, starch-gelatinization | ✅ |
| navarin-dagneau | 春蔬炖羊肉 | 菜谱 | collagen-gelatin, caramelization | ✅ |
| poulet-saute-chasseur | 猎人酱煎焖鸡 | 菜谱 | maillard-reaction, protein-coagulation | ✅ |
| carre-dagneau-persille | 香草面包糠烤羊排 | 菜谱 | maillard-reaction, protein-coagulation | ✅ |
| truite-aux-amandes | 杏仁黄油煎鳟鱼 | 菜谱 | maillard-reaction, protein-coagulation | ✅ |
| bouillabaisse | 马赛鱼汤 | 菜谱 | emulsification, protein-coagulation | ✅ |
| carbonade-flamande | 佛兰德啤酒炖牛肉 | 菜谱 | caramelization, collagen-gelatin | ✅ |
| pate-de-campagne | 乡村肉酱冻 | 菜谱 | meat-paste, heat-transfer | ✅ |
| coquilles-saint-jacques | 巴黎式焗扇贝 | 菜谱 | protein-coagulation, starch-gelatinization | ✅ |

## 第十批：法式厨艺课程对照补缺（2026-12-07）

对照法式厨艺课程里出现、站里还缺的菜，按难度分批补齐：先是蔬菜、汤和基础组件，再到鱼、蛋和土豆，然后是禽肉和炖菜、甜点，最后是面团和酥皮。按 Escoffier《Le Guide culinaire》（法文原版在 Wikisource，1907 年英译本在 Gutenberg）和核实过的网页写，用量和做法用自己的话重写。新开原理页“酶促褐变”“冷冻与冰晶”“起酥：层压面团”。修隆酱（Choron）不单开页，写进贝阿恩酱页末尾。没有封面、步骤图和营养数据。

| slug | 标题 | 类型 | 主要原理 | 状态 |
|---|---|---|---|---|
| enzymatic-browning | 酶促褐变 | 原理 | — | ✅ |
| tomates-concassees | 番茄碎与葡式番茄底 | 基础 | blanching, acid | ✅ |
| duxelles | 蘑菇末酱 | 基础 | knife-work, maillard-reaction | ✅ |
| sauce-tomate | 法式番茄母酱 | 基础 | starch-gelatinization, umami | ✅ |
| fonds-dartichaut | 削洋蓟心 | 基础 | enzymatic-browning, acid | ✅ |
| potage-cultivateur | 农家蔬菜汤 | 菜谱 | knife-work, aromatics | ✅ |
| legumes-a-la-grecque | 希腊式腌煮蔬菜 | 菜谱 | aromatics, acid | ✅ |
| laitues-braisees | 焖生菜 | 菜谱 | blanching, collagen-gelatin | ✅ |
| pommes-fondantes | 黄油高汤焖土豆 | 菜谱 | maillard-reaction, starch-gelatinization | ✅ |
| potage-conti | 扁豆泥浓汤 | 菜谱 | starch-gelatinization | ✅ |
| veloute-du-barry | 花椰菜奶油浓汤 | 菜谱 | starch-gelatinization, protein-coagulation | ✅ |
| veloute-de-volaille | 鸡肉蘑菇天鹅绒浓汤 | 菜谱 | starch-gelatinization, protein-coagulation | ✅ |
| billy-by | 藏红花奶油青口汤 | 菜谱 | protein-coagulation, aromatics | ✅ |
| oeufs-florentine | 佛罗伦萨式溏心蛋 | 菜谱 | protein-coagulation | ✅ |
| poisson-bercy | 贝西式白鱼柳 | 菜谱 | protein-coagulation, emulsification | ✅ |
| sole-dieppoise | 迪耶普式鳎鱼 | 菜谱 | protein-coagulation, starch-gelatinization | ✅ |
| merlan-colbert | 柯尔贝尔炸鱼 | 菜谱 | oil-temperature, protein-coagulation | ✅ |
| lotte-sauce-crustaces | 虾酱汁浸鮟鱇鱼 | 菜谱 | protein-coagulation, aromatics | ✅ |
| gnocchi-a-la-parisienne | 巴黎式焗泡芙团子 | 菜谱 | starch-gelatinization, leavening | ✅ |
| pommes-duchesse | 公爵夫人土豆泥 | 菜谱 | starch-gelatinization, protein-coagulation | ✅ |
| pommes-anna | 安娜土豆饼 | 菜谱 | starch-gelatinization, maillard-reaction | ✅ |
| pommes-dauphine | 太子妃土豆球 | 菜谱 | starch-gelatinization, leavening | ✅ |
| poulet-en-cocotte-grand-mere | 祖母式砂锅鸡 | 菜谱 | maillard-reaction, heat-transfer | ✅ |
| fricassee-de-poulet | 白汁炖鸡 | 菜谱 | protein-coagulation, starch-gelatinization | ✅ |
| poulet-poche-sauce-supreme | 白煮全鸡配至尊酱 | 菜谱 | protein-coagulation, collagen-gelatin | ✅ |
| daube-provencale | 普罗旺斯红酒炖牛肉 | 菜谱 | collagen-gelatin, acid | ✅ |
| agneau-champvallon | 尚瓦隆焗羊排土豆 | 菜谱 | collagen-gelatin, starch-gelatinization | ✅ |
| canard-aux-navets | 芜菁焖鸭 | 菜谱 | maillard-reaction, caramelization | ✅ |
| civet-de-lapin | 红酒炖兔 | 菜谱 | collagen-gelatin, starch-gelatinization | ✅ |
| lapin-au-cidre | 诺曼底苹果酒炖兔 | 菜谱 | maillard-reaction, emulsification | ✅ |
| porc-aux-pruneaux | 西梅酿猪里脊 | 菜谱 | maillard-reaction, protein-coagulation | ✅ |
| cailles-aux-raisins | 葡萄焖鹌鹑 | 菜谱 | maillard-reaction, heat-transfer | ✅ |
| escalope-aux-morilles | 羊肚菌奶油酱小牛肉片 | 菜谱 | protein-coagulation, umami | ✅ |
| chou-farci | 整颗酿卷心菜 | 菜谱 | meat-paste, blanching | ✅ |
| freezing | 冷冻与冰晶 | 原理 | — | ✅ |
| creme-glacee-vanille | 香草冰淇淋 | 菜谱 | freezing, protein-coagulation | ✅ |
| souffle-glace-a-lorange | 冷冻橙子舒芙蕾 | 菜谱 | foams, sugar-syrup, freezing | ✅ |
| bavarois-vanille | 香草巴伐利亚奶冻配覆盆子酱 | 菜谱 | collagen-gelatin, foams | ✅ |
| poires-au-vin-rouge | 红酒炖梨 | 菜谱 | sugar-syrup, heat-transfer | ✅ |
| tuiles-aux-amandes | 杏仁瓦片 | 菜谱 | sugar-syrup, maillard-reaction | ✅ |
| charlotte-aux-pommes | 苹果夏洛特 | 菜谱 | maillard-reaction, heat-transfer | ✅ |
| tarte-aux-pommes | 法式苹果挞 | 菜谱 | gluten, enzymatic-browning | ✅ |
| tarte-au-sucre | 北法糖挞 | 菜谱 | gluten, leavening, caramelization | ✅ |
| lamination | 起酥：层压面团 | 原理 | — | ✅ |
| allumettes-au-fromage | 奶酪酥条 | 菜谱 | lamination, gluten | ✅ |
| pissaladiere | 尼斯洋葱挞 | 菜谱 | caramelization, leavening | ✅ |
| flamiche-aux-poireaux | 北法韭葱派 | 菜谱 | protein-coagulation, lamination | ✅ |
| saucisson-en-brioche | 布里欧修裹香肠 | 菜谱 | gluten, leavening | ✅ |
| pate-pantin | 无模酥皮肉派 | 菜谱 | meat-paste, heat-transfer | ✅ |
| ballotine-de-volaille | 去骨酿馅鸡腿卷 | 菜谱 | meat-paste, protein-coagulation | ✅ |
