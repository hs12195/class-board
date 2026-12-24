/* =====================================================================
 * 國小三年級全科隨機偶發事件獨立題庫 (g3-events.js)
 * 掛載方式：在主檔案 index.html 的 </body> 前加上
 *           <script src="./events/g3-events.js"></script>
 * 規則：答對才給 reward 獎勵；答錯無獎勵，fb 顯示正確答案與解釋
 * ===================================================================== */
window.G3_EVENTS_EXTERNAL = [
  // ================= 國語（6 題）=================
  { id:'chi_01', subj:'國語', title:'成語小偵探', q:'兩隻小鳥每天一起飛翔、感情非常好，哪個成語最適合形容牠們？',
    opts:[
      { t:'形影不離', fb:'「形影不離」形容關係非常親密，經常在一起。', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'井底之蛙', fb:'正確答案是「形影不離」；「井底之蛙」是用來比喻見識短淺的人喔！', ok:false }
    ]},
  { id:'chi_02', subj:'國語', title:'標點符號救星', q:'「你今天寫完功課了嗎□」句尾應該放哪一個標點符號？',
    opts:[
      { t:'問號（？）', fb:'疑問句的句尾要使用問號（？）。', ok:true, reward:{ kind:'snack', key:'applepie', icon:'🥧', name:'暖呼呼蘋果派' } },
      { t:'句號（。）', fb:'正確答案是「問號（？）」；這是在向對方提問的句子喔！', ok:false }
    ]},
  { id:'chi_03', subj:'國語', title:'相似詞挑戰', q:'「我們要『愛護』校園裡的花草。」句中的「愛護」可以換成哪個詞？',
    opts:[
      { t:'保護', fb:'「保護」和「愛護」意思相近，都是珍惜、照顧不讓它受傷。', ok:true, reward:{ kind:'snack', key:'riceball', icon:'🍙', name:'海苔元氣飯糰' } },
      { t:'破壞', fb:'正確答案是「保護」；「破壞」是相反詞喔！', ok:false }
    ]},
  { id:'chi_04', subj:'國語', title:'部首小達人', q:'「海、河、湖、游」這些字通常和什麼有關？',
    opts:[
      { t:'水（氵）', fb:'它們都是水部（三點水），大多和水或液體有關！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'木（木）', fb:'正確答案是「水（氵）」；這幾個字的左邊都是三點水喔！', ok:false }
    ]},
  { id:'chi_05', subj:'國語', title:'相反詞快問快答', q:'「這間教室非常『安靜』。」句中「安靜」的相反詞是哪一個？',
    opts:[
      { t:'吵鬧', fb:'「吵鬧」與「安靜」意思相反，非常正確！', ok:true, reward:{ kind:'snack', key:'honey', icon:'🥞', name:'金黃蜂蜜鬆餅' } },
      { t:'整潔', fb:'正確答案是「吵鬧」；「整潔」的相反詞才是「髒亂」喔！', ok:false }
    ]},
  { id:'chi_06', subj:'國語', title:'量詞配對', q:'「一□彩虹掛在天空上。」□ 裡最適合填入哪個量詞？',
    opts:[
      { t:'道', fb:'彩虹彎彎像橋一樣掛在天空，通常用「一道彩虹」來形容！', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'本', fb:'正確答案是「道」；「本」通常用來形容書本或筆記本喔！', ok:false }
    ]},

  // ================= 數學（6 題）=================
  { id:'math_01', subj:'數學', title:'寶石分配任務', q:'24 顆小石頭平分裝進 4 個袋子裡，每個袋子可以裝幾顆？',
    opts:[
      { t:'6 顆（24 ÷ 4 = 6）', fb:'四六二十四，平分給 4 袋每袋剛好 6 顆！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'8 顆（24 ÷ 3 = 8）', fb:'正確答案是「6 顆」，因為 24 ÷ 4 = 6；8 顆是平分給 3 袋喔！', ok:false }
    ]},
  { id:'math_02', subj:'數學', title:'時間小管家', q:'現在是下午 2 時 40 分，再過 30 分鐘會是幾時幾分？',
    opts:[
      { t:'下午 3 時 10 分', fb:'40 分 + 30 分 = 70 分，進位成 1 小時又 10 分，所以是 3 時 10 分！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'下午 2 時 70 分', fb:'正確答案是「下午 3 時 10 分」；滿 60 分鐘就要進位成 1 小時喔！', ok:false }
    ]},
  { id:'math_03', subj:'數學', title:'長度大考驗', q:'1 公尺又 25 公分，合起來是多少公分？',
    opts:[
      { t:'125 公分', fb:'1 公尺 = 100 公分，再加上 25 公分就是 125 公分！', ok:true, reward:{ kind:'snack', key:'honey', icon:'🥞', name:'金黃蜂蜜鬆餅' } },
      { t:'35 公分', fb:'正確答案是「125 公分」；記得 1 公尺等於 100 公分喔！', ok:false }
    ]},
  { id:'math_04', subj:'數學', title:'乘法快問快答', q:'一盒蛋塔有 6 個，買 7 盒總共有幾個蛋塔？',
    opts:[
      { t:'42 個（6 × 7 = 42）', fb:'六七四十二，總共有 42 個香噴噴的蛋塔！', ok:true, reward:{ kind:'snack', key:'boba', icon:'🧋', name:'黑糖珍珠鮮奶' } },
      { t:'48 個（6 × 8 = 48）', fb:'正確答案是「42 個」，6 × 7 = 42；48 是 8 盒的數量喔！', ok:false }
    ]},
  { id:'math_05', subj:'數學', title:'分數切蛋糕', q:'一個披薩平分成 8 片，小明吃了 3 片，他吃了幾個披薩？',
    opts:[
      { t:'八分之三（3/8）個', fb:'分母是平分的總份數 8，分子是吃掉的 3 份，所以是 3/8 個！', ok:true, reward:{ kind:'snack', key:'strawberry', icon:'🍓', name:'鮮甜草莓大福' } },
      { t:'三分之八（8/3）個', fb:'正確答案是「八分之三（3/8）個」；總共 8 片寫在下面當分母喔！', ok:false }
    ]},
  { id:'math_06', subj:'數學', title:'圖形小博士', q:'正方形有幾條邊？而且它們的長度有什麼特點？',
    opts:[
      { t:'4 條邊，而且一樣長', fb:'正方形有 4 條一樣長的邊，以及 4 個直角！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'3 條邊，都不一樣長', fb:'正確答案是「4 條邊，而且一樣長」；3 條邊的是三角形喔！', ok:false }
    ]},

  // ================= 自然（6 題）=================
  { id:'sci_01', subj:'自然', title:'磁鐵小實驗', q:'下列哪一樣東西會被磁鐵吸起來？',
    opts:[
      { t:'迴紋針（鐵製品）', fb:'磁鐵會吸引鐵、鈷、鎳等金屬，迴紋針是鐵做的所以會被吸住！', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'橡皮擦與木頭尺', fb:'正確答案是「迴紋針」；橡皮擦和木頭都不是鐵製品，不會被磁鐵吸引喔！', ok:false }
    ]},
  { id:'sci_02', subj:'自然', title:'植物的秘密', q:'盆栽的小花快枯萎了，最需要立刻補充什麼？',
    opts:[
      { t:'適量的水分和陽光', fb:'植物生長需要陽光、空氣和水，缺一不可！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'把花放進暗暗的盒子', fb:'正確答案是「適量的水分和陽光」；沒有陽光植物會枯萎喔！', ok:false }
    ]},
  { id:'sci_03', subj:'自然', title:'天氣觀測站', q:'氣象預報說「降雨機率 90%」，出門帶什麼最適合？',
    opts:[
      { t:'雨傘或雨衣', fb:'降雨機率高表示非常容易下雨，記得帶雨具最安心！', ok:true, reward:{ kind:'snack', key:'milk', icon:'🥛', name:'香濃牧場鮮奶' } },
      { t:'太陽眼鏡', fb:'正確答案是「雨傘或雨衣」；降雨機率 90% 幾乎確定會下雨喔！', ok:false }
    ]},
  { id:'sci_04', subj:'自然', title:'空氣在哪裡', q:'拿一個空瓶子裝滿水時會冒出泡泡，這些泡泡是什麼？',
    opts:[
      { t:'空氣', fb:'空瓶子裡其實裝滿了空氣，水灌進去時空氣就被擠出來了！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'小石頭', fb:'正確答案是「空氣」；空氣看不見摸不著，但它佔有空間喔！', ok:false }
    ]},
  { id:'sci_05', subj:'自然', title:'影子的秘密', q:'太陽在你的左邊，你的影子會出現在哪一邊？',
    opts:[
      { t:'右邊（太陽的相反方向）', fb:'光被身體擋住才會產生影子，所以影子永遠在光源的相反方向！', ok:true, reward:{ kind:'snack', key:'starfruit', icon:'🍍', name:'黃金鳳梨果乾' } },
      { t:'左邊（和太陽同一邊）', fb:'正確答案是「右邊（太陽的相反方向）」；光線直線前進，影子會在背光處喔！', ok:false }
    ]},
  { id:'sci_06', subj:'自然', title:'溶解小實驗', q:'把哪一樣東西放進水裡攪拌，會「溶解」不見？',
    opts:[
      { t:'食鹽或砂糖', fb:'食鹽和砂糖會均勻分散在水中，形成透明的溶液！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'小砂石', fb:'正確答案是「食鹽或砂糖」；小砂石放進水裡會沉在底部，不會溶解喔！', ok:false }
    ]},

  // ================= 社會（6 題）=================
  { id:'soc_01', subj:'社會', title:'校園好公民', q:'下課在走廊遇到同學不小心撞倒書本，怎麼做最好？',
    opts:[
      { t:'主動停下來幫忙撿書本', fb:'互相幫忙、彼此體諒，班級氣氛會更溫暖！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'笑一笑直接跑去操場', fb:'正確答案是「主動停下來幫忙撿書本」；嘲笑別人會讓同學難過喔！', ok:false }
    ]},
  { id:'soc_02', subj:'社會', title:'社區大探索', q:'如果家裡失火了，應該馬上撥打哪一支緊急電話求救？',
    opts:[
      { t:'119', fb:'119 是消防救護專線，遇到火災或急難要立刻撥打！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'110', fb:'正確答案是「119」；110 是報警抓壞人或交通事件，火災救護要打 119 喔！', ok:false }
    ]},
  { id:'soc_03', subj:'社會', title:'環保愛地球', q:'喝完的寶特瓶，要怎麼處理最環保？',
    opts:[
      { t:'沖洗壓扁後放進資源回收桶', fb:'分類回收可以讓寶特瓶再利用，減少垃圾愛地球！', ok:true, reward:{ kind:'snack', key:'starfruit', icon:'🍍', name:'黃金鳳梨果乾' } },
      { t:'直接丟進一般垃圾桶', fb:'正確答案是「放進資源回收桶」；寶特瓶是可以回收再利用的資源喔！', ok:false }
    ]},
  { id:'soc_04', subj:'社會', title:'生活安全', q:'過馬路看到行人號誌顯示「紅燈」時，應該怎麼做？',
    opts:[
      { t:'停下來在人行道等候綠燈', fb:'「紅燈停、綠燈行」，遵守交通規則最安全！', ok:true, reward:{ kind:'snack', key:'riceball', icon:'🍙', name:'海苔元氣飯糰' } },
      { t:'趁車子不多趕快跑過去', fb:'正確答案是「停下來等候綠燈」；闖紅燈非常危險喔！', ok:false }
    ]},
  { id:'soc_05', subj:'社會', title:'節慶小百科', q:'每年農曆五月五日「端午節」，大家常會做什麼傳統活動？',
    opts:[
      { t:'吃粽子、划龍舟', fb:'端午節是紀念屈原的節日，習俗有吃粽子、划龍舟、掛香包！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'吃月餅、賞月亮', fb:'正確答案是「吃粽子、划龍舟」；吃月餅、賞月亮是「中秋節」喔！', ok:false }
    ]},
  { id:'soc_06', subj:'社會', title:'金錢小觀念', q:'拿到零用錢時，怎樣使用才是聰明的好習慣？',
    opts:[
      { t:'先區分「需要」和「想要」，存下一部分', fb:'先買真正「需要」的東西並養成儲蓄習慣，是最棒的理財觀念！', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'看到喜歡的玩具就全部花光', fb:'正確答案是「區分需要和想要並存錢」；全部花光的話需要時就沒錢了喔！', ok:false }
    ]},

  // ================= 英語（6 題）=================
  { id:'eng_01', subj:'英語', title:'英語點心屋', q:'寵物說 "I want an apple." 牠想吃什麼？',
    opts:[
      { t:'蘋果（apple）', fb:'Awesome! apple 就是蘋果。', ok:true, reward:{ kind:'snack', key:'applepie', icon:'🥧', name:'暖呼呼蘋果派' } },
      { t:'香蕉（banana）', fb:'正確答案是「蘋果（apple）」；香蕉的英文是 banana 喔！', ok:false }
    ]},
  { id:'eng_02', subj:'英語', title:'問候小禮貌', q:'早上進教室遇到老師，應該怎麼用英語打招呼？',
    opts:[
      { t:'Good morning!', fb:'Good morning! 就是「早安」的意思！', ok:true, reward:{ kind:'snack', key:'strawberry', icon:'🍓', name:'鮮甜草莓大福' } },
      { t:'Good night!', fb:'正確答案是「Good morning!」；Good night 是晚上睡覺前說的「晚安」喔！', ok:false }
    ]},
  { id:'eng_03', subj:'英語', title:'顏色單字王', q:'晴朗的天空是什麼顏色？英語怎麼說？',
    opts:[
      { t:'blue（藍色）', fb:'Great! blue 就是藍色。', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'red（紅色）', fb:'正確答案是「blue（藍色）」；red 是紅色喔！', ok:false }
    ]},
  { id:'eng_04', subj:'英語', title:'數字連連看', q:'英文單字 "seven" 代表數字多少？',
    opts:[
      { t:'7', fb:'Bingo! seven 就是數字 7。', ok:true, reward:{ kind:'snack', key:'boba', icon:'🧋', name:'黑糖珍珠鮮奶' } },
      { t:'6', fb:'正確答案是「7」；數字 6 的英文是 six 喔！', ok:false }
    ]},
  { id:'eng_05', subj:'英語', title:'動物英文', q:'汪汪叫的「狗」，英文怎麼拼？',
    opts:[
      { t:'dog', fb:'Correct! dog 是狗，cat 是貓。', ok:true, reward:{ kind:'snack', key:'carrot', icon:'🥕', name:'脆甜胡蘿蔔餅' } },
      { t:'cat', fb:'正確答案是「dog」；cat 是「貓咪」喔！', ok:false }
    ]},
  { id:'eng_06', subj:'英語', title:'禮貌魔法字', q:'別人幫你撿起掉在地上的鉛筆，你應該用英文說什麼？',
    opts:[
      { t:'Thank you!', fb:'Thank you! 是「謝謝你」，非常有禮貌！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'Goodbye!', fb:'正確答案是「Thank you!」；Goodbye 是「再見」的意思喔！', ok:false }
    ]},

  // ================= 健康與體育（6 題）=================
  { id:'pe_01', subj:'健康與體育', title:'護眼小超人', q:'看了 30 分鐘電子螢幕後，應該怎麼做保護眼睛？',
    opts:[
      { t:'望遠休息 10 分鐘', fb:'「用眼 30 分鐘、休息 10 分鐘」是最棒的護眼好習慣！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'關燈繼續看螢幕', fb:'正確答案是「望遠休息 10 分鐘」；關燈看螢幕非常傷害眼睛喔！', ok:false }
    ]},
  { id:'pe_02', subj:'健康與體育', title:'運動前暖身', q:'準備要去跑操場前，為什麼要先做暖身操？',
    opts:[
      { t:'伸展身體、避免運動受傷', fb:'暖身可以讓關節和肌肉熱起來，運動更安全有效率！', ok:true, reward:{ kind:'snack', key:'carrot', icon:'🥕', name:'脆甜胡蘿蔔餅' } },
      { t:'純粹浪費下課時間', fb:'正確答案是「避免運動受傷」；不暖身直接劇烈運動很容易拉傷喔！', ok:false }
    ]},
  { id:'pe_03', subj:'健康與體育', title:'潔牙好習慣', q:'吃完飯後刷牙，最主要是為了預防什麼？',
    opts:[
      { t:'蛀牙（齲齒）', fb:'正確刷牙能清除食物殘渣，讓牙齒健健康康！', ok:true, reward:{ kind:'snack', key:'fish', icon:'🐟', name:'香酥小魚乾' } },
      { t:'感冒發燒', fb:'正確答案是「蛀牙（齲齒）」；預防感冒要多洗手和戴口罩喔！', ok:false }
    ]},
  { id:'pe_04', subj:'健康與體育', title:'洗手五步驟', q:'飯前和如廁後，使用什麼洗手最能洗掉病菌？',
    opts:[
      { t:'肥皂和流動的清水', fb:'用肥皂搓洗至少 20 秒再用清水沖乾淨，病菌才會說掰掰！', ok:true, reward:{ kind:'snack', key:'milk', icon:'🥛', name:'香濃牧場鮮奶' } },
      { t:'只用毛巾擦一擦', fb:'正確答案是「肥皂和流動的清水」；只用乾毛巾擦沒辦法洗掉病菌喔！', ok:false }
    ]},
  { id:'pe_05', subj:'健康與體育', title:'運動後補水', q:'流了好多汗、覺得好渴，喝哪一種飲料最健康解渴？',
    opts:[
      { t:'溫開水或白開水', fb:'白開水沒有多餘的糖分，能最快幫身體補充水分！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'冰冰的汽水', fb:'正確答案是「白開水」；汽水含糖高又有氣體，運動後喝反而容易口渴喔！', ok:false }
    ]},
  { id:'pe_06', subj:'健康與體育', title:'均衡飲食', q:'每天吃的食物裡，哪一類可以提供豐富的維生素和纖維質，幫助消化？',
    opts:[
      { t:'蔬菜和水果', fb:'天天五蔬果，幫助腸胃順暢、頭腦更健康！', ok:true, reward:{ kind:'snack', key:'strawberry', icon:'🍓', name:'鮮甜草莓大福' } },
      { t:'糖果和洋芋片', fb:'正確答案是「蔬菜和水果」；糖果和洋芋片屬於零食，要少吃喔！', ok:false }
    ]},

  // ================= 藝術與生活（6 題）=================
  { id:'art_01', subj:'藝術與生活', title:'調色魔法師', q:'把「黃色」和「藍色」水彩混在一起，會變成什麼顏色？',
    opts:[
      { t:'綠色', fb:'黃色＋藍色＝綠色，調色成功！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'紫色', fb:'正確答案是「綠色」；紅色＋藍色才會變成紫色喔！', ok:false }
    ]},
  { id:'art_02', subj:'藝術與生活', title:'音樂小精靈', q:'唱「Do、Re、Mi、Fa、Sol」時，聲音是怎麼變化的？',
    opts:[
      { t:'越來越高', fb:'沒錯！音階從 Do 到 Sol 是由低到高排列的。', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'越來越低', fb:'正確答案是「越來越高」；從 Sol 唱回 Do 才是越來越低喔！', ok:false }
    ]},
  { id:'art_03', subj:'藝術與生活', title:'生活小幫手', q:'使用剪刀要拿給同學時，應該怎麼遞交才安全？',
    opts:[
      { t:'握住刀刃、把把手朝向同學', fb:'把手朝向對方最安全，才不會不小心刺傷同學！', ok:true, reward:{ kind:'snack', key:'honey', icon:'🥞', name:'金黃蜂蜜鬆餅' } },
      { t:'把尖尖的刀刃朝向同學', fb:'正確答案是「把把手朝向同學」；刀尖朝向別人非常危險喔！', ok:false }
    ]},
  { id:'art_04', subj:'藝術與生活', title:'美術三原色', q:'哪三個顏色被稱為美術的「三原色」，可以調出很多顏色？',
    opts:[
      { t:'紅、黃、藍', fb:'紅、黃、藍是色彩三原色，彼此混合就能變化出橘、綠、紫！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'黑、白、灰', fb:'正確答案是「紅、黃、藍」；黑、白、灰屬於無彩色，沒辦法調出彩色喔！', ok:false }
    ]},
  { id:'art_05', subj:'藝術與生活', title:'音樂強弱', q:'在樂譜上看到「p」（piano）這個記號，演奏時要怎麼樣？',
    opts:[
      { t:'輕輕地、小聲地演奏', fb:'「p」代表弱（小聲）；「f」（forte）才是強（大聲）！', ok:true, reward:{ kind:'snack', key:'applepie', icon:'🥧', name:'暖呼呼蘋果派' } },
      { t:'非常大聲地演奏', fb:'正確答案是「小聲地演奏」；大聲演奏的記號是「f」喔！', ok:false }
    ]},
  { id:'art_06', subj:'藝術與生活', title:'好觀眾禮儀', q:'在學校欣賞同學的音樂或戲劇表演時，什麼行為最有禮貌？',
    opts:[
      { t:'安靜專心欣賞，結束後拍手鼓勵', fb:'專心傾聽並給予掌聲，是對表演者最大的尊重與鼓勵！', ok:true, reward:{ kind:'snack', key:'boba', icon:'🧋', name:'黑糖珍珠鮮奶' } },
      { t:'在台下大聲聊天走動', fb:'正確答案是「安靜專心欣賞」；聊天走動會影響表演者和周圍觀眾喔！', ok:false }
    ]}
];

// 自動掛載到主檔案預留的 RANDOM_EVENT_HOOK（本輪不重複抽取）
window.RANDOM_EVENT_HOOK = function(seat){
  const list = window.G3_EVENTS_EXTERNAL || [];
  if (!list.length) return null;
  const key = 'G3_EXT_SEEN_' + seat;
  let seen = new Set();
  try { seen = new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch(e){}
  let pool = list.filter(ev => !seen.has(ev.id));
  if (!pool.length) { seen.clear(); pool = list.slice(); }
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  seen.add(chosen.id);
  try { localStorage.setItem(key, JSON.stringify([...seen])); } catch(e){}
  return chosen;
};
