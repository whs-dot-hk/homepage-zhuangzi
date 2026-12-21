(function () {
  "use strict";

  var DILEMMAS = {
    burnout: {
      maxim: "人皆知有用之用，而莫知無用之用也。",
      pinyin: "jan4 gaai1 zi1 jau5 jung6 zi1 jung6, ji4 mok6 zi1 mou4 jung6 zi1 jung6 jaa5. — 內篇第四《人間世》",
      translation: "「世人都識得『有用』嘅好處，偏偏唔識得『無用』先至係保命養神嘅大用。」",
      diagnosis: "山上面生得最筆直嘅樹木最先俾人斬去起屋，甜水井最先被人打乾。當你將每一分鐘都變成KPI可以榨取嘅工具，你就掘走咗腳板底四寸以外支撐你企穩嘅大地（《外物》容足之外）。留返唔標價嘅留白，先保得住長遠創造力同健康。",
      appliedUrl: "/neipian/04-renjianshi/",
      appliedLabel: "收聽《人間世》粵語朗讀 →",
      textUrl: "/topics/wuyong-burnout/",
      textLabel: "閱讀「無用之用」心法專題 →"
    },
    choking: {
      maxim: "以瓦注者巧，以鉤注者憚，以黃金注者惽……凡外重者內拙。",
      pinyin: "ji5 ngaa5 zyu3 ze2 haau2, ji5 ngau1 zyu3 ze2 daan6, ji5 wong4 gam1 zyu3 ze2 fan1... faan4 ngoi6 cung5 ze2 noi6 zyut6. — 外篇第十九《達生》",
      translation: "「賭瓦片嗰陣射得又準又瀟灑；賭銅帶扣就開始手震；一賭黃金就頭腦一片空白。凡係將外在得失睇得太重，內在發揮就一定笨拙。」",
      diagnosis: "你嘅實力根本冇變過（其巧一也），失常係因為大腦工作記憶俾名利得失塞爆，搞到意識強行干預原本純熟嘅肌肉記憶。學似《達生》梓慶削鐻咁，落場前先放低獎賞同毀譽，專注返眼前每一下動作。",
      appliedUrl: "/waipian/19-dasheng/",
      appliedLabel: "收聽《達生》粵語朗讀 →",
      textUrl: "/topics/archery-paradox-pressure/",
      textLabel: "閱讀「外重內拙」抗壓專題 →"
    },
    conflict: {
      maxim: "有虛船來觸舟，雖有惼心之人不怒……人能虛己以遊世，其孰能害之！",
      pinyin: "jau5 heoi1 syun4 loi4 zuk1 zau1, seoi1 jau5 bin2 sam1 zi1 jan4 bat1 nou6... jan4 nang4 heoi1 gei2 ji5 jau4 sai3, kei4 suk6 nang4 hoi6 zi1! — 外篇第二十《山木》",
      translation: "「如果有一隻空船隨水飄埋嚟撞到你隻船，就算脾氣幾躁嘅人都唔會發火……人若果能夠放空自我喺世間游走，仲有邊個傷到佢？」",
      diagnosis: "撞擊本身唔會製造憤怒，真正令你慶合合嘅係大腦假設『對方特登唔尊重我』。看穿日常職場同人際磨擦入面好多人都係被慣性推住走嘅空船，冷靜撐開船身、修正航向，唔好白白燒乾自己幾個鐘頭心力。",
      appliedUrl: "/waipian/20-shanmu/",
      appliedLabel: "收聽《山木》粵語朗讀 →",
      textUrl: "/topics/empty-boat-anger/",
      textLabel: "閱讀「虛舟效應」情緒專題 →"
    },
    overthinking: {
      maxim: "彼是莫得其偶，謂之道樞。樞始得其環中，以應無窮。",
      pinyin: "bei2 si6 mok6 dak1 kei4 ngau5, wai6 zi1 dou6 syu1. syu1 ci2 dak1 kei4 waan4 zung1, ji5 jing3 mou4 kung4. — 內篇第二《齊物論》",
      translation: "「當『彼』同『是』唔再死板對立，呢個位置就叫做『道樞』（道嘅門軸）。門軸企正圓環中心嘅空位，先能夠靈活轉動、應付無窮變化。」",
      diagnosis: "精神內耗往往源於預先定死咗『成心』（固有偏見），同埋『心止於符』（淨係識用腦入面套劇本去對號入座）。退返去門軸中心，用《人間世》嘅『心齋』先聽清楚實況再回應。",
      appliedUrl: "/neipian/02-qiwulun/",
      appliedLabel: "收聽《齊物論》粵語朗讀 →",
      textUrl: "/topics/xinzhai-zuowang/",
      textLabel: "閱讀「心齋與坐忘」專題 →"
    },
    plateau: {
      maxim: "彼節者有間，而刀刃者無厚；以無厚入有間，恢恢乎其於遊刃必有餘地矣！",
      pinyin: "bei2 zit3 ze2 jau5 gaan3, ji4 dou1 jan6 ze2 mou4 hau5; ji5 mou4 hau5 jap6 jau5 gaan3... — 內篇第三《養生主》",
      translation: "「牛骨關節之間本來有空隙，而刀鋒薄到冇厚度；用冇厚度嘅刀鋒切入有空隙嘅位，把刀游走自然綽綽有餘！」",
      diagnosis: "三流廚師一個月換一把刀，因為硬劈骨頭；真正高手順住事物天然結構（依乎天理）搵縫隙切入，遇到盤根錯節嘅難關反而識得放慢手勢（動刀甚微），做完即刻抹乾淨把刀收起（善刀而藏之）。",
      appliedUrl: "/neipian/03-yangshengzhu/",
      appliedLabel: "收聽《養生主》粵語朗讀 →",
      textUrl: "/topics/paoding-flow-wuwei/",
      textLabel: "閱讀「庖丁解牛與心流」專題 →"
    },
    grief: {
      maxim: "是其始死也，我獨何能無概然……適來，夫子時也；適去，夫子順也。",
      pinyin: "si6 kei4 ci2 sei2 jaa5, ngo5 duk6 ho4 nang4 mou4 goi3 jin4... sik1 loi4, fu1 zi2 si4 jaa5; sik1 heoi3, fu1 zi2 seon6 jaa5. — 外篇第十八《至樂》及內篇《養生主》",
      translation: "「佢啱啱過身嗰陣，我又點會唔心酸難過呢！……只係睇通生命降臨係應時而生，離去亦係順應自然變化。」",
      diagnosis: "莊子從來唔係冷血麻木——妻子初逝時佢坦承自己一樣傷心慨嘆；但傷痛過後，佢將視野拉闊到天地四時嘅流轉（物化），唔再用抗拒無常嘅執念將自己倒吊折磨（縣解）。",
      appliedUrl: "/waipian/18-zhile/",
      appliedLabel: "收聽《至樂》粵語朗讀 →",
      textUrl: "/topics/grief-wuhua/",
      textLabel: "閱讀「生死與物化」專題 →"
    }
  };

  var CHAPTERS = [
  {
    "n": 1,
    "zh": "逍遙遊",
    "jp": "siu1 jiu4 jau4",
    "subtitle": "衝破世俗尺度，從「有所待」走入精神自由",
    "div": "內篇",
    "stratum": "莊周本派",
    "tracks": [
      "starter",
      "autonomy"
    ],
    "concepts": "逍遙 · 有待與無待 · 小大之辯 · 至人無己 · 無用之用",
    "summary": "《逍遙遊》係《莊子・內篇》開宗明義第一篇，藉鯤鵬展翅、神人寓言同大瓠大樗之辯，層層剖析點解人會被小大、榮辱同功利困住。本篇以地道香港廣東話逐句譯解三十五節原文，並結合郭象、王夫之等歷代注疏，帶你體會點樣喺忙碌職場搵返「無待」同「無用之用」嘅精神自在。",
    "sents": 35,
    "url": "/neipian/01-xiaoyaoyou/"
  },
  {
    "n": 2,
    "zh": "齊物論",
    "jp": "cai4 mat6 leon6",
    "subtitle": "破除成心是非：由天籟到物化嘅平等大觀",
    "div": "內篇",
    "stratum": "莊周本派",
    "tracks": [
      "starter",
      "logic"
    ],
    "concepts": "吾喪我 · 天籟 · 成心 · 以明 · 道樞 · 兩行 · 天倪 · 物化",
    "summary": "《齊物論》係《莊子》哲學思想最深邃嘅核心篇章。莊子借南郭子綦「吾喪我」同「天籟」之喻開篇，剖析人點解會被成心同是非爭拗困住，進而提出「以明」、「道樞」與「兩行」嘅智慧，最後以莊周夢蝶收結，帶人超越主客對立，進入自在平等嘅「物化」境界。",
    "sents": 71,
    "url": "/neipian/02-qiwulun/"
  },
  {
    "n": 3,
    "zh": "養生主",
    "jp": "joeng5 sang1 zyu2",
    "subtitle": "順應天理安時處順，喺複雜世事入面遊刃有餘",
    "div": "內篇",
    "stratum": "莊周本派",
    "tracks": [
      "starter",
      "mastery",
      "mortality"
    ],
    "concepts": "緣督以為經 · 依乎天理 · 遊刃有餘 · 安時處順 · 薪盡火傳",
    "summary": "莊子《養生主》講嘅唔係飲食進補，而係點樣保養生命嘅精神主宰。透過庖丁解牛、澤雉處樊同老聃之死等寓言，教你擺脫有限追逐無限嘅焦慮，依循天理避開硬碰，做到安時處順、遊刃有餘。",
    "sents": 15,
    "url": "/neipian/03-yangshengzhu/"
  },
  {
    "n": 4,
    "zh": "人間世",
    "jp": "jan4 gaan1 sai3",
    "subtitle": "喺亂世夾縫安頓身心：心齋處世同無用之用",
    "div": "內篇",
    "stratum": "莊周本派",
    "tracks": [
      "starter",
      "autonomy",
      "mastery"
    ],
    "concepts": "心齋 · 虛室生白 · 乘物遊心 · 養中 · 無用之用",
    "summary": "《莊子・人間世》聚焦人點樣喺險惡政治同人際夾縫中安身立命。全篇透過顏回學「心齋」、葉公子高出使解壓、顏闔伴君心法，再到櫟社散木同支離疏寓言，剖析「虛靜待物」、「乘物遊心」同「無用之用」嘅處世智慧，教現代人擺脫職場內耗，守住自由本心。",
    "sents": 63,
    "url": "/neipian/04-renjianshi/"
  },
  {
    "n": 5,
    "zh": "德充符",
    "jp": "dak1 cung1 fu4",
    "subtitle": "忘形守宗：殘缺外觀下嘅圓滿生命力",
    "div": "內篇",
    "stratum": "莊周本派",
    "tracks": [
      "mortality"
    ],
    "concepts": "德充符 · 遊心乎德之和 · 才全 · 德不形 · 忘形 · 無情",
    "summary": "《莊子・德充符》透過王駘、申徒嘉、哀駘它等殘缺或貌醜之人，揭示外貌同權位唔係生命嘅根本。只要內心守住大道、唔俾外在得失同好惡牽動，就能夠做到「才全而德不形」，展現出令人自然親近嘅真正魅力與圓滿境界。",
    "sents": 41,
    "url": "/neipian/05-dechongfu/"
  },
  {
    "n": 6,
    "zh": "大宗師",
    "jp": "daai6 zung1 si1",
    "subtitle": "大道為宗師：看破死生與得失嘅終極安頓",
    "div": "內篇",
    "stratum": "莊周本派",
    "tracks": [
      "starter",
      "mortality"
    ],
    "concepts": "真人 · 真知 · 藏天下於天下 · 攖寧 · 安時處順 · 坐忘",
    "summary": "《大宗師》係《莊子・內篇》嘅哲學高峰，指出「大道」先係萬物終極依歸。本篇透過「真人」氣象、女偊問道、四子安時處順同顏回「坐忘」等寓言，剖析點樣打破生死利害執念，練就亂世「攖寧」定力，為現代人提供超越職場焦慮同人生無常嘅心靈安頓法門。",
    "sents": 69,
    "url": "/neipian/06-dazongshi/"
  },
  {
    "n": 7,
    "zh": "應帝王",
    "jp": "jing3 dai3 wong4",
    "subtitle": "無為而治嘅帝王心法：順應自然，用心若鏡",
    "div": "內篇",
    "stratum": "莊周本派",
    "tracks": [
      "autonomy"
    ],
    "concepts": "無為而治 · 順物自然 · 用心若鏡 · 虛而委蛇 · 渾沌之死",
    "summary": "《莊子・內篇》終篇《應帝王》透過蒲衣子、無名人、老聃、壺子與渾沌等經典寓言，顛覆「以人治人」嘅傳統政治思維，提出「順物自然」、「功蓋天下而似不自己」嘅無為治道，並以「至人之用心若鏡」同「渾沌之死」，為現代人帶來極深嘅處世與減壓啟示。",
    "sents": 25,
    "url": "/neipian/07-yingdiwang/"
  },
  {
    "n": 8,
    "zh": "駢拇",
    "jp": "pin4 mou5",
    "subtitle": "拆穿禮教同慾望迷思：活出自然自適嘅本性",
    "div": "外篇",
    "stratum": "原始派",
    "tracks": [
      "autonomy"
    ],
    "concepts": "性命之情 · 常然 · 駢枝 · 以身殉物 · 自聞自見 · 自適其適",
    "summary": "《駢拇》係《莊子・外篇》開篇之作，屬於「莊子後學」中貼近莊周本旨嘅原始派。作者用連趾、椏指做比喻，痛批儒家仁義同世俗慾望點樣夾硬改造人性，揭穿伯夷同盜跖同樣「以身殉物」嘅本質，引導現代人跳出比較同執念，學識「自適其適」。",
    "sents": 23,
    "url": "/waipian/08-pianmu/"
  },
  {
    "n": 9,
    "zh": "馬蹄",
    "jp": "maa5 tai4",
    "subtitle": "唔使伯樂操刀：還原野馬天性嘅素樸哲學",
    "div": "外篇",
    "stratum": "原始派",
    "tracks": [
      "autonomy"
    ],
    "concepts": "真性 · 天放 · 至德之世 · 素樸 · 無知無欲 · 聖人之過",
    "summary": "《莊子・外篇》《馬蹄》借伯樂馴馬、陶匠塑泥削木做比喻，痛批聖人用仁義禮樂去規範世人，反而摧殘本真。篇中描繪至德之世「含哺而熙」嘅素樸生活，指出機心爭利皆由人為制度逼出。放喺現代社會，《馬蹄》提醒我哋警惕過度規訓，尋回順應天性嘅自在節奏。",
    "sents": 13,
    "url": "/waipian/09-mati/"
  },
  {
    "n": 10,
    "zh": "胠篋",
    "jp": "keoi1 haap6",
    "subtitle": "拆穿制度面具：越講仁義，大盜越猖狂？",
    "div": "外篇",
    "stratum": "原始派",
    "tracks": [
      "autonomy"
    ],
    "concepts": "聖人不死，大盜不止 · 絕聖棄知 · 至德之世 · 大巧若拙 · 恬淡無為",
    "summary": "《胠篋》係《莊子・外篇》最辛辣嘅政治哲學名篇，從日常防盜講到田成子竊國同盜跖「盜亦有道」，一針見血指出世俗聖智、制度同仁義往往反過嚟幫大盜護航，主張徹底放低人為機巧，回歸人人自足、恬淡無為嘅自然秩序。",
    "sents": 29,
    "url": "/waipian/10-quqie/"
  },
  {
    "n": 11,
    "zh": "在宥",
    "jp": "zoi6 jau6",
    "subtitle": "放手畀萬物自化：無為治理同養心嘅極致境界",
    "div": "外篇",
    "stratum": "原始派",
    "tracks": [
      "autonomy"
    ],
    "concepts": "在宥天下 · 慎勿攖心 · 心養無為 · 物而不物 · 天道人道",
    "summary": "《莊子・外篇》《在宥》提出「在宥天下」唔同於強行「治天下」，關鍵喺順應萬物本性、寬容自適而唔攪擾人心。本篇透過老聃論人心難馭、廣成子教黃帝長生、雲將問道鴻蒙，闡明「心養」無為同「物而不物」嘅智慧，幫現代人喺高壓世界學識放手同安頓心神。",
    "sents": 51,
    "url": "/waipian/11-zaiyou/"
  },
  {
    "n": 12,
    "zh": "天地",
    "jp": "tin1 dei6",
    "subtitle": "順道無為定天下，洗淨機心返純真",
    "div": "外篇",
    "stratum": "黃老合流派",
    "tracks": [
      "mastery"
    ],
    "concepts": "無為天德 · 象罔得珠 · 忘己入天 · 洗除機心 · 三祝超脫 · 五患失性",
    "summary": "《莊子・外篇》《天地》屬黃老合流力作，由宇宙生成與「君無為、臣有為」嘅治世大綱講起，藉玄珠象罔、華封三祝、漢陰丈人等精彩寓言，剖析如何洗去機心成見、不為俗見同五官物欲所困，重尋天地大順與全德本真。",
    "sents": 73,
    "url": "/waipian/12-tiandi/"
  },
  {
    "n": 13,
    "zh": "天道",
    "jp": "tin1 dou6",
    "subtitle": "從虛靜天樂到輪扁斲輪：道法自然嘅治世真諦",
    "div": "外篇",
    "stratum": "黃老合流派",
    "tracks": [
      "mastery",
      "logic"
    ],
    "concepts": "虛靜無為 · 天樂 · 內聖外王 · 君逸臣勞 · 得意忘言 · 古人糟粕",
    "summary": "《莊子・外篇・天道》係道家黃老思想交融嘅經典篇章，開首闡述虛靜無為、君逸臣勞嘅「天樂」同「內聖外王」秩序，中段藉堯舜對話、老子點撥孔子同士成綺，破除人為執著，最後以「輪扁斲輪」寓言道破言語書本只係古人糟粕，教人喺繁囂職場同人生入面返璞歸真。",
    "sents": 51,
    "url": "/waipian/13-tiandao/"
  },
  {
    "n": 14,
    "zh": "天運",
    "jp": "tin1 wan6",
    "subtitle": "順應時變、與化為人嘅破執心法",
    "div": "外篇",
    "stratum": "黃老合流派",
    "tracks": [
      "logic"
    ],
    "concepts": "天運自然 · 至仁無親 · 天樂委蛇 · 已陳芻狗 · 應時而變 · 與化為人",
    "summary": "《莊子・外篇》《天運》藉巫咸祒、黃帝奏樂、師金喻芻狗及孔子見老聃等寓言，層層剖開禮法名教嘅執著，指出天地萬物各有時變與自然節奏，唯有放低先王陳迹、唔再東施效顰，先能達至與化為人、心神無礙嘅逍遙境界。",
    "sents": 58,
    "url": "/waipian/14-tianyun/"
  },
  {
    "n": 15,
    "zh": "刻意",
    "jp": "hak1 ji3",
    "subtitle": "唔使刻意逞強：從五類偏執走到純素養神之道",
    "div": "外篇",
    "stratum": "黃老合流派",
    "tracks": [
      "mastery"
    ],
    "concepts": "刻意 · 恬淡 · 天行 · 養神 · 純素 · 真人",
    "summary": "《刻意》係《莊子・外篇》探討處世同養神嘅經典篇章。作者批評五種各執一偏嘅「刻意」追求，提出「虛無恬淡」嘅天地常道，教人唔好內耗精神，似寶劍藏匣咁珍愛本心，做到清淨而流暢、動靜順應自然，最終修成「純素」無雜嘅真人境界。",
    "sents": 17,
    "url": "/waipian/15-keyi/"
  },
  {
    "n": 16,
    "zh": "繕性",
    "jp": "sin6 sing3",
    "subtitle": "以恬養知守本真，莫做本末倒置嘅俗人",
    "div": "外篇",
    "stratum": "黃老合流派",
    "tracks": [
      "autonomy"
    ],
    "concepts": "以恬養知 · 知恬相養 · 文滅質博溺心 · 世道交喪 · 樂全得志 · 倒置之民",
    "summary": "《繕性》屬莊子外篇黃老合流思想，批評世人用俗學裝飾天性，提出「以恬養知、以知養恬」嘅修養心法。全篇藉太古至唐虞嘅演變，批判「文滅質，博溺心」令世道兩失，並重新詮釋隱士與「樂全」得志之義，提醒現代人睇透功名利祿只係過眼寄託，唔好成為「倒置之民」。",
    "sents": 15,
    "url": "/waipian/16-shanxing/"
  },
  {
    "n": 17,
    "zh": "秋水",
    "jp": "cau1 seoi2",
    "subtitle": "跳出井底見大海，萬物齊一得大自在",
    "div": "外篇",
    "stratum": "莊學後學",
    "tracks": [
      "starter",
      "logic",
      "autonomy"
    ],
    "concepts": "以道觀之 · 大小相對 · 無以人滅天 · 曳尾塗中 · 濠梁魚樂",
    "summary": "《莊子・秋水》以河伯見大海同井蛙喻道開篇，透過七問七答剖析大小、貴賤、天人之辨，打破我執與相對偏見。全篇仲收錄神龜曳尾、鵷鶵腐鼠同濠梁魚樂三大經典寓言，帶大家從狹窄比較中釋懷，喺急功近利嘅現代職場同人生搵到真正嘅自由與安頓。",
    "sents": 64,
    "url": "/waipian/17-qiushui/"
  },
  {
    "n": 18,
    "zh": "至樂",
    "jp": "zi3 lok6",
    "subtitle": "無為先係真快樂：看透生死氣化與適性之道",
    "div": "外篇",
    "stratum": "莊學後學",
    "tracks": [
      "mortality"
    ],
    "concepts": "至樂無樂 · 無為活身 · 鼓盆而歌 · 觀化 · 以鳥養養鳥 · 萬物出於機",
    "summary": "《莊子・外篇》《至樂》由莊學後學撰寫，藉破除世俗對富貴感官嘅執迷，指出「無為」先係保身之樂。全篇透過莊子鼓盆而歌、骷髏對話、魯侯養鳥同萬物化機等寓言，帶出看破生死、尊重差異、各適其性嘅生命智慧，幫現代人喺高壓競爭中重拾內心平靜。",
    "sents": 32,
    "url": "/waipian/18-zhile/"
  },
  {
    "n": 19,
    "zh": "達生",
    "jp": "daat6 sang1",
    "subtitle": "養形不如養神：超越外重內拙嘅自在心法",
    "div": "外篇",
    "stratum": "莊學後學",
    "tracks": [
      "starter",
      "mastery"
    ],
    "concepts": "達生達命 · 形全精復 · 外重者內拙 · 以天合天 · 忘適之適",
    "summary": "《莊子・外篇》《達生》深入探討點樣超越對形體同外物嘅執著，透過守氣凝神、以天合天達至真正嘅生命自由。全篇結合駝背黏蟬、木雞、呂梁游水同梓慶削鐻等經典寓言，拆解「外重者內拙」嘅迷思，為現代人提供減壓抗焦慮、喺職場保持專注從容嘅處世智慧。",
    "sents": 58,
    "url": "/waipian/19-dasheng/"
  },
  {
    "n": 20,
    "zh": "山木",
    "jp": "saan1 muk6",
    "subtitle": "處材與不材之間：唔受外物牽累嘅自在心法",
    "div": "外篇",
    "stratum": "莊學後學",
    "tracks": [
      "autonomy",
      "mastery"
    ],
    "concepts": "材與不材之間 · 物物而不物於物 · 虛己遊世 · 君子之交淡若水 · 去自賢之行",
    "summary": "《莊子・外篇》第廿篇《山木》從山中大樹與家鵝寓言出發，探討人喺『有用』同『無用』之間點樣自處。全篇藉市南宜僚、北宮奢、孔子困陳蔡及雕陵異鵲等故事，揭示『物物而不物於物』、『虛己遊世』同『去自賢之行』嘅智慧，係現代人應對職場壓力與人際紛擾嘅處世寶典。",
    "sents": 48,
    "url": "/waipian/20-shanmu/"
  },
  {
    "n": 21,
    "zh": "田子方",
    "jp": "tin4 zi2 fong1",
    "subtitle": "心不隨物轉：從解衣槃礴到忘懷得失嘅真性情",
    "div": "外篇",
    "stratum": "莊學後學",
    "tracks": [
      "mastery"
    ],
    "concepts": "真性情 · 目擊道存 · 心死之哀 · 解衣槃礴 · 不射之射 · 忘懷得失",
    "summary": "《莊子・外篇・田子方》藉東郭順子、老聃、宋國畫師、孫叔敖同凡君等人物，揭示「心死」同形式主義嘅可悲，指出「目擊道存」、「解衣槃礴」同「不射之射」等本真境界，教人唔好俾禮法名利綁死，學識順應萬物變化而守住內心真宰，喺得失之間保持從容自在。",
    "sents": 51,
    "url": "/waipian/21-tianzifang/"
  },
  {
    "n": 22,
    "zh": "知北遊",
    "jp": "zi1 bak1 jau4",
    "subtitle": "屎溺都有道：放低思慮與執著嘅極致智慧",
    "div": "外篇",
    "stratum": "莊學後學",
    "tracks": [
      "logic",
      "mortality"
    ],
    "concepts": "知者不言 · 通天下一氣 · 每下愈況 · 外化內不化 · 物物者非物 · 物逆旅",
    "summary": "《莊子・外篇》《知北遊》係莊學後學集大成之作，藉「知」向無為謂、狂屈同黃帝問道，再到東郭子問道喺邊度、大馬捶鉤同孔子對話等寓言，層層剖開道超越言語、遍在萬物嘅本質。本導讀結合歷代注疏與逐句廣東話譯解，帶你喺忙碌焦慮中領悟無心應物嘅自在心法。",
    "sents": 65,
    "url": "/waipian/22-zhibeiyou/"
  },
  {
    "n": 23,
    "zh": "庚桑楚",
    "jp": "gang1 song1 co2",
    "subtitle": "全形抱生解心結，赤子靈臺見天門",
    "div": "雜篇",
    "stratum": "莊學後學",
    "tracks": [
      "mastery"
    ],
    "concepts": "衛生之經 · 全形抱生 · 靈臺 · 天門 · 移是 · 徹志解心 · 不得已",
    "summary": "《莊子・雜篇》《庚桑楚》借庚桑楚隱居畏壘山同南榮趎問道老子嘅故事，探討點樣從名利仁義嘅困局中解脫。本篇提出「衛生之經」、「靈臺」同「天門」等核心概念，教你點樣全形抱生、化除思慮心結，喺煩囂世界搵返赤子般嘅平靜與自在。",
    "sents": 56,
    "url": "/zapian/23-gengsangchu/"
  },
  {
    "n": 24,
    "zh": "徐無鬼",
    "jp": "ceoi4 mou4 gwai2",
    "subtitle": "從相馬到忘言之境：拆解世俗名利執念嘅覺醒之書",
    "div": "雜篇",
    "stratum": "莊學後學",
    "tracks": [
      "logic",
      "mortality"
    ],
    "concepts": "真人之言 · 害馬者 · 運斤成風 · 不言之辯 · 卷婁 · 恃源而往 · 大不惑",
    "summary": "《徐無鬼》係《莊子》雜篇極具洞察力嘅一篇，透過魏武侯相馬、黃帝問道牧馬童子、莊子悼惠施、管仲論賢同南伯子綦忘名等寓言，層層剖析人點樣俾權力名利所困，引領讀者放下有為執念，返歸自然清明嘅「大不惑」境界。",
    "sents": 85,
    "url": "/zapian/24-xuwugui/"
  },
  {
    "n": 25,
    "zh": "則陽",
    "jp": "zak1 joeng4",
    "subtitle": "看破蝸角之爭：莊學後學嘅大道與政治智慧",
    "div": "雜篇",
    "stratum": "莊學後學",
    "tracks": [
      "logic"
    ],
    "concepts": "蝸角之爭 · 陸沈 · 環中隨成 · 丘里之言 · 莫為與或使 · 非言非默",
    "summary": "《莊子・則陽》係莊學後學嘅重要代表作，全篇由隱士高風、蝸角蠻觸之爭講到宇宙生成同「莫為、或使」之辯。本文提供全篇六十句地道香港廣東話逐句白話譯解，並結合歷代注疏剖析莊子點樣破除名利同言說執著，助現代人喺紛擾世局中安頓身心。",
    "sents": 60,
    "url": "/zapian/25-zeyang/"
  },
  {
    "n": 26,
    "zh": "外物",
    "jp": "ngoi6 mat6",
    "subtitle": "外物難料莫強求，留白心神得天遊",
    "div": "雜篇",
    "stratum": "莊學後學",
    "tracks": [
      "autonomy",
      "logic"
    ],
    "concepts": "外物不可必 · 涸轍之鮒 · 無用之用 · 心有天遊 · 得意忘言",
    "summary": "《莊子・外物》雖然列喺雜篇，卻係剖析人生無常同心靈解脫嘅絕佳篇章。全篇由忠臣孝子都難避災禍講起，串聯「涸轍之鮒」、「無用之用」等經典寓言，揭示外在際遇根本無從強求，唯有令心靈保持空靈餘裕（「心有天遊」），最終達到「得意忘言」嘅自在境界。",
    "sents": 37,
    "url": "/zapian/26-waiwu/"
  },
  {
    "n": 27,
    "zh": "寓言",
    "jp": "jyu6 jin4",
    "subtitle": "巵言無心：借寓言消解成見，喺變化中活出從容",
    "div": "雜篇",
    "stratum": "莊學後學",
    "tracks": [
      "logic"
    ],
    "concepts": "寓言 · 重言 · 巵言 · 和以天倪 · 天均 · 無所縣 · 盛德若不足",
    "summary": "《莊子・雜篇》《寓言》係理解莊子寫作手法同語言哲學嘅重要鎖鑰。全篇提出「寓言、重言、巵言」三言，拆解語言點解會有局限，並藉孔子六十化、曾子仕途悲喜、罔兩問影及陽子居爭席等故事，啟發我哋放低偏執同虛名，修煉心無掛礙嘅處世境界。",
    "sents": 22,
    "url": "/zapian/27-yuyan/"
  },
  {
    "n": 28,
    "zh": "讓王",
    "jp": "joeng6 wong4",
    "subtitle": "貴生輕物：寧棄天下不傷一身嘅自由哲學",
    "div": "雜篇",
    "stratum": "楊朱重生派",
    "tracks": [
      "autonomy"
    ],
    "concepts": "尊生重己 · 緒餘土苴 · 不以所用養害所養 · 知輕重 · 審自得 · 窮通皆樂",
    "summary": "《莊子・讓王》係先秦楊朱重生派嘅經典篇章，透過許由、善卷、大王亶父、原憲與顏回等故事，深刻比較生命同權勢財利嘅輕重，教導現代人睇透「以隨侯之珠彈千仞之雀」嘅盲點，喺職場壓力下學識尊重生命、知足自得，守住唔被外物綁架嘅精神自由。",
    "sents": 65,
    "url": "/zapian/28-rangwang/"
  },
  {
    "n": 29,
    "zh": "盜跖",
    "jp": "dou6 zik1",
    "subtitle": "痛斥虛偽禮教與名利枷鎖，回歸自然生命本真",
    "div": "雜篇",
    "stratum": "楊朱重生派",
    "tracks": [
      "autonomy"
    ],
    "concepts": "全真保性 · 批判名教 · 反殉而天 · 平為福 · 知足不爭",
    "summary": "《莊子・盜跖》屬於先秦楊朱重生派嘅經典名篇，全篇透過孔子見盜跖、子張問滿苟得同無足問知和三段精彩對話，辛辣揭穿世俗名教與功名富貴嘅虛妄，提出「全真養壽命」、「反殉而天」及「平為福，有餘為害」嘅生命哲學，帶領現代人重新反思快樂與成功嘅真正定義。",
    "sents": 71,
    "url": "/zapian/29-daozhi/"
  },
  {
    "n": 30,
    "zh": "說劍",
    "jp": "syut3 gim3",
    "subtitle": "假劍服開門說理，三劍高低破執養生",
    "div": "雜篇",
    "stratum": "楊朱重生派",
    "tracks": [
      "autonomy"
    ],
    "concepts": "三劍之喻 · 貴生保身 · 順勢而化 · 戒除戾氣",
    "summary": "《莊子・說劍》講述莊子換上劍服見好鬥嘅趙文王，藉「天子、諸侯、庶人」三劍層層剖析格局高下，痛斥匹夫血氣之勇無異於鬥雞，令趙王自行悔悟。本文附全篇二十句地道香港廣東話白話譯解、歷代注家精闢評析，以及現代職場溝通與遠離無謂內耗嘅人生啟發。",
    "sents": 20,
    "url": "/zapian/30-shuojian/"
  },
  {
    "n": 31,
    "zh": "漁父",
    "jp": "jyu4 fu5",
    "subtitle": "法天貴真：卸下虛禮枷鎖嘅醒世對話",
    "div": "雜篇",
    "stratum": "楊朱重生派",
    "tracks": [
      "autonomy"
    ],
    "concepts": "法天貴真 · 精誠之至 · 畏影惡迹 · 八疵四患 · 重生全真",
    "summary": "《莊子・雜篇》《漁父》藉漁父點化孔子，剖開世俗禮法同人際虛偽嘅「八疵四患」，提出「畏影惡迹」寓言同「法天貴真」哲理。全篇充滿楊朱重生派對生命本真嘅關懷，教導世人點樣喺繁囂人事之中守住真誠、唔好勞形傷生。",
    "sents": 38,
    "url": "/zapian/31-yufu/"
  },
  {
    "n": 32,
    "zh": "列禦寇",
    "jp": "lit6 jyu6 kau3",
    "subtitle": "收斂鋒芒與生死齊觀：莊學後學嘅處世覺醒",
    "div": "雜篇",
    "stratum": "莊學後學",
    "tracks": [
      "mortality",
      "autonomy"
    ],
    "concepts": "形諜成光 · 遁天之刑 · 無何有之鄉 · 驪龍頷下 · 犧牛之喻 · 天地棺槨",
    "summary": "《列禦寇》係《莊子・雜篇》嘅壓卷之作，集結列子驚於受寵、曹商舐痔驕人、孔子九徵論人心，以至莊子拒聘與天地為棺等名篇。全篇由收斂鋒芒講到生死齊觀，透過犀利寓言揭示功名係禍患之源，教現代人擺脫世俗評價枷鎖，搵返內心真正嘅大寧與自在。",
    "sents": 38,
    "url": "/zapian/32-lieyukou/"
  },
  {
    "n": 33,
    "zh": "天下",
    "jp": "tin1 haa6",
    "subtitle": "道術分裂下嘅百家畫像：尋回內聖外王嘅大體",
    "div": "雜篇",
    "stratum": "黃老合流派",
    "tracks": [
      "starter",
      "logic"
    ],
    "concepts": "內聖外王 · 道術為天下裂 · 墨家苦行 · 棄知去己 · 博大真人 · 巵言寓言 · 歷物十事",
    "summary": "《天下》係《莊子》全書壓軸總序，亦係中國最早嘅先秦學術思想史。作者由「內聖外王」之道出發，感嘆「道術將為天下裂」，進而逐一點評墨家、宋鈃尹文、彭蒙慎到、關尹老聃、莊周以至惠施等名辯學派，剖析各家得失，最後以「形與影競走」嘆息逐物不返，引導讀者喺碎片時代重整生命全景。",
    "sents": 70,
    "url": "/zapian/33-tianxia/"
  }
];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initDilemmaMatcher() {
    var btnWrap = document.getElementById("dilemma-buttons");
    if (!btnWrap) return;
    var maximEl = document.getElementById("dilemma-maxim");
    var pyEl = document.getElementById("dilemma-pinyin");
    var transEl = document.getElementById("dilemma-translation");
    var diagEl = document.getElementById("dilemma-diagnosis");
    var linksEl = document.getElementById("dilemma-links");

    btnWrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".dilemma-btn");
      if (!btn) return;
      var key = btn.getAttribute("data-dilemma");
      var d = DILEMMAS[key];
      if (!d) return;

      var all = btnWrap.querySelectorAll(".dilemma-btn");
      for (var i = 0; i < all.length; i++) {
        var active = all[i] === btn;
        all[i].classList.toggle("is-selected", active);
        all[i].setAttribute("aria-selected", active ? "true" : "false");
      }

      maximEl.textContent = d.maxim;
      pyEl.textContent = d.pinyin;
      transEl.textContent = d.translation;
      diagEl.textContent = d.diagnosis;
      linksEl.innerHTML =
        '<a class="btn-primary" href="' + escapeHtml(d.appliedUrl) + '">' + escapeHtml(d.appliedLabel) + '</a>' +
        '<a class="track-chip" href="' + escapeHtml(d.textUrl) + '">' + escapeHtml(d.textLabel) + '</a>';
    });
  }

  function initChapterConcordance() {
    var listEl = document.getElementById("chapters-list");
    if (!listEl) return;

    var searchEl = document.getElementById("ch-search");
    var divEl = document.getElementById("ch-division");
    var stratumEl = document.getElementById("ch-stratum");
    var trackEl = document.getElementById("ch-track");
    var countEl = document.getElementById("ch-count-label");
    var resetBtn = document.getElementById("ch-reset-btn");

    function render() {
      var q = (searchEl.value || "").trim().toLowerCase();
      var div = divEl.value;
      var stratum = stratumEl.value;
      var track = trackEl.value;

      var matches = CHAPTERS.filter(function (c) {
        if (div !== "all" && c.div !== div) return false;
        if (stratum !== "all" && c.stratum !== stratum) return false;
        if (track !== "all" && c.tracks.indexOf(track) === -1) return false;
        if (q) {
          var hay = (
            "第" + c.n + "篇 " + c.n + " " +
            c.zh + " " + c.jp + " " + c.subtitle + " " +
            c.concepts + " " + c.summary + " " + c.stratum + " " + c.div
          ).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      countEl.innerHTML = "顯示緊 <strong>" + matches.length + "</strong> / 33 篇";

      if (!matches.length) {
        listEl.innerHTML = '<p style="padding:1rem 0;color:var(--muted);">搵唔到符合呢組篩選條件嘅篇章，請按「重設篩選條件」顯示全部三十三篇。</p>';
        return;
      }

      var html = '<div class="chapters-cards-grid">';
      for (var i = 0; i < matches.length; i++) {
        var ch = matches[i];
        html +=
          '<article class="ch-card">' +
            '<div>' +
              '<div class="ch-card-head">' +
                '<span class="ch-num">第 ' + ch.n + ' 篇 · 🔊 ' + ch.sents + ' 句粵語</span>' +
                '<div class="ch-badges">' +
                  '<span class="ch-div-pill">' + escapeHtml(ch.div) + '</span>' +
                  '<span class="ch-strata-pill">' + escapeHtml(ch.stratum) + '</span>' +
                '</div>' +
              '</div>' +
              '<h3 class="ch-title-line">《' + escapeHtml(ch.zh) + '》<span style="font-size:0.84rem;color:var(--muted);font-family:var(--font-mono);margin-left:0.4rem;">' + escapeHtml(ch.jp) + '</span></h3>' +
              '<p style="margin:0 0 0.45rem;font-weight:700;font-size:0.93rem;color:var(--pine-deep);">' + escapeHtml(ch.subtitle) + '</p>' +
              '<p class="ch-summary">' + escapeHtml(ch.summary) + '</p>' +
              '<p class="ch-meta-line"><strong>核心概念：</strong>' + escapeHtml(ch.concepts) + '</p>' +
            '</div>' +
            '<a class="ch-guide-link" href="' + escapeHtml(ch.url) + '">進入全文粵語逐句朗讀及譯解 →</a>' +
          '</article>';
      }
      html += "</div>";
      listEl.innerHTML = html;
    }

    searchEl.addEventListener("input", render);
    divEl.addEventListener("change", render);
    stratumEl.addEventListener("change", render);
    trackEl.addEventListener("change", render);
    resetBtn.addEventListener("click", function () {
      searchEl.value = "";
      divEl.value = "all";
      stratumEl.value = "all";
      trackEl.value = "all";
      render();
    });

    render();
  }

  initDilemmaMatcher();
  initChapterConcordance();
})();
