(function () {
  "use strict";

  var DILEMMAS = {
    burnout: {
      maxim: "人皆知有用之用，而莫知無用之用也。",
      pinyin: "Rén jiē zhī yǒuyòng zhī yòng, ér mò zhī wúyòng zhī yòng yě. — Ch. 4 Renjianshi & Ch. 26 Waiwu",
      translation: "“Everyone knows the usefulness of being useful, yet no one knows the usefulness of being useless.”",
      diagnosis: "Straight timber is felled first; cinnamon bark is stripped because it is tasty. When 100% of your calendar is optimized for immediate extractive utility, you excavate away the surrounding ground (容足之外) that keeps your four inches of active work steady.",
      appliedUrl: "/applied-practice/usefulness-of-uselessness-burnout-career-optionality/",
      appliedLabel: "Read Burnout & Uselessness Protocol →",
      textUrl: "/inner-chapters/renjianshi-in-the-human-world-chapter-4/",
      textLabel: "Read Ch. 4 Textual Commentary →"
    },
    choking: {
      maxim: "以瓦注者巧，以鉤注者憚，以黃金注者惽……凡外重者內拙。",
      pinyin: "Yǐ wǎ zhù zhě qiǎo, yǐ gōu zhù zhě dàn, yǐ huángjīn zhù zhě hūn... Fán wài zhòng zhě nèi zhuō. — Ch. 19 Dasheng",
      translation: "“Shoot for clay tiles and you are skillful; shoot for brass buckles and you tremble; shoot for gold and you go blind with vertigo. Whoever overweights the outside grows clumsy inside.”",
      diagnosis: "Your underlying technical competence has not changed (其巧一也). High external stakes flood working memory and trigger anxious self-monitoring that interrupts smooth implicit execution. Strip reward/reputation simulation like Woodcarver Qing before picking up the chisel.",
      appliedUrl: "/applied-practice/archery-paradox-choking-under-pressure-stakes-anxiety/",
      appliedLabel: "Read Archery Paradox Reset →",
      textUrl: "/outer-miscellaneous/zhile-and-dasheng-perfect-happiness-mastering-life-chapter-18-19/",
      textLabel: "Read Ch. 19 Dasheng Commentary →"
    },
    conflict: {
      maxim: "有虛船來觸舟，雖有惼心之人不怒……人能虛己以遊世，其孰能害之！",
      pinyin: "Yǒu xūchuán lái chù zhōu, suī yǒu biǎnxīn zhī rén bù nù... Rén néng xū jǐ yǐ yóu shì, qí shú néng hài zhī! — Ch. 20 Shanmu",
      translation: "“If an empty skiff drifts into your boat, even a quick-tempered person feels zero anger... If you empty yourself while moving through the world, who can harm you?”",
      diagnosis: "Physical inconvenience does not create rage—projecting a malicious ego disrespecting YOUR ego creates rage. Push the drifting hull firmly clear with zero shouting, zero wounded pride, and zero four-hour cortisol hangover.",
      appliedUrl: "/applied-practice/empty-boat-protocol-cognitive-reframing-anger-conflict/",
      appliedLabel: "Read 3-Step Empty Boat Protocol →",
      textUrl: "/outer-miscellaneous/shanmu-empty-boat-between-worth-and-worthlessness-chapter-20/",
      textLabel: "Read Ch. 20 Shanmu Commentary →"
    },
    overthinking: {
      maxim: "彼是莫得其偶，謂之道樞。樞始得其環中，以應無窮。",
      pinyin: "Bǐ shì mò dé qí ǒu, wèi zhī Dàoshū. Shū shǐ dé qí huán zhōng, yǐ yìng wúqióng. — Ch. 2 Qiwulun & Ch. 4 Xinzhai",
      translation: "“Where ‘That’ and ‘This’ cease standing as fixed adversaries—that is the Pivot of the Dao. Resting in the hollow center of the ring, it responds endlessly.”",
      diagnosis: "Overthinking locks onto pre-packaged schemas (成心) and checks reality against pre-carved bamboo tallies (心止於符). Step back into the unweighted pivot and listen with open receptivity (虛而待物) before categorizing.",
      appliedUrl: "/applied-practice/xinzhai-and-zuowang-attention-hygiene-overthinking/",
      appliedLabel: "Read Xinzhai Attention Hygiene →",
      textUrl: "/inner-chapters/qiwulun-equalizing-assessments-of-things-chapter-2/",
      textLabel: "Read Ch. 2 Qiwulun Commentary →"
    },
    plateau: {
      maxim: "彼節者有間，而刀刃者無厚；以無厚入有間，恢恢乎其於遊刃必有餘地矣！",
      pinyin: "Bǐ jié zhě yǒu jiàn, ér dāorèn zhě wú hòu; yǐ wú hòu rù yǒu jiàn... — Ch. 3 Yangshengzhu",
      translation: "“Those joints have spaces, while the blade's edge has zero thickness; insert zero thickness into existing space, and there is vast room to spare!”",
      diagnosis: "Amateurs break blades monthly hacking straight against bone. Map the natural subsystem grain (依乎天理), glide where space already exists, slow right down at genuinely tangled knots (動刀甚微), and sheathe the blade cleanly when finished.",
      appliedUrl: "/applied-practice/cook-ding-wuwei-vs-modern-flow-state-skill-mastery/",
      appliedLabel: "Read Cook Ding vs. Flow Guide →",
      textUrl: "/inner-chapters/yangshengzhu-nourishing-the-lord-of-life-chapter-3/",
      textLabel: "Read Ch. 3 Yangshengzhu Commentary →"
    },
    grief: {
      maxim: "是其始死也，我獨何能無概然……適來，夫子時也；適去，夫子順也。",
      pinyin: "Shì qí shǐ sǐ yě, wǒ dú hé néng wú gàirán... Shì lái, fūzǐ shí yě; shì qù, fūzǐ shùn yě. — Ch. 18 Zhile & Ch. 6 Dazongshi",
      translation: "“When she first died, how could I alone have been without deep grief? ... Arriving was timely season; departing was natural sequence.”",
      diagnosis: "Zhuangzi never suppresses honest initial heartbreak. Instead, after honoring real sorrow, he zooms out to seasonal cosmic transformation (物化)—refusing to add upside-down self-torture (縣) onto natural transition.",
      appliedUrl: "/applied-practice/grief-change-uncertainty-zhuangzi-wuhua-acceptance/",
      appliedLabel: "Read Grief & Wuhua Guide →",
      textUrl: "/inner-chapters/dazongshi-and-yingdiwang-great-teacher-chapter-6-7/",
      textLabel: "Read Ch. 6 Dazongshi Commentary →"
    }
  };

  var CHAPTERS = [
    { n: 1, zh: "逍遙遊", py: "Xiāoyáoyóu", en: "Free and Easy Wandering", div: "Inner", stratum: "Zhuang Zhou Core", tracks: ["starter", "autonomy"], concepts: "Kun & Peng bird, Youdai vs Wudai (無待), Xu You refuses throne, Huizi's giant gourds & useless tree", summary: "Shatters narrow scale bias and contrasts wind-dependent achievement with unconditioned freedom and creative reframing.", url: "/inner-chapters/xiaoyaoyou-free-and-easy-wandering-chapter-1/" },
    { n: 2, zh: "齊物論", py: "Qíwùlùn", en: "Equalizing Assessments of Things", div: "Inner", stratum: "Zhuang Zhou Core", tracks: ["starter", "logic"], concepts: "Losing 'me' (吾喪我), Piping of Heaven (天籟), Chengxin, Dao Pivot (道樞), Three in the Morning, Butterfly Dream (物化)", summary: "Zhuang Zhou's epistemological masterpiece dismantling binary dogmatism, linguistic relativism, and fixed ego-identity.", url: "/inner-chapters/qiwulun-equalizing-assessments-of-things-chapter-2/" },
    { n: 3, zh: "養生主", py: "Yǎngshēngzhǔ", en: "Nourishing the Lord of Vitality", div: "Inner", stratum: "Zhuang Zhou Core", tracks: ["starter", "mastery", "mortality"], concepts: "Bounded life vs boundless knowledge, Yuandu central seam, Cook Ding carving ox (庖丁解牛), passing flame (薪盡火傳)", summary: "Shows how zero-thickness responsiveness glides through complex knots for 19 years without dulling one's vital blade.", url: "/inner-chapters/yangshengzhu-nourishing-the-lord-of-life-chapter-3/" },
    { n: 4, zh: "人間世", py: "Rénjiānshì", en: "In the Human World", div: "Inner", stratum: "Zhuang Zhou Core", tracks: ["starter", "autonomy", "mastery"], concepts: "Advising volatile rulers, Fasting of the Heart-Mind (心齋 Xinzhai), praying mantis before chariot, Carpenter Shi's sacred oak", summary: "Survival manual for inescapable political and workplace danger through empty-qi listening and strategic uselessness.", url: "/inner-chapters/renjianshi-in-the-human-world-chapter-4/" },
    { n: 5, zh: "德充符", py: "Déchōngfú", en: "Markers of Full Potency", div: "Inner", stratum: "Zhuang Zhou Core", tracks: ["mortality"], concepts: "Wang Tai, Shen Tujia, Shushan No-Toes, Ai Taituo, still water mirror (鑑於止水), making spring with things, Wuqing debate", summary: "Reveals why inner wholeness commands effortless trust beyond physical stigma, and defines equanimity without emotional numbness.", url: "/inner-chapters/dechongfu-markers-of-full-virtue-chapter-5/" },
    { n: 6, zh: "大宗師", py: "Dàzōngshī", en: "The Great Ancestral Teacher", div: "Inner", stratum: "Zhuang Zhou Core", tracks: ["starter", "mortality"], concepts: "Zhenren breathing from heels, fishes forgetting in rivers & lakes (相忘於江湖), Master Yu & Lai facing death, Zuowang (坐忘)", summary: "Confronts illness, aging, and mortality with cosmic humor and culminates in Yan Hui's 'sitting and forgetting'.", url: "/inner-chapters/dazongshi-and-yingdiwang-great-teacher-chapter-6-7/" },
    { n: 7, zh: "應帝王", py: "Yìngdìwáng", en: "Responding to Emperors and Kings", div: "Inner", stratum: "Zhuang Zhou Core", tracks: ["autonomy"], concepts: "Huzi vs shaman Ji Xian, using the mind like a mirror (用心若鏡), boring seven holes in Hundun (渾沌開竅)", summary: "Concludes the Inner Chapters with mirror-mind non-rumination and the fatal tragedy of over-engineering living wholeness.", url: "/inner-chapters/dazongshi-and-yingdiwang-great-teacher-chapter-6-7/" },

    { n: 8, zh: "駢拇", py: "Piánmǔ", en: "Webbed Toes", div: "Outer", stratum: "Primitivist", tracks: ["autonomy"], concepts: "Webbed toes & extra fingers, duck's short legs vs crane's long legs, Bo Yi & Robber Zhi equal martyrdom (殘生傷性)", summary: "Attacks top-down moral and institutional standardization for mutilating diverse natural temperaments.", url: "/outer-miscellaneous/primitivist-chapters-webbed-toes-horses-hooves-rifling-trunks/" },
    { n: 9, zh: "馬蹄", py: "Mǎtí", en: "Horses' Hooves", div: "Outer", stratum: "Primitivist", tracks: ["autonomy"], concepts: "Wild horses vs Bo Le's branding, bits, and stables (馬之死者過半), potters & carpenters forcing nature", summary: "Blistering critique of aggressive 'talent management' showing how over-regimentation breaks vitality and breeds deceit.", url: "/outer-miscellaneous/primitivist-chapters-webbed-toes-horses-hooves-rifling-trunks/" },
    { n: 10, zh: "胠篋", py: "Qūqiè", en: "Rifling Trunks", div: "Outer", stratum: "Primitivist", tracks: ["autonomy"], concepts: "Padlocked trunk carried off whole by giant thief, Tian Chengzi stealing Qi + its laws, 'Steal a buckle vs steal a state'", summary: "Ancient formulation of regulatory capture and Goodhart's Law: elite predators hijack standardized control metrics.", url: "/outer-miscellaneous/primitivist-chapters-webbed-toes-horses-hooves-rifling-trunks/" },
    { n: 11, zh: "在宥", py: "Zàiyòu", en: "Letting Be and Leaving Room", div: "Outer", stratum: "Primitivist", tracks: ["autonomy"], concepts: "Letting abide (在宥) vs coercive governing (治), Yellow Emperor & Guangchengzi, Cloud General & Hongmeng", summary: "Contrasts spacious non-interference against anxious reward-and-punishment micromanagement.", url: "/outer-miscellaneous/primitivist-chapters-webbed-toes-horses-hooves-rifling-trunks/" },
    { n: 12, zh: "天地", py: "Tiāndì", en: "Heaven and Earth", div: "Outer", stratum: "Syncretist", tracks: ["mastery"], concepts: "Yellow Emperor loses Dark Pearl (found by Shapeless Xiangwang), old gardener rejects mechanical well-sweep (機心 machine-heart)", summary: "Explores Huang-Lao governance and warns how calculating 'machine-mindedness' (機心) erodes inner simplicity.", url: "/outer-miscellaneous/thirty-three-chapters-structure-guo-xiang-authorship/" },
    { n: 13, zh: "天道", py: "Tiāndào", en: "The Way of Heaven", div: "Outer", stratum: "Syncretist", tracks: ["mastery", "logic"], concepts: "Still water clarity, ruler Wuwei above / ministers Youwei below, Wheelwright Bian's 'dregs of the ancients' (輪扁斷輪)", summary: "Pairs Huang-Lao organizational stillness with Wheelwright Bian's immortal demonstration of tacit craft beyond book-words.", url: "/parables-commentary/zhiyan-yuyan-zhongyan-zhuangzi-three-modes-of-language/" },
    { n: 14, zh: "天運", py: "Tiānyùn", en: "The Turning of Heaven", div: "Outer", stratum: "Syncretist", tracks: ["logic"], concepts: "Cosmic orbital motion, Yellow Emperor's Xianshi music, Confucius & Lao Dan on outmoded rituals as straw dogs & inns", summary: "Argues that past institutions are overnight inns rather than permanent homes; trying to resurrect old eras fails like dressing a monkey in Duke Zhou's robes.", url: "/outer-miscellaneous/thirty-three-chapters-structure-guo-xiang-authorship/" },
    { n: 15, zh: "刻意", py: "Kèyì", en: "Ingrained Ideas / Sharpened Will", div: "Outer", stratum: "Syncretist", tracks: ["mastery"], concepts: "Critique of five one-sided character types (hermits, pedants, court rhetoricians, breath-cultivators), spirit calm like water (純素之道)", summary: "Short, lucid essay contrasting strained self-cultivation postures against unforced inner purity and stillness.", url: "/applied-practice/xinzhai-and-zuowang-attention-hygiene-overthinking/" },
    { n: 16, zh: "繕性", py: "Shànxìng", en: "Mending Inborn Nature", div: "Outer", stratum: "Syncretist", tracks: ["autonomy"], concepts: "Vulgar book-learning vs quiet self-nourishment, historical decline of simplicity, 'knowing and calm mutually nourishing' (知與恬交相養)", summary: "Diagnoses how external knowledge-chasing drowns quiet discernment unless intelligence and tranquility nourish each other.", url: "/outer-miscellaneous/thirty-three-chapters-structure-guo-xiang-authorship/" },
    { n: 17, zh: "秋水", py: "Qiūshuǐ", en: "Autumn Floods", div: "Outer", stratum: "Later Zhuangist", tracks: ["starter", "logic", "autonomy"], concepts: "River Earl & Northern Sea Ruo, 6 laws of relativity, Frog in the Well, mud-tail tortoise, owl & rotten rat, Joy of Fishes (濠梁之辯)", summary: "Grand Outer-Chapter synthesis of scale relativity, anti-careerism, and Zhuangzi's playful triumph over Huizi above the Hao River.", url: "/outer-miscellaneous/qiushui-autumn-floods-perspectivism-hao-river-chapter-17/" },
    { n: 18, zh: "至樂", py: "Zhìlè", en: "Utmost Joy / Perfect Happiness", div: "Outer", stratum: "Later Zhuangist", tracks: ["mortality"], concepts: "Anxiety of conventional wealth, Zhuangzi drumming on a basin after his wife's death (鼓盆而歌), roadside skull, Marquis of Lu's seabird", summary: "Examines authentic grief, cosmic seasonality, and the folly of forcing your own lifestyle onto creatures with different needs.", url: "/outer-miscellaneous/zhile-and-dasheng-perfect-happiness-mastering-life-chapter-18-19/" },
    { n: 19, zh: "達生", py: "Dáshēng", en: "Fathoming / Mastering Life", div: "Outer", stratum: "Later Zhuangist", tracks: ["starter", "mastery"], concepts: "Cicada-catcher, ferryman, Archery Paradox (外重者內拙), Lüliang waterfall swimmer, Woodcarver Qing's bell-stand (梓慶削鐻), fighting rooster", summary: "The supreme anthology of embodied skill mastery, motor automaticity, and eliminating high-stakes choking.", url: "/outer-miscellaneous/zhile-and-dasheng-perfect-happiness-mastering-life-chapter-18-19/" },
    { n: 20, zh: "山木", py: "Shānmù", en: "The Mountain Tree", div: "Outer", stratum: "Later Zhuangist", tracks: ["autonomy", "mastery"], concepts: "Useless forest tree vs cooked useless goose (材與不材之間), Empty Boat parable (虛舟), cicada-mantis-magpie tunnel vision", summary: "Upgrades static 'uselessness' into agile context-riding and reveals the Empty Boat cognitive reset for anger.", url: "/outer-miscellaneous/shanmu-empty-boat-between-worth-and-worthlessness-chapter-20/" },
    { n: 21, zh: "田子方", py: "Tián Zǐfāng", en: "Tian Zifang", div: "Outer", stratum: "Later Zhuangist", tracks: ["mastery"], concepts: "Confucius & Wenbo Xuezi (seeing Dao without words), Lao Dan's stillness, the barefoot True Painter (解衣般礴贏), Bohun Wuren cliff archery", summary: "Celebrates unpretentious authenticity and composure on the edge of a thousand-foot cliff.", url: "/applied-practice/archery-paradox-choking-under-pressure-stakes-anxiety/" },
    { n: 22, zh: "知北遊", py: "Zhīběiyóu", en: "Knowledge Wandered North", div: "Outer", stratum: "Later Zhuangist", tracks: ["logic", "mortality"], concepts: "Dao present even in ants, weeds, tiles & excrement (道在屎溺), 'one continuous qi runs through all under Heaven' (通天下一氣耳), sword-forger's focus", summary: "Luminous dialogues affirming immanence of the Dao in the humblest everyday realities and life/death as gathering/dispersing qi.", url: "/applied-practice/grief-change-uncertainty-zhuangzi-wuhua-acceptance/" },

    { n: 23, zh: "庚桑楚", py: "Gēngsāng Chǔ", en: "Gengsang Chu", div: "Misc", stratum: "Later Zhuangist", tracks: ["mastery"], concepts: "Nanrong Chu's mental clutter, infant spontaneity, 'Bodily wholeness & spirit calm' (宇泰定者，發乎天光)", summary: "Rich collection of inner-hygiene aphorisms showing how heavenly light shines naturally once anxious bustling settles.", url: "/applied-practice/xinzhai-and-zuowang-attention-hygiene-overthinking/" },
    { n: 24, zh: "徐無鬼", py: "Xú Wúguǐ", en: "Xu Wugui", div: "Misc", stratum: "Later Zhuangist", tracks: ["logic", "mortality"], concepts: "Xu Wugui healing Marquis Wu, Carpenter Shi & Plasterer of Ying chalk-on-nose eulogy at Huizi's grave (郢人運斤), Sunshu Ao", summary: "Contains Zhuangzi's unforgettable tribute at Huizi's tomb alongside sharp diagnoses of partisan intellectual pride.", url: "/parables-commentary/zhuangzi-and-huizi-friendship-logic-school-of-names/" },
    { n: 25, zh: "則陽", py: "Zéyáng", en: "Zeyang", div: "Misc", stratum: "Later Zhuangist", tracks: ["logic"], concepts: "Snail-horn kingdoms Chu & Man fighting bloody wars over microscopic territory (蝸角之爭), limits of both speech and silence", summary: "Zooms out until warring geopolitical empires look like two tiny kingdoms battling on the left and right horns of a snail.", url: "/outer-miscellaneous/qiushui-autumn-floods-perspectivism-hao-river-chapter-17/" },
    { n: 26, zh: "外物", py: "Wàiwù", en: "External Things", div: "Misc", stratum: "Later Zhuangist", tracks: ["autonomy", "logic"], concepts: "Zhuangzi borrowing grain (dry rut gudgeon fish), Huizi's four-inch footprint ground (容足之外), forgetting fish-trap & word-snare (得魚忘荃)", summary: "Home of two iconic teachings: why surrounding 'useless' ground holds up every step, and why words are fish-traps meant to be released.", url: "/applied-practice/usefulness-of-uselessness-burnout-career-optionality/" },
    { n: 27, zh: "寓言", py: "Yùyán", en: "Imputed Words", div: "Misc", stratum: "Later Zhuangist", tracks: ["logic"], concepts: "Three Modes of Discourse: Yuyan 9/10, Zhongyan 7/10, Zhiyan daily goblet flow (卮言日出), shadow & penumbra (罔兩問景)", summary: "Zhuangzi's explicit literary-philosophical key explaining how parables, elder voices, and tipping-cup speech avoid dogmatism.", url: "/parables-commentary/zhiyan-yuyan-zhongyan-zhuangzi-three-modes-of-language/" },
    { n: 28, zh: "讓王", py: "Ràngwáng", en: "Yielding Kingship", div: "Misc", stratum: "Yangist", tracks: ["autonomy"], concepts: "Refusing thrones to protect bodily life, Prince Sou hiding in a cave, Zengzi & Yuan Xian joyous in poverty, Confucius strumming lute in Chen-Cai", summary: "Dramatic stories asserting that intact personal life and integrity outweigh empires: empire is weighty only if it doesn't amputate your life.", url: "/outer-miscellaneous/thirty-three-chapters-structure-guo-xiang-authorship/" },
    { n: 29, zh: "盜跖", py: "Dàozhí", en: "Robber Zhi", div: "Misc", stratum: "Yangist", tracks: ["autonomy"], concepts: "Bandit Robber Zhi's ferocious satirical dismantling of Confucius's historical heroes, Wuzu & Zhiman on wealth vs greed", summary: "Scathing carnival satire exposing the hypocrisy of court moralists who excuse royal wars while lecturing commoners.", url: "/outer-miscellaneous/thirty-three-chapters-structure-guo-xiang-authorship/" },
    { n: 30, zh: "說劍", py: "Shuōjiàn", en: "Discoursing on Swords", div: "Misc", stratum: "Yangist", tracks: ["autonomy"], concepts: "Zhuangzi curing King Wen of Zhao's obsession with fatal dueling swordplay via the Three Swords rhetoric", summary: "Rhetorical set-piece persuading an obsessed ruler away from bloody arena combat (widely regarded as a late Warring States persuasion tale).", url: "/outer-miscellaneous/thirty-three-chapters-structure-guo-xiang-authorship/" },
    { n: 31, zh: "漁父", py: "Yúfù", en: "The Old Fisherman", div: "Misc", stratum: "Yangist", tracks: ["autonomy"], concepts: "White-bearded fisherman lecturing Confucius on 'Four Flaws' (meddling, busybodying) and 'Genuine Authenticity' (真者，精誠之至也)", summary: "Celebrates unfeigned emotional sincerity (真 zhen) over forced ritual performance that alienates natural human feeling.", url: "/outer-miscellaneous/thirty-three-chapters-structure-guo-xiang-authorship/" },
    { n: 32, zh: "列禦寇", py: "Liè Yùkòu", en: "Lie Yukou", div: "Misc", stratum: "Later Zhuangist", tracks: ["mortality", "autonomy"], concepts: "Cao Shang licking King of Qin's boils for carriages, sacrificial ox analogy, Zhuangzi's deathbed joke refusing grand funeral (kites above vs ants below!)", summary: "Closes Zhuang Zhou's personal biography with sharp anti-sycophancy wit and his famous humorous refusal of an extravagant coffin.", url: "/applied-practice/grief-change-uncertainty-zhuangzi-wuhua-acceptance/" },
    { n: 33, zh: "天下", py: "Tiānxià", en: "All Under Heaven", div: "Misc", stratum: "Syncretist", tracks: ["starter", "logic"], concepts: "Inward Sageliness & Outward Kingliness (內聖外王), fracturing of Dao-art, critiques of Mozi/Shen Dao/Lao Dan, portrait of Zhuang Zhou, Huizi's 10 Paradoxes", summary: "China's earliest comparative history of philosophy, synthesizing pre-Qin schools and preserving Huizi's famous logical paradoxes.", url: "/outer-miscellaneous/tianxia-under-heaven-warring-states-philosophy-chapter-33/" }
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
            "ch " + c.n + " chapter " + c.n + " " +
            c.zh + " " + c.py + " " +
            c.py.normalize("NFD").replace(/[\u0300-\u036f]/g, "") + " " +
            c.en + " " + c.concepts + " " + c.summary + " " + c.stratum
          ).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      countEl.innerHTML = "Showing <strong>" + matches.length + "</strong> of 33 chapters";

      if (!matches.length) {
        listEl.innerHTML = '<p style="padding:1rem 0;color:var(--muted);">No chapters match those combined filters. Click <strong>Reset filters</strong> to restore all 33 chapters.</p>';
        return;
      }

      var divLabelMap = { Inner: "Inner · 內篇", Outer: "Outer · 外篇", Misc: "Misc · 雜篇" };
      var html = '<div class="chapters-cards-grid">';
      for (var i = 0; i < matches.length; i++) {
        var ch = matches[i];
        html +=
          '<article class="ch-card">' +
            '<div>' +
              '<div class="ch-card-head">' +
                '<span class="ch-num">CH. ' + ch.n + '</span>' +
                '<div class="ch-badges">' +
                  '<span class="ch-div-pill">' + escapeHtml(divLabelMap[ch.div] || ch.div) + '</span>' +
                  '<span class="ch-strata-pill">' + escapeHtml(ch.stratum) + '</span>' +
                '</div>' +
              '</div>' +
              '<h3 class="ch-title-line"><span lang="zh-Hant">' + escapeHtml(ch.zh) + '</span> · <em>' + escapeHtml(ch.py) + '</em> — ' + escapeHtml(ch.en) + '</h3>' +
              '<p class="ch-summary">' + escapeHtml(ch.summary) + '</p>' +
              '<p class="ch-meta-line"><strong>Key Motifs:</strong> ' + escapeHtml(ch.concepts) + '</p>' +
            '</div>' +
            '<a class="ch-guide-link" href="' + escapeHtml(ch.url) + '">Read Bilingual Commentary &amp; Analysis →</a>' +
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
