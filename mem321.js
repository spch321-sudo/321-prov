/* 321聖經講義 · 記在心裡（mem321.js，箴言）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["知識的開端是甚麼？",7,7], cloze: ["敬畏耶和華","知識的開端"],
       keys: [["敬","敬畏耶和華是知識的開端","1:1–7"],["聽","要聽父親的訓誨，不離棄母親的法則","1:8–19"],["避","惡人引誘，不可隨從，要禁止腳走他們的路","1:10–19"]],
       pic: "一扇大門上刻著「敬畏」二字，門外街上有人招手邀你同行，一位老父親輕輕按住你的肩，你轉身朝門裡走。" },
  2: { ask: ["智慧、知識和聰明由誰賜下？",6,6], cloze: ["如尋找銀子","隱藏的珍寶"],
       keys: [["求","側耳聽、專心求，像尋找銀子","2:1–4"],["得","耶和華賜智慧，知識聰明由他口而出","2:5–8"],["守","智慧護衛你、救你脫離惡道","2:9–22"]],
       pic: "一個人在山壁裡舉著燈挖掘，銀光一閃，旁邊一隻手從上面遞下一把更大的燈。" },
  3: { ask: ["在一切所行的事上要怎樣，他必指引你的路？",6,6], cloze: ["專心仰賴耶和華","認定他"],
       keys: [["倚","專心仰賴耶和華，不倚靠自己的聰明","3:5–6"],["認","在一切所行的事上都要認定他","3:6–10"],["敬","敬畏耶和華，也不輕看他的管教","3:7–12"]],
       pic: "一個人在岔路口，手裡的地圖被收起來，另一隻大手指向前方的路。" },
  4: { ask: ["要保守甚麼，勝過保守一切？",23,23], cloze: ["智慧為首","要得智慧"],
       keys: [["得","智慧為首，所以要得智慧","4:1–9"],["護","保守你心，勝過保守一切","4:20–23"],["行","眼向前看，腳不偏左右","4:24–27"]],
       pic: "一個人雙手捧著一盞燈護在胸前，腳下一條筆直發光的路向遠方展開。" },
  5: { ask: ["人所行的道在誰眼前？",21,21], cloze: ["人所行的道","耶和華眼前"],
       keys: [["避","遠離誘惑，不可就近她的房門","5:1–14"],["守","喝自己池中的水，專一忠誠","5:15–20"],["悅","喜悅你幼年所娶的妻，行事在主眼前","5:18–23"]],
       pic: "一口清澈的水井，旁邊只有一個水罐，井上的天空有一隻大眼睛溫柔地注視。" },
  6: { ask: ["耶和華所恨惡的有幾樣，共有幾樣？",16,16], cloze: ["所恨惡","共有七樣"],
       keys: [["勤","察看螞蟻的動作就可得智慧","6:6–11"],["恨","耶和華所恨惡的有六樣，共有七樣","6:12–19"],["慎","作保、懶惰與邪情都要謹慎","6:1–35"]],
       pic: "一隻小螞蟻扛著比自己大的麥粒前行，旁邊有一個人躺著打盹，頭上的天空列著七根手指。" },
  7: { ask: ["要怎樣保守父親的法則？",2,2], cloze: ["保守我的法則","眼中的瞳人"],
       keys: [["守","保守我的法則，好像保守眼中的瞳人","7:1–5"],["避","不要偏向她的道，不要入她的迷途","7:6–25"],["醒","少年人不知是自喪己命，要警醒聽從","7:21–27"]],
       pic: "一隻眼睛的瞳孔裡映出一本打開的書；窗外黃昏的巷口有人影招手，書頁上寫著「不要入她的迷途」。" },
  8: { ask: ["對愛智慧的人，智慧怎麼說？",17,17], cloze: ["敬畏耶和華","恨惡邪惡"],
       keys: [["呼","智慧在十字路口大聲呼叫世人","8:1–11"],["尋","愛我的，我也愛他，懇切尋求必尋得見","8:12–21"],["福","聽從智慧的有福，尋得她就尋得生命","8:22–36"]],
       pic: "十字路口上有一位光明的婦人高聲呼喊，路人有的低頭看手機，有的停下來抬頭聆聽。" },
  9: { ask: ["智慧的開端是甚麼？",10,10], cloze: ["智慧的開端","認識至聖者"],
       keys: [["築","智慧建造房屋，鑿成七根柱子","9:1–6"],["請","智慧與愚昧都在高處呼叫，邀人入席","9:3–18"],["擇","敬畏耶和華是智慧的開端，要自己選擇","9:7–12"]],
       pic: "高處有兩張擺好的筵席，一張燈火明亮、麵包溫熱，一張昏暗，你站在中間，手搭在明亮那張的椅背上。" },
  10: { ask: ["愛能怎樣？",12,12], cloze: ["生命的泉源","遮掩一切過錯"],
       keys: [["口","義人的口是生命的泉源","10:11、10:19–21"],["勤","手勤的要富足，收割時不可沉睡","10:4–5"],["愛","恨能挑啟爭端，愛能遮掩一切過錯","10:12"]],
       pic: "一個人口中流出一道清泉，滋潤乾渴的田地；旁邊一個人用毯子輕輕蓋住別人破洞的衣服。" },
  11: { ask: ["驕傲來，接著還來甚麼？",2,2], cloze: ["羞恥也來","謙遜人"],
       keys: [["公","公平的法碼為耶和華所喜悅","11:1–6"],["謙","驕傲來，羞恥也來；謙遜人卻有智慧","11:2"],["施","施散的卻更增添，滋潤人的必得滋潤","11:24–28"]],
       pic: "一座公平的天平，兩邊平衡；旁邊一個人驕傲地踩在高椅子上，另一個人蹲下，把麵包分給路人。" },
  12: { ask: ["一句良言，能使人怎樣？",25,25], cloze: ["公義的道","並無死亡"],
       keys: [["管","喜愛管教，就是喜愛知識","12:1、12:15"],["舌","說話浮躁如刀刺人，智慧人的舌為良藥","12:17–25"],["路","在公義的道上有生命","12:28"]],
       pic: "一條公義的路上開滿花；路旁一個人用一句話，把一個垂頭的人慢慢扶直。" },
  13: { ask: ["與智慧人同行的會怎樣？",20,20], cloze: ["謹守口","必致敗亡"],
       keys: [["聽","智慧子聽父親的教訓，領受責備得尊榮","13:1、13:18"],["守","謹守口的，得保生命","13:2–3"],["伴","與智慧人同行的，必得智慧","13:20"]],
       pic: "一個人用手指輕按嘴唇；他身旁走著一位白髮老人，兩人腳步一起向前。" },
  14: { ask: ["敬畏耶和華是甚麼？",27,27], cloze: ["生命的泉源","死亡的網羅"],
       keys: [["敬","敬畏耶和華是生命的泉源","14:26–27"],["慢","不輕易發怒的，大有聰明","14:29–30"],["憐","憐憫窮乏的，乃是尊敬主","14:21、14:31"]],
       pic: "一眼清泉流向大地；泉邊一個人把怒火握成的拳頭鬆開，伸手扶起一位跌倒的窮人。" },
  15: { ask: ["怎樣的回答能使怒消退？",1,1], cloze: ["回答柔和","使怒消退"],
       keys: [["柔","回答柔和，使怒消退","15:1–4"],["喜","心中喜樂，面帶笑容；敬畏主勝過多有財寶","15:13–17"],["謙","尊榮以前，必有謙卑","15:33"]],
       pic: "兩個人面對面，一人手中舉著石頭，另一人只遞出一杯溫水，石頭慢慢放了下來。" },
  16: { ask: ["人心籌算自己的道路，誰指引他的腳步？",9,9], cloze: ["籌算自己的道路","指引他的腳步"],
       keys: [["交","你所做的，要交託耶和華","16:1–3"],["導","人心籌算自己的道路，耶和華指引腳步","16:9"],["謙","驕傲在敗壞以先，心裏謙卑強如與驕傲人同分擄物","16:18–19"]],
       pic: "桌上攤開一張計畫圖，旁邊一隻大手輕輕在圖上畫出一條新的路線，寫計畫的人抬頭微笑。" },
  17: { ask: ["朋友與弟兄，各有甚麼特點？",17,17], cloze: ["時常親愛","為患難而生"],
       keys: [["友","朋友乃時常親愛","17:9、17:17"],["喜","喜樂的心乃是良藥","17:22"],["靜","寡少言語的，有知識","17:27–28"]],
       pic: "風雨中，一位朋友撐著傘走向另一個人，傘下兩個人的肩膀靠在一起。" },
  18: { ask: ["耶和華的名是甚麼？",10,10], cloze: ["堅固臺","奔入便得安穩"],
       keys: [["臺","耶和華的名是堅固臺，義人奔入便得安穩","18:10–11"],["舌","生死在舌頭的權下","18:13、18:20–21"],["友","有一朋友比弟兄更親密","18:19、18:24"]],
       pic: "狂風中一座高高的石臺，一個人奔跑著衝進臺門，門內燈光溫暖。" },
  19: { ask: ["憐憫貧窮的，就是借給誰？",17,17], cloze: ["借給耶和華","必償還"],
       keys: [["窮","行為純正的窮人勝過乖謬的富足人","19:1、19:4–7"],["借","憐憫貧窮的，就是借給耶和華","19:17"],["籌","惟有耶和華的籌算才能立定","19:20–21"]],
       pic: "一個人彎腰把一個麵包放在窮人手裡，天空有一隻手在帳本上寫下「已收到」。" },
  20: { ask: ["人的靈是甚麼？",27,27], cloze: ["耶和華的燈","鑒察人的心腹"],
       keys: [["靈","人的靈是耶和華的燈","20:27"],["潔","誰能說我潔淨了我的心","20:9"],["定","人的腳步為耶和華所定","20:22–24"]],
       pic: "一盞小燈在人的胸口亮著，光慢慢照到心的每一個角落；旁邊一雙大手托著那個人的腳步。" },
  21: { ask: ["馬是為打仗之日預備，得勝乃在乎誰？",31,31], cloze: ["得勝乃在乎耶和華","為打仗之日預備"],
       keys: [["流","王的心在耶和華手中，如水隨意流轉","21:1–2"],["仁","行仁義公平比獻祭更蒙悅納","21:3、21:13"],["勝","馬為打仗預備，得勝乃在乎耶和華","21:30–31"]],
       pic: "一匹披著盔甲的戰馬站在陣前，天空伸出一隻大手，穩穩托住戰場的旗幟。" },
  22: { ask: ["甚麼勝過大財？",1,1], cloze: ["美名","恩寵強如金銀"],
       keys: [["名","美名勝過大財，恩寵強如金銀","22:1–2"],["謙","敬畏耶和華，心存謙卑","22:3–5"],["施","眼目慈善，將食物分給窮人","22:9、22:22–23"]],
       pic: "一張名牌放在天平的一端，另一端是一堆金幣；名牌那端慢慢沉下去，旁邊一雙手把麵包遞給窮人。" },
  23: { ask: ["經文吩咐要買甚麼，不可賣？",23,23], cloze: ["買真理","不可賣"],
       keys: [["買","你當買真理，不可賣","23:23"],["守","不要勞碌求富，錢財必長翅膀飛去","23:4–5"],["戒","好酒貪食的，必致貧窮","23:20–21、23:29–35"]],
       pic: "一個市集上，一個人用所有的金幣換回一盞發光的燈，錢袋空了，臉上卻帶著笑。" },
  24: { ask: ["義人雖七次跌倒，怎樣？",16,16], cloze: ["七次跌倒","仍必興起"],
       keys: [["起","義人雖七次跌倒，仍必興起","24:16"],["救","人被拉到死地，你要解救","24:10–12"],["慎","仇敵跌倒不要歡喜，也不要報復","24:17–18、24:29"]],
       pic: "一個人跌倒在地上，旁邊一隻手伸過來，他拉著那隻手站起來，七個腳印後是一條往前的路。" },
  25: { ask: ["一句話說得合宜，就如甚麼？",11,11], cloze: ["說得合宜","金蘋果"],
       keys: [["言","一句話說得合宜，如金蘋果在銀網子裏","25:11–13"],["忍","恆常忍耐可以勸動君王","25:15–17"],["敵","仇敵餓了，就給他飯吃","25:21–28"]],
       pic: "一個銀色的小網籃裏放著一顆發亮的金蘋果，旁邊一杯水遞到敵人的手裡。" },
  26: { ask: ["火缺了柴會怎樣？",20,20], cloze: ["缺了柴","爭競便止息"],
       keys: [["愚","愚昧人行愚妄事，行了又行","26:1–12"],["懶","懶惰人在床上轉動，如門在樞紐轉動","26:13–16"],["爭","無人傳舌，爭競便止息","26:17–28"]],
       pic: "一堆將熄的小火，旁邊的人把手中的柴放回地上，火光慢慢變小，天空漸漸安靜。" },
  27: { ask: ["鐵磨鐵，磨出甚麼來？",17,17], cloze: ["鐵磨鐵","朋友相感"],
       keys: [["磨","鐵磨鐵，磨出刃來","27:17"],["誠","朋友加的傷痕出於忠誠","27:5–6、27:9"],["察","要詳細知道你羊群的景況","27:23–27"]],
       pic: "兩把鐵刀在火花中互相摩擦，一把越磨越亮，兩位朋友在旁邊微笑對坐。" },
  28: { ask: ["承認離棄罪過的，得到甚麼？",13,13], cloze: ["遮掩自己罪過","蒙憐恤"],
       keys: [["認","承認離棄罪過的，必蒙憐恤","28:13"],["膽","義人膽壯像獅子","28:1、28:14"],["富","誠實人必多得福，急速發財的不免受罰","28:20–27"]],
       pic: "一個人把手中蓋著的黑布打開，下面的重擔落地，一束光從上面照下來，罩在他身上。" },
  29: { ask: ["懼怕人的，結果如何？",25,25], cloze: ["懼怕人的","必得安穩"],
       keys: [["懼","懼怕人的，陷入網羅","29:25"],["異","沒有異象，民就放肆","29:18"],["謙","心裏謙遜的，必得尊榮","29:23"]],
       pic: "一個人被許多張望的眼睛圍住，手腳被細網纏繞；上方一雙大手剪開網，他抬頭挺起胸膛。" },
  30: { ask: ["亞古珥向神求甚麼食物？",8,8], cloze: ["不貧窮也不富足","需用的飲食"],
       keys: [["謙","我比眾人更蠢笨，也沒有人的聰明","30:1–4"],["足","使我不貧窮也不富足，賜給我需用的飲食","30:7–9"],["小","四樣小物，卻甚聰明","30:24–28"]],
       pic: "一個人雙手空空地向天伸開，掌心只有一小塊麵包，旁邊一隻小螞蟻也扛著自己的那一粒糧食。" },
  31: { ask: ["誰必得稱讚？",30,30], cloze: ["艷麗是虛假的","敬畏耶和華"],
       keys: [["言","她開口就發智慧，舌上有仁慈的法則","31:8–9、31:26"],["德","才德的婦人，價值遠勝過珍珠","31:10–29"],["敬","惟敬畏耶和華的婦女必得稱讚","31:30–31"]],
       pic: "一位婦人在燈下紡線，另一手遞出麵包給門口的窮人；她身後兒女起來向她鞠躬，天上有一個光輝的冠冕。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^箴/, '箴言 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '箴言 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【箴言 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321箴言講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
