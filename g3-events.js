/* =====================================================================
 * 國小三年級全科隨機偶發事件獨立題庫 (g3-events.js) - 100 題完整版
 * 科目：國語(16)、數學(16)、自然(16)、社會(14)、英語(14)、健體(12)、藝術(12)
 * 規則：答對才給 reward 獎勵；答錯無獎勵，fb 顯示正確答案與解釋
 * ===================================================================== */
window.G3_EVENTS_EXTERNAL = [
  // ================= 國語（16 題）=================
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
  { id:'chi_07', subj:'國語', title:'驚嘆句小天才', q:'「哇！這隻小狗好可愛啊□」句尾最適合哪個標點符號？',
    opts:[
      { t:'驚嘆號（！）', fb:'表達驚喜、讚嘆等強烈情緒時，句尾要用驚嘆號（！）喔！', ok:true, reward:{ kind:'snack', key:'strawberry', icon:'🍓', name:'鮮甜草莓大福' } },
      { t:'頓號（、）', fb:'正確答案是「驚嘆號（！）」；頓號是用來分隔並列詞語的喔！', ok:false }
    ]},
  { id:'chi_08', subj:'國語', title:'成語加油站', q:'小明每次寫功課都很認真、一點也不馬虎，可以用哪個成語形容他？',
    opts:[
      { t:'一絲不苟', fb:'「一絲不苟」形容做事非常認真細心，一點也不隨便！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'半途而廢', fb:'正確答案是「一絲不苟」；「半途而廢」是指事情做到一半就放棄喔！', ok:false }
    ]},
  { id:'chi_09', subj:'國語', title:'部首分一分', q:'「松、柏、桃、梅」這幾個字的部首是什麼？',
    opts:[
      { t:'木部', fb:'它們都是樹木的名字，所以部首都是「木」！', ok:true, reward:{ kind:'snack', key:'carrot', icon:'🥕', name:'脆甜胡蘿蔔餅' } },
      { t:'草部（艹）', fb:'正確答案是「木部」；草花類（如菊、荷）才是草部喔！', ok:false }
    ]},
  { id:'chi_10', subj:'國語', title:'擬人修辭屋', q:'下列哪一句話使用了「擬人法」（把東西當作人來寫）？',
    opts:[
      { t:'小花在風中開心地點頭', fb:'把小花當作人一樣「開心地點頭」，就是擬人法！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'桌上有一本綠色的課本', fb:'正確答案是「小花在風中開心地點頭」；課本這句只是單純描述事實喔！', ok:false }
    ]},
  { id:'chi_11', subj:'國語', title:'多音字挑戰', q:'「小明去『銀行』領錢。」這裡的「行」應該怎麼讀？',
    opts:[
      { t:'ㄏㄤˊ（航）', fb:'在「銀行、行列」中，「行」讀作 ㄏㄤˊ；在「行走」中才讀 ㄒㄧㄥˊ。', ok:true, reward:{ kind:'snack', key:'boba', icon:'🧋', name:'黑糖珍珠鮮奶' } },
      { t:'ㄒㄧㄥˊ（形）', fb:'正確答案是「ㄏㄤˊ」；表示「走」或「可以」時才讀 ㄒㄧㄥˊ 喔！', ok:false }
    ]},
  { id:'chi_12', subj:'國語', title:'關聯詞填空', q:'「□外面下大雨，□我們還是要帶傘去上學。」最適合填入哪一組？',
    opts:[
      { t:'雖然……但是……', fb:'「雖然……但是……」用來連接前後意思轉折的句子，非常通順！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'因為……如果……', fb:'正確答案是「雖然……但是……」；前後有轉折關係時要用雖然但是喔！', ok:false }
    ]},
  { id:'chi_13', subj:'國語', title:'量詞小達人', q:'「奶奶在桌上放了三□蘋果。」□ 裡可以填哪個量詞？',
    opts:[
      { t:'顆', fb:'圓圓小小的水果，如蘋果、糖果、珍珠，常用「顆」來計算！', ok:true, reward:{ kind:'snack', key:'applepie', icon:'🥧', name:'暖呼呼蘋果派' } },
      { t:'雙', fb:'正確答案是「顆」；「雙」是用來算成對的東西（如一雙鞋、一雙筷子）喔！', ok:false }
    ]},
  { id:'chi_14', subj:'國語', title:'成語猜一猜', q:'「畫龍點睛」這個成語通常用來形容什麼？',
    opts:[
      { t:'加上關鍵一筆，讓作品更生動', fb:'比喻在文章或說話的關鍵處加上精闢的句子，讓整體更傳神！', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'把龍的眼睛畫得很大很圓', fb:'正確答案是「加上關鍵一筆，讓作品更生動」喔！', ok:false }
    ]},
  { id:'chi_15', subj:'國語', title:'相反詞大比拚', q:'「這條路非常『寬廣』。」句中「寬廣」的相反詞是？',
    opts:[
      { t:'狹窄', fb:'「寬廣」是指地方大，「狹窄」是指地方小而窄，是相反詞！', ok:true, reward:{ kind:'snack', key:'fish', icon:'🐟', name:'香酥小魚乾' } },
      { t:'明亮', fb:'正確答案是「狹窄」；「明亮」的相反詞才是「昏暗」喔！', ok:false }
    ]},
  { id:'chi_16', subj:'國語', title:'譬喻小高手', q:'「月亮彎彎的，像一艘小船。」這句話用了哪一種修辭？',
    opts:[
      { t:'譬喻法', fb:'用「像」把月亮比喻成小船，這就是譬喻法！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'設問法', fb:'正確答案是「譬喻法」；設問法是「自問自答或提問」的句子喔！', ok:false }
    ]},

  // ================= 數學（16 題）=================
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
  { id:'math_07', subj:'數學', title:'重量小專家', q:'1 公斤等於多少公克？',
    opts:[
      { t:'1000 公克', fb:'沒錯！1 公斤 = 1000 公克。', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'100 公克', fb:'正確答案是「1000 公克」；1 公尺才是 100 公分喔！', ok:false }
    ]},
  { id:'math_08', subj:'數學', title:'周長計算機', q:'一個正方形花圃的邊長是 5 公尺，它的周長是多少公尺？',
    opts:[
      { t:'20 公尺', fb:'正方形周長 = 邊長 × 4，所以 5 × 4 = 20 公尺！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'10 公尺', fb:'正確答案是「20 公尺」；正方形有 4 條邊，要 5+5+5+5=20 喔！', ok:false }
    ]},
  { id:'math_09', subj:'數學', title:'容量換一換', q:'1 公升（L）等於多少毫升（mL）？',
    opts:[
      { t:'1000 毫升', fb:'1 公升 = 1000 毫升，記起來買飲料很好用喔！', ok:true, reward:{ kind:'snack', key:'milk', icon:'🥛', name:'香濃牧場鮮奶' } },
      { t:'10 毫升', fb:'正確答案是「1000 毫升」；10 毫升只有一小匙那麼少喔！', ok:false }
    ]},
  { id:'math_10', subj:'數學', title:'除法與餘數', q:'17 顆糖果平分給 5 個小朋友，每人分到幾顆？還剩下幾顆？',
    opts:[
      { t:'每人 3 顆，剩 2 顆', fb:'5 × 3 = 15，17 - 15 = 2，所以每人 3 顆剩 2 顆！', ok:true, reward:{ kind:'snack', key:'starfruit', icon:'🍍', name:'黃金鳳梨果乾' } },
      { t:'每人 4 顆，剩 1 顆', fb:'正確答案是「每人 3 顆，剩 2 顆」；如果每人 4 顆需要 20 顆才夠喔！', ok:false }
    ]},
  { id:'math_11', subj:'數學', title:'分數比大小', q:'「2/5」和「4/5」，哪一個分數比較大？',
    opts:[
      { t:'4/5', fb:'分母相同時，分子越大分數就越大，所以 4/5 > 2/5！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'2/5', fb:'正確答案是「4/5」；同樣分成 5 份，拿 4 份比拿 2 份多喔！', ok:false }
    ]},
  { id:'math_12', subj:'數學', title:'零的乘法', q:'「0 × 8」的答案是多少？',
    opts:[
      { t:'0', fb:'任何數乘以 0 都等於 0！', ok:true, reward:{ kind:'snack', key:'riceball', icon:'🍙', name:'海苔元氣飯糰' } },
      { t:'8', fb:'正確答案是「0」；0 + 8 才是 8，0 乘以任何數都是 0 喔！', ok:false }
    ]},
  { id:'math_13', subj:'數學', title:'長方形周長', q:'一個長方形長 6 公分、寬 4 公分，周長是多少公分？',
    opts:[
      { t:'20 公分', fb:'(6 + 4) × 2 = 20 公分！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'10 公分', fb:'正確答案是「20 公分」；長方形有兩條長和兩條寬，(6+4)×2=20 喔！', ok:false }
    ]},
  { id:'math_14', subj:'數學', title:'加減法估一估', q:'198 + 203 的答案最接近下面哪一個數？',
    opts:[
      { t:'400', fb:'198 接近 200，203 也接近 200，200 + 200 = 400！', ok:true, reward:{ kind:'snack', key:'honey', icon:'🥞', name:'金黃蜂蜜鬆餅' } },
      { t:'300', fb:'正確答案是「400」；兩個數都大約是 200，加起來約 400 喔！', ok:false }
    ]},
  { id:'math_15', subj:'數學', title:'毫米小常識', q:'1 公分（cm）等於多少毫米（mm）？',
    opts:[
      { t:'10 毫米', fb:'直尺上每 1 公分裡面有 10 小格，每一小格就是 1 毫米！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'100 毫米', fb:'正確答案是「10 毫米」；1 公尺才是 100 公分喔！', ok:false }
    ]},
  { id:'math_16', subj:'數學', title:'認識圓形', q:'一個圓形的直徑是 10 公分，請問它的半徑是多少公分？',
    opts:[
      { t:'5 公分', fb:'半徑是直徑的一半，10 ÷ 2 = 5 公分！', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'20 公分', fb:'正確答案是「5 公分」；直徑才是半徑的 2 倍喔！', ok:false }
    ]},

  // ================= 自然（16 題）=================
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
  { id:'sci_07', subj:'自然', title:'磁鐵兩極', q:'兩塊磁鐵的 N 極和 N 極靠近時，會發生什麼事？',
    opts:[
      { t:'互相排斥（推開）', fb:'磁鐵有「同極相斥、異極相吸」的特性！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'緊緊吸在一起', fb:'正確答案是「互相排斥（推開）」；N 極和 S 極才會互相吸引喔！', ok:false }
    ]},
  { id:'sci_08', subj:'自然', title:'植物的身體', q:'植物是靠哪一個部位來吸收土壤裡的水分和養分？',
    opts:[
      { t:'根', fb:'根長在土裡，負責固定植物並吸收水分與養分！', ok:true, reward:{ kind:'snack', key:'carrot', icon:'🥕', name:'脆甜胡蘿蔔餅' } },
      { t:'花朵', fb:'正確答案是「根」；花朵主要是負責繁殖與吸引昆蟲傳粉喔！', ok:false }
    ]},
  { id:'sci_09', subj:'自然', title:'雲雨小知識', q:'天空中的雲是由什麼聚集而成的？',
    opts:[
      { t:'微小的水滴或冰晶', fb:'水蒸氣上升遇冷凝結成小水滴或冰晶，聚在一起就成了雲！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'白白的棉花糖', fb:'正確答案是「微小的水滴或冰晶」喔！', ok:false }
    ]},
  { id:'sci_10', subj:'自然', title:'風向怎麼看', q:'在操場上觀察風，如果風旗向「東邊」飄，代表風是從哪裡吹來的？',
    opts:[
      { t:'西邊（吹西風）', fb:'風向是以「風吹來的方向」來命名，旗子往東飄表示風從西邊吹來！', ok:true, reward:{ kind:'snack', key:'fish', icon:'🐟', name:'香酥小魚乾' } },
      { t:'東邊（吹東風）', fb:'正確答案是「西邊（吹西風）」；風是從西邊吹向東邊才把旗子吹往東喔！', ok:false }
    ]},
  { id:'sci_11', subj:'自然', title:'測量溫度', q:'用來測量氣溫的工具是什麼？',
    opts:[
      { t:'溫度計（氣溫計）', fb:'溫度計可以準確測量現在的攝氏溫度（°C）！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'直尺', fb:'正確答案是「溫度計」；直尺是用來測量長度的喔！', ok:false }
    ]},
  { id:'sci_12', subj:'自然', title:'水的三態', q:'水放進冰箱冷凍庫結成冰塊，這是從什麼形態變成什麼形態？',
    opts:[
      { t:'液態變成固態', fb:'水是液態，結冰後變成硬硬的固態冰塊！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'固態變成氣態', fb:'正確答案是「液態變成固態」；水煮沸變水蒸氣才是變成氣態喔！', ok:false }
    ]},
  { id:'sci_13', subj:'自然', title:'動物的運動', q:'魚在水中游泳主要靠什麼部位來保持平衡和前進？',
    opts:[
      { t:'鰭（魚鰭與尾鰭）', fb:'魚鰭幫助魚在水中控制方向、保持平衡並向前游動！', ok:true, reward:{ kind:'snack', key:'fish', icon:'🐟', name:'香酥小魚乾' } },
      { t:'翅膀', fb:'正確答案是「鰭」；鳥類和部分昆蟲才有翅膀喔！', ok:false }
    ]},
  { id:'sci_14', subj:'自然', title:'蔬菜部位猜猜', q:'我們平常吃的「紅蘿蔔」，其實是植物的哪一個部位？',
    opts:[
      { t:'根', fb:'紅蘿蔔是儲藏養分的肥大「根」喔！', ok:true, reward:{ kind:'snack', key:'carrot', icon:'🥕', name:'脆甜胡蘿蔔餅' } },
      { t:'果實', fb:'正確答案是「根」；番茄或蘋果才是植物的果實喔！', ok:false }
    ]},
  { id:'sci_15', subj:'自然', title:'摩擦力幫幫忙', q:'下雨天地板濕濕滑滑的容易跌倒，是因為什麼變小了？',
    opts:[
      { t:'摩擦力', fb:'水讓鞋底和地板之間的摩擦力變小，所以走路要特別小心！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'吸引力', fb:'正確答案是「摩擦力」；摩擦力越大越不容易滑倒喔！', ok:false }
    ]},
  { id:'sci_16', subj:'自然', title:'指南針指哪裡', q:'指南針的指針靜止時，N 極（通常為紅色）會指向哪個方向？',
    opts:[
      { t:'北方', fb:'指南針可以幫我們辨認方向，紅色 N 極會指向北方！', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'東方', fb:'正確答案是「北方」；S 極才會指向南方喔！', ok:false }
    ]},

  // ================= 社會（14 題）=================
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
  { id:'soc_07', subj:'社會', title:'地震保命三步驟', q:'教室發生地震時，保護自己的正確動作順序是什麼？',
    opts:[
      { t:'趴下、掩護、穩住', fb:'先躲在堅固桌下，抓住桌腳保護頭頸，等搖晃停止再聽老師指揮疏散！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'立刻跑出教室往樓下衝', fb:'正確答案是「趴下、掩護、穩住」；搖晃中奔跑容易跌倒或被掉落物砸傷喔！', ok:false }
    ]},
  { id:'soc_08', subj:'社會', title:'傳統節日', q:'農曆八月十五日是哪一個重要的節日？',
    opts:[
      { t:'中秋節', fb:'中秋節是團圓的日子，大家會吃月餅、剝柚子、賞月亮！', ok:true, reward:{ kind:'snack', key:'applepie', icon:'🥧', name:'暖呼呼蘋果派' } },
      { t:'元宵節', fb:'正確答案是「中秋節」；農曆正月十五才是元宵節（提燈籠、猜燈謎）喔！', ok:false }
    ]},
  { id:'soc_09', subj:'社會', title:'班級討論禮儀', q:'班會討論決定班遊地點時，最公平的做法是什麼？',
    opts:[
      { t:'大家輪流發言後投票表決', fb:'民主社會裡「少數服從多數，多數尊重少數」是最公平的！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'誰聲音最大就聽誰的', fb:'正確答案是「大家輪流發言後投票表決」喔！', ok:false }
    ]},
  { id:'soc_10', subj:'社會', title:'居住環境', q:'下列哪一個地方屬於「公共場所」，大家都要共同愛護？',
    opts:[
      { t:'公園與圖書館', fb:'公園、圖書館、學校都是大家共用的公共場所，要保持安靜整潔！', ok:true, reward:{ kind:'snack', key:'honey', icon:'🥞', name:'金黃蜂蜜鬆餅' } },
      { t:'自己的臥室', fb:'正確答案是「公園與圖書館」；臥室是自己的私人空間喔！', ok:false }
    ]},
  { id:'soc_11', subj:'社會', title:'節約能源', q:'離開教室去上體育課前，怎麼做可以節約用電？',
    opts:[
      { t:'隨手關燈和關電風扇', fb:'隨手關燈關電器能省電又愛護地球！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'把電燈和電風扇全部開到最強', fb:'正確答案是「隨手關燈和關電風扇」；沒人在教室不需要開著電器喔！', ok:false }
    ]},
  { id:'soc_12', subj:'社會', title:'拜訪好鄰居', q:'到同學家作客時，哪一種行為很有禮貌？',
    opts:[
      { t:'進門前先打招呼並把鞋子放整齊', fb:'有禮貌的孩子到哪裡都受歡迎！', ok:true, reward:{ kind:'snack', key:'strawberry', icon:'🍓', name:'鮮甜草莓大福' } },
      { t:'沒經同意直接打開冰箱拿東西', fb:'正確答案是「進門先打招呼並放整齊鞋子」；拿別人家東西要先經過同意喔！', ok:false }
    ]},
  { id:'soc_13', subj:'社會', title:'保護個資', q:'在網路上遇到不認識的人問你家住址和電話，應該怎麼辦？',
    opts:[
      { t:'不回答，並立刻告訴爸爸媽媽或老師', fb:'保護個人隱私非常重要，絕不能隨便告訴陌生人！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'全部打字告訴他', fb:'正確答案是「不回答並告訴大人」；隨便洩漏個資非常危險喔！', ok:false }
    ]},
  { id:'soc_14', subj:'社會', title:'尊重多元文化', q:'班上有來自不同國家或文化背景的同學，我們應該怎麼相處？',
    opts:[
      { t:'互相尊重並樂於認識不同的文化', fb:'尊重差異、友善包容，能讓我們學到更多有趣的事物！', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'因為習慣不同就不跟他講話', fb:'正確答案是「互相尊重並樂於認識不同的文化」喔！', ok:false }
    ]},

  // ================= 英語（14 題）=================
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
  { id:'eng_07', subj:'英語', title:'文具大集合', q:'鉛筆盒裡用來畫線的「鉛筆」，英文是哪一個？',
    opts:[
      { t:'pencil', fb:'pencil 是鉛筆，book 是書本！', ok:true, reward:{ kind:'snack', key:'riceball', icon:'🍙', name:'海苔元氣飯糰' } },
      { t:'ruler', fb:'正確答案是「pencil」；ruler 是「直尺」喔！', ok:false }
    ]},
  { id:'eng_08', subj:'英語', title:'天氣英文', q:'外面下大雨了，用英文怎麼說「下雨的」？',
    opts:[
      { t:'rainy', fb:'It is rainy. 就是「現在是下雨天」！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'sunny', fb:'正確答案是「rainy」；sunny 是「晴朗出太陽」喔！', ok:false }
    ]},
  { id:'eng_09', subj:'英語', title:'顏色變變變', q:'嫩綠色的草地，英文顏色怎麼說？',
    opts:[
      { t:'green', fb:'Good job! green 就是綠色。', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'yellow', fb:'正確答案是「green」；yellow 是「黃色」喔！', ok:false }
    ]},
  { id:'eng_10', subj:'英語', title:'數字接力賽', q:'英文單字 "ten" 代表數字多少？',
    opts:[
      { t:'10', fb:'ten 就是數字 10！', ok:true, reward:{ kind:'snack', key:'honey', icon:'🥞', name:'金黃蜂蜜鬆餅' } },
      { t:'2', fb:'正確答案是「10」；數字 2 的英文是 two 喔！', ok:false }
    ]},
  { id:'eng_11', subj:'英語', title:'家庭稱謂', q:'"mother" 在家裡是指誰？',
    opts:[
      { t:'媽媽', fb:'mother (mom) 就是媽媽！', ok:true, reward:{ kind:'snack', key:'milk', icon:'🥛', name:'香濃牧場鮮奶' } },
      { t:'爸爸', fb:'正確答案是「媽媽」；爸爸的英文是 father (dad) 喔！', ok:false }
    ]},
  { id:'eng_12', subj:'英語', title:'身體部位', q:'用來聽音樂的「耳朵」，英文怎麼說？',
    opts:[
      { t:'ear', fb:'ear 是耳朵，eye 是眼睛！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'nose', fb:'正確答案是「ear」；nose 是「鼻子」喔！', ok:false }
    ]},
  { id:'eng_13', subj:'英語', title:'禮貌道歉', q:'不小心撞到同學時，應該用英文說什麼？',
    opts:[
      { t:'I am sorry.', fb:'I am sorry. 是「對不起」，很有禮貌！', ok:true, reward:{ kind:'snack', key:'starfruit', icon:'🍍', name:'黃金鳳梨果乾' } },
      { t:'Happy birthday!', fb:'正確答案是「I am sorry.」；Happy birthday 是生日快樂喔！', ok:false }
    ]},
  { id:'eng_14', subj:'英語', title:'學校生活', q:'"book" 是我們上課每天都會用到的什麼東西？',
    opts:[
      { t:'書本', fb:'Nice! book 就是書本。', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'椅子', fb:'正確答案是「書本」；椅子的英文是 chair 喔！', ok:false }
    ]},

  // ================= 健康與體育（12 題）=================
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
  { id:'pe_07', subj:'健康與體育', title:'充足睡眠', q:'小學三年級的小朋友，每天晚上大約需要睡多久才夠長高、精神好？',
    opts:[
      { t:'9 到 11 小時', fb:'充足睡眠能讓大腦休息、身體長高高！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'3 到 4 小時', fb:'正確答案是「9 到 11 小時」；睡太少白天會沒精神又影響發育喔！', ok:false }
    ]},
  { id:'pe_08', subj:'健康與體育', title:'寫字好姿勢', q:'寫功課時，眼睛跟書本之間應該保持大約多少距離？',
    opts:[
      { t:'約 30 到 40 公分', fb:'保持距離、抬頭挺胸，才不容易近視或駝背！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'趴在桌上貼著寫', fb:'正確答案是「約 30 到 40 公分」；趴太近寫字非常容易近視喔！', ok:false }
    ]},
  { id:'pe_09', subj:'健康與體育', title:'擦傷小急救', q:'在操場跑步跌倒擦傷流血，第一時間應該怎麼處理？',
    opts:[
      { t:'用生理食鹽水或清水沖洗並找保健室老師', fb:'先清潔傷口再交給老師消毒包紮，最安全不發炎！', ok:true, reward:{ kind:'snack', key:'honey', icon:'🥞', name:'金黃蜂蜜鬆餅' } },
      { t:'用手直接抓泥土敷在傷口上', fb:'正確答案是「用清水沖洗並找老師」；泥土有很多細菌會讓傷口感染喔！', ok:false }
    ]},
  { id:'pe_10', subj:'健康與體育', title:'咳嗽禮儀', q:'如果突然想打噴嚏或咳嗽，沒有衛生紙時怎麼辦？',
    opts:[
      { t:'用手肘衣袖遮住口鼻', fb:'用手肘遮住比用手掌好，這樣手就不會沾到飛沫傳染給別人！', ok:true, reward:{ kind:'snack', key:'riceball', icon:'🍙', name:'海苔元氣飯糰' } },
      { t:'對著同學的臉直接咳', fb:'正確答案是「用手肘衣袖遮住口鼻」喔！', ok:false }
    ]},
  { id:'pe_11', subj:'健康與體育', title:'流鼻血怎麼辦', q:'如果不小心流鼻血了，正確的做法是什麼？',
    opts:[
      { t:'頭稍微往前低、捏住鼻翼', fb:'前傾並加壓止血約 5~10 分鐘，才不會讓血液倒流進喉嚨！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'把頭大力的往後仰', fb:'正確答案是「頭稍微往前低、捏住鼻翼」；往後仰會讓血吞進肚子喔！', ok:false }
    ]},
  { id:'pe_12', subj:'健康與體育', title:'健康早餐', q:'為什麼每天早上都要吃營養的早餐？',
    opts:[
      { t:'補充能量，讓上午上課精神好、注意力集中', fb:'早餐是一天活力的來源，吃飽飽學習更有效率！', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'因為早餐店老闆很無聊', fb:'正確答案是「補充能量，讓上午精神好」喔！', ok:false }
    ]},

  // ================= 藝術與生活（12 題）=================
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
    ]},
  { id:'art_07', subj:'藝術與生活', title:'調色再挑戰', q:'把「紅色」和「黃色」水彩混在一起，會變成什麼顏色？',
    opts:[
      { t:'橘色（橙色）', fb:'紅色＋黃色＝溫暖明亮的橘色！', ok:true, reward:{ kind:'snack', key:'starfruit', icon:'🍍', name:'黃金鳳梨果乾' } },
      { t:'綠色', fb:'正確答案是「橘色」；藍色＋黃色才會變成綠色喔！', ok:false }
    ]},
  { id:'art_08', subj:'藝術與生活', title:'認識直笛', q:'我們在音樂課學的「直笛」，是屬於哪一種樂器？',
    opts:[
      { t:'木管樂器（吹奏樂器）', fb:'直笛是靠吹氣震動空氣發聲的管樂器喔！', ok:true, reward:{ kind:'gem', key:'sapphire', icon:'🔵', name:'藍水晶碎片' } },
      { t:'打擊樂器', fb:'正確答案是「管樂器（吹奏樂器）」；三角鐵、大鼓才是打擊樂器喔！', ok:false }
    ]},
  { id:'art_09', subj:'藝術與生活', title:'暖色系猜猜', q:'看到哪些顏色會讓人覺得溫暖、有活力（屬於暖色系）？',
    opts:[
      { t:'紅色、橘色、黃色', fb:'紅、橘、黃讓人聯想到太陽和火焰，屬於暖色系！', ok:true, reward:{ kind:'gem', key:'ruby', icon:'🔴', name:'紅寶石碎片' } },
      { t:'藍色、藍綠色', fb:'正確答案是「紅色、橘色、黃色」；藍色讓人覺得涼爽，屬於寒色系喔！', ok:false }
    ]},
  { id:'art_10', subj:'藝術與生活', title:'愛護美術用具', q:'水彩畫完要收工時，水彩筆應該怎麼處理？',
    opts:[
      { t:'用清水洗乾淨並把毛順好放乾', fb:'把顏料洗乾淨，下次畫畫時顏色才不會變髒喔！', ok:true, reward:{ kind:'snack', key:'carrot', icon:'🥕', name:'脆甜胡蘿蔔餅' } },
      { t:'直接沾滿顏料丟進書包', fb:'正確答案是「用清水洗乾淨」；顏料乾掉會把筆毛變硬壞掉喔！', ok:false }
    ]},
  { id:'art_11', subj:'藝術與生活', title:'音樂速度記號', q:'在樂譜上看到「f」（forte）這個記號，演奏時要怎麼樣？',
    opts:[
      { t:'用力一點、大聲地演奏', fb:'「f」代表強（大聲），跟「p」（弱／小聲）剛好相反！', ok:true, reward:{ kind:'gem', key:'emerald', icon:'🟢', name:'翡翠石碎片' } },
      { t:'完全不要出聲', fb:'正確答案是「大聲地演奏」；完全不出聲是「休止符」喔！', ok:false }
    ]},
  { id:'art_12', subj:'藝術與生活', title:'認識打擊樂器', q:'下列哪一種樂器是靠「敲打」發出聲音的？',
    opts:[
      { t:'三角鐵與木琴', fb:'三角鐵、木琴、大小鼓都是靠敲擊發聲的打擊樂器！', ok:true, reward:{ kind:'gem', key:'prism', icon:'🌈', name:'彩虹星鑽' } },
      { t:'小提琴與吉他', fb:'正確答案是「三角鐵與木琴」；小提琴與吉他是弦樂器喔！', ok:false }
    ]}
];

// 自動掛載到主檔案預留的 RANDOM_EVENT_HOOK（本輪 100 題絕不重複抽取）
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
