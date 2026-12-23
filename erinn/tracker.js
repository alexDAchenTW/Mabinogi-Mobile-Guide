const anchorData={time:'',url:'',checked:'2026-12-24',reset:'2026-12-23T09:15'}
const wiki='https://mabinogimobile.nipponhashi.com/abyss-hole/',forum='https://forum.gamer.com.tw/C.php?bsn=32564&last=1&snA=2767&tnum=8'
const loot=[]
function add(zone,mode,key,items){items.split('、').forEach(x=>{let [item,n]=x.split('*');loot.push([zone,mode,item,n||'1',key])})}
const sc='死卡斯',ka='卡布拉克',ru='倫達深淵',dec='符文刻印裝飾 ★10／★10+、符文結合裝飾 ★10／★10+',stat='雕像箱（銅／銀／金）、雕像箱（銅／銀／金，可交易一次版）、雕像箱（原版／鑽石）'
for(let [z,k,s] of [[sc,'p48',true],[ka,'p46',false]]){
add(z,'非常困難 · 通關',k,'★7～10 武器／防具／飾品／徽章符文*'+(s?3:4)+'、★10 超越精髓、S2 神秘地下城次元鑰匙*'+(s?1:2)+'、賽季經驗*'+(s?200:300)+'、聖騎士神器（隨機色）、光之痕跡*120、'+(s?'月光護身符碎片、★8～10 防具／飾品賦予卷軸、S2 穩定次元鑰匙碎片*50':'遠征證明・卡布拉克*30、★8～10 武器賦予卷軸、S2 穩定次元鑰匙、上鎖神秘骰子 3983（精英～史詩）'))
add(z,'非常困難 · 特殊',k,'★10 神話裝備、金色聖騎士神器、精英料理配方、'+(s?'赤月賦予卷軸 ★10、盛宴材料・狂風、Lost Moonscape 時裝部位、海淵裝備配方':'★10+ 傳說裝備、魔力龍鱗、'+dec))
add(z,'重複通關',k,'愛心代幣*3、金幣*1200、賽季經驗*'+(s?'200':'300、魔物討伐證明*400'))
add(z,'重複特殊',k,stat+(s?'':'、'+dec+'、卡拉格龍騎士時裝部位／選擇箱'))
}
add(ru,'通關','oq5','深淵高級～稀有神秘骰子 3983（武器／防具／飾品）*各 1、金幣*100000、賽季經驗*200')
add(ru,'通關特殊','oq5','海淵裝備配方、海淵裝備、精英料理配方、★8～10 防具賦予卷軸、★8～10 飾品賦予卷軸、★10 神話裝備、'+dec+'、職業大師獎章、盛宴材料・不滅之火')
add(ru,'重複特殊','oq5',dec+'、摩爾海盜時裝部位／可交易箱')
for(let [z,x] of [['幻影錨地','幻象'],['瘋狂洞窟','捕食'],['散落水道','深海']])add(ru+'・'+z,'通關／重複特殊','oq5',x+'魔力石')
for(let h of [false,true]){
let t=h?'困難':'入門'
add(ru,t+' · 計時','oq5','深淵'+(h?'稀有':'高級')+'神秘骰子 3983（武器／防具／飾品）*各 1、倫達許願壺*3、深海化石*'+(h?90:80))
add(ru,t+' · 重複通關','oq5','賽季經驗*200、愛心代幣、魔物討伐證明*'+(h?200:100)+'、金幣*'+(h?150:100))
add(ru,t+' · 週結算','oq5','深淵稀有神秘骰子 3983（武器／防具／飾品）*各 3、倫達許願壺*'+(h?2:1)+'、深海化石*'+(h?90:80)+'、深海化石袋、符文碎片*'+(h?150:100)+'、S2 次元鑰匙碎片*'+(h?80:40)+'、S2 穩定次元鑰匙碎片*'+(h?40:20)+'、增幅碎片*'+(h?50:30)+'、未知 ★10 武器符文碎片*2、未知 ★10 防具符文碎片*3、未知 ★10 飾品符文碎片*2、未知 ★10 徽章符文碎片、★10 超越精髓碎片*'+(h?8:5)+'、寵物裝備共鳴圖樣')
}
for(let z of ['紫洞','紅洞','藍洞'])add(z,'台服社群紀錄','forum',z==='藍洞'?'精靈痕跡*未定、蘑菇洞金幣*未定、魔像洞印章*未定':'金幣*未定、徽章符文*未定、符文碎片*未定'+(z==='紫洞'?'、巨大符文碎片*未定':''))
function lootPage(){return heading('book','掉落物圖鑑')+(kr?'':'<a href="#chance" class="pill">台服機率與個人實測 →</a>')+'<p>'+(kr?'<a href="?kr#news/3609839">12/28 鑰匙替換與舊箱限制 →</a><br>韓服 S2 歷史紀錄與 S3 官方資料（12/22 查核，韓國時間，名稱暫譯）。S3 地下城已開放，列出取得時的最低數量。依官方時程，巨人之墓首領與倫達新區自 12/21 06:00 開放。倫達新舊區每週共用 3 次通關獎勵，首次新區週結算為 12/28 06:00。特殊品項非必得。倫達重複通關時提高難度或組隊可提升特殊掉落機會，公告未列百分比。':'台服 S1 · 冬季慶典已開放至 12/30 05:59，印章同服共用，每天 06:00 重置。巴里一般通關每角色每週最多領 3 次，限時獎勵各階首次達成領 1 次，每區週結算取最高通關難度，社群項目待官方確認。')+' 特殊掉落不保證取得。</p><div class="filters"><input id="find" type="search" placeholder="搜尋道具、地圖或副本" aria-label="搜尋掉落物" oninput="results()"><select id="zone" aria-label="掉落地點" onchange="results()"><option value="">全部地點</option>'+[...new Set(listedLoot.map(x=>x[0]))].map(x=>'<option>'+x+'</option>').join('')+'</select><select id="mode" aria-label="取得方式" onchange="results()"><option value="">取得方式</option>'+[...new Set(listedLoot.map(x=>x[1]))].map(x=>'<option>'+x+'</option>').join('')+'</select></div><div id="found"></div>'}
function results(){let q=$('#find').value.toLowerCase().trim().split(/\s+/),a=listedLoot.filter(r=>r[0].includes($('#zone').value)&&r[1].includes($('#mode').value)&&q.every(x=>r.join(' ').toLowerCase().includes(x)))
$('#found').innerHTML='<p>'+a.length+' / '+listedLoot.length+' 筆</p><div class="box">'+a.map(row=>{const [z,m,x,n,k]=row;return '<div class="item drop"><strong>'+x+'<small>'+z+' · '+m+'</small></strong>'+(kr?'':'<a class="tag" href="#chance/'+loot.indexOf(row)+'">實測</a>')+'<b>× '+n+'</b><a class="tag" target="_blank" rel="noopener" href="'+(sources[k]||forum)+'">'+({cake23Copy:'台服轉錄',s1Rewards:'台服官方',krUpdate23:'韓服預告',krUpdate17:z.includes('預告')?'韓服預告':'韓服官方',p46:'韓 11/19',p48:'韓 11/05',oq5:'韓 06/25',forum:'台服社群',v1:'台服社群',v4:'台服社群',mysticReports:'台服社群',patch:'台服官方',abyssTW:'台服官方',dec2:'台服官方',snowShop16:'台服官方',fairy16:'台服官方'}[k])+' ↗</a></div>'}).join('')+(a.length?'':'<p>未收錄此組合，請更換篩選條件。</p>')+'</div>'}
const period=2175*60000,duration=900000
const tw=t=>new Date(t+28800000).toISOString().slice(0,16),stamp=t=>tw(t).replace('T',' '),ms=x=>Date.parse(x+'+08:00')
function cutoff(t){let d=new Date(t+28800000),b=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+(10-d.getUTCDay())%7, -2);return b<=t?b+604800000:b}
function maintenanceHint(now){
 if(kr||now>=ms('2026-12-30T06:00')||anchorData.reset!=='2026-12-23T09:15')return ''
 if(now<ms('2026-12-25T03:13'))return '<p>台服 S1 · 社群排程為 12/25 02:57～03:12（台灣時間），可於 01:57 左右查看城鎮地圖。MMD 未標明原始觀測方式，Wiki 也將此場列為推算，暫不啟動倒數。</p><p>若遊戲已預告，請在下方輸入地圖所示時間。<a href="https://mmd-tw.com/api/v1/abyss/schedule" target="_blank" rel="noopener">MMD 公開排程 ↗</a>　<a href="'+wiki+'" target="_blank" rel="noopener">社群時刻表 ↗</a></p>'
 return '<p>12/23 09:15 台服維護結束（愛爾琳網轉錄）。尚無可核對的開洞時間。請使用開服後的遊戲地圖預告或實測，勿輸入開服時間或網站預測。</p>'+link('twMaint23')+'　'+link('twMaintCopy23')
}
function tracking(){let m=get('manual')[0],a=anchorData.time?ms(anchorData.time):0,t=Math.max(m||0,a||0),now=Date.now()
if(!t||t>=cutoff(now)||t<ms(anchorData.reset)||now>=cutoff(t)||t>now+3600000)return null
let start=t+Math.max(0,Math.floor((now-t-duration)/period)+1)*period
return {start,t,manual:t===m,end:cutoff(t)}}
function tracker(){return heading('tool','紫洞追蹤')+'<p>台服 · 通往深淵的黑色坑洞　｜　台灣時間 UTC+8</p><div class="box purple"><div id="clock"></div><div id="maps"></div></div><details open><summary>校準開洞時間</summary><p>請輸入遊戲地圖顯示的開啟時間，或本次維護後親眼看到的開洞時刻。不能用發現時間或維護結束時間代替。</p><input type="datetime-local" id="anchor" aria-label="台服開洞時間"> <button class="go" onclick="calibrate()">套用時間</button> <button class="pill" onclick="put(\'manual\',[]);tick(true)">清除個人校準</button><output id="feedback"></output></details><details open><summary>進場與掉落</summary><p>先完成一次深淵入門。社群紀錄指出，開洞前約一小時可在城鎮地圖查看預告。建議預先集合，再依序完成女神庭園、冰霜峽谷、雲海曠野。紫洞與一般探索次數分開。</p><p>社群觀測每 36 小時 15 分開一次，持續 15 分鐘。本站保守地在週三 06:00 停止前一週的推算。臨時維護後請重新校準，遊戲內預告優先。通關狀態依場次保存在此瀏覽器。</p><a class="pill" href="#loot/紫洞">紫洞掉落物 →</a><p><a href="'+wiki+'" target="_blank" rel="noopener">社群時刻表 ↗</a>　<a href="https://mmd-tw.com/" target="_blank" rel="noopener">MMD 看板 ↗</a>　'+link('tw2')+'</p><small>查核日期 '+anchorData.checked+'</small></details>'}
function calibrate(){let t=ms($('#anchor').value),now=Date.now();if(!Number.isFinite(t)||t>=cutoff(now)||t>now+3600000||cutoff(t)<=now||t<ms(anchorData.reset)){$('#feedback').textContent='請輸入本週期內的實測或預告時間，最多提前一小時，不能跨週三 06:00。';return}put('manual',[t]);tick(true);$('#feedback').textContent='已儲存於此瀏覽器。'}
function toggleMap(i,t){let a=get('map'+t);put('map'+t,a.includes(i)?a.filter(x=>x!==i):[...a,i]);tick(true)}
function tick(force=false){let c=$('#clock');if(!c)return;let r=tracking(),now=Date.now(),ok=r&&r.start<r.end,t=ok?r.start:0,left=t-now
if(!ok)c.innerHTML='<h2>開洞時間待確認</h2>'+(maintenanceHint(now)||'<p>目前沒有可用的校準時間。請先核對遊戲地圖，再用下方欄位啟動倒數。</p>')
else{let sec=Math.max(0,Math.ceil((left>0?left:left+duration)/1000)),clock=[Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(x=>String(x).padStart(2,'0')).join(':')
c.innerHTML='<small>'+(r.manual?'個人校準':'<a href="'+anchorData.url+'" target="_blank" rel="noopener">社群紀錄 ↗</a>')+' · '+stamp(r.t)+'</small><h2>'+(t===r.t?'校準場次':'週期推估')+' · 距'+(left>0?'開啟':'結束')+' '+clock+'</h2><p>'+stamp(t)+' – '+stamp(t+duration).slice(11)+'</p>'+[1,2,3,4].filter(i=>t+i*period<r.end).map(i=>'<div>預估　'+stamp(t+i*period)+' – '+stamp(t+i*period+duration).slice(11)+'</div>').join('')}
let box=$('#maps');if(force||box.dataset.key!==String(t)){box.dataset.key=t;let a=get('map'+t);box.innerHTML=ok?'<h3>本場進度 '+a.length+' / 3</h3>'+['女神庭園','冰霜峽谷','雲海曠野'].map((x,i)=>'<label><input type="checkbox" '+(a.includes(i)?'checked':'')+' onchange="toggleMap('+i+','+t+')"> '+x+'</label>').join(''):'';if($('#feedback'))$('#feedback').textContent=''}}
setInterval(()=>tick(),1000)
if(!kr){
const holes=loot.filter(r=>r[4]==='forum')
loot.length=0
const b='巴里深淵'
for(let [level,qty] of [['入門',50],['困難',80],['非常困難',100]])add(b,level+' · 限時挑戰','patch',(qty===50?'高級':'稀有')+'秘術骰 3205（武器／防具／飾品）*各 1、巴里深淵許願壺*3、深淵的魔石*'+qty)
add(b,'一般通關','patch','高級～稀有秘術骰（武器／防具／飾品）*各 1、金幣*100000、上鎖菁英／史詩秘術骰')
add(b,'非常困難 · 每區週結算上限','patch','深淵的魔石*100、巴里深淵許願壺*3、符文碎片*200、次元鑰匙碎片*120、穩定的次元鑰匙碎片*70、增幅碎片*70')
add(b,'重複通關 · 特殊','dec2','內弗隆雕像箱（銅／銀／金／原版／鑽石）*機率')
add('週幾地下城 IV','週日 · 閃耀洞穴','patch','黃金錠堆*8')
add('週幾地下城 IV','週日 · 璀璨宅邸','patch','粗糙的寶石')
add('週幾地下城 IV','週日 · 燦爛遺跡','patch','高級～史詩鍊金術再燃燒催化劑')
add('深層地下城','出口茉莉 · 玩家回報','v4','材料*未定、料理*未定、聖水*未定')
add('城市兼職','艾明馬夏','v4','聖水*2、金幣*3240、愛心幣*2、兼職經驗*150')
add('定期委託','冒險家公會 · 週結算','v4','菁英催化劑')
add('定期委託','冒險家公會 · 週結算','patch','秘術骰 3205*未列數量')
add('定期委託','冒險家公會 · 週結算','patch','共鳴的圖紙*2')
loot.push(...holes)
add(b,'入門 · 每區週結算上限','patch','次元鑰匙碎片*40、穩定的次元鑰匙碎片*20')
add(b,'困難 · 每區週結算上限','patch','次元鑰匙碎片*80、穩定的次元鑰匙碎片*40')
for(const [difficulty,dice,pots,stones,runes,boost] of [['入門',3,1,50,100,30],['困難',4,2,80,150,50],['非常困難',3,3,100,200,70]]){
 const mode=difficulty+' · 每區週結算上限'
 add(b,mode,'patch','高級秘術骰 3205（武器／防具／飾品）*各 '+dice+'、深淵魔石袋')
 if(difficulty==='非常困難')add(b,mode,'patch','稀有秘術骰 3205（武器／防具／飾品）*各 1')
 else add(b,mode,'patch','巴里深淵許願壺*'+pots+'、深淵的魔石*'+stones+'、符文碎片*'+runes+'、增幅碎片*'+boost)
}
add(b,'重複通關','abyssTW','愛心幣*少量、金幣*少量')
for(const area of ['深淵','團隊副本'])add(area,'寵物裝備製作材料','patch','共鳴的圖紙*未公布')
// Preserve the original local sample keys and numeric links when correcting source labels.
for(const row of loot){
 if(row[0]==='定期委託'&&row[4]==='patch'||row[2]==='共鳴的圖紙'){
  row.sampleId=row.slice(0,3).join('|')
  if(row[0]==='定期委託')row[1]='冒險家公會 · 每週目標首次通關回禮'
  if(row[0]==='深淵')row[1]='每週戰利品 · 寵物裝備製作材料'
  if(row[0]==='團隊副本'){
   row[1]='舊紀錄 · 現行來源未確認'
   row.archived=true
  }
 }
}
for(const area of ['地下城','狩獵場'])add(area,'冬季慶典 · 通關（兩者合計每日上限 120）','snowShop16','冬季喵腳掌印章*60')
add('雲海曠野','任意難度 · 冬季妖精活動（12/30 05:59 截止，每服一次）','fairy16','德卡*200、金幣*20000')
add('秘術地下城','級別提升 · S1 玩家回報','mysticReports','對應魔像最終級別的刻印裝備*未列數量')
add('秘術地下城','發現的戰利品 · S1 玩家回報','mysticReports','金幣*數量不定、★8 超越的精髓*機率未明、高階秘術地下城次元鑰匙*機率未明')
// Append milestones so existing local sample IDs and numeric links stay stable.
for(const pct of [25,50,75,100])add('深淵','S1 · 進度 '+pct+'%','s1Rewards','精靈的痕跡*'+(pct===100?900:700))
for(const zone of ['地下城','狩獵場'])for(const n of [1,3,5]){
 const mode='慶典蛋糕 · '+(zone==='狩獵場'?'B 級以上 ':'')+'累計 '+n+' 次（每服一次，1/6 05:59 截止）'
 add(zone,mode,'cake23Copy','雪花餅乾*3'+(zone==='狩獵場'&&n===1?'、砂糖*5':''))
}
}else{for(let i=loot.length-1;i>=0;i--)if(loot[i][4]==='forum')loot.splice(i,1)
const dungeon=(zone,mode,items)=>add('S3 已實裝 · '+zone,'12/17 · '+mode,'krUpdate17',items)
dungeon('一般地下城','基本','魔物討伐證明*10、賽季經驗*100、未知靈魂碎片*1')
for(const [zone,a,b] of [['霜之谷','凍土','寒潮'],['피오드','野生','森林'],['倫達','共鳴','波動']]){
 dungeon(zone,'1 樓特殊',a+'靈魂石*1')
 dungeon(zone,'2 樓特殊',b+'靈魂石*1')
}
dungeon('深層地下城','基本','魔物討伐證明*10、賽季經驗*500、未知靈魂碎片*2')
dungeon('深層地下城','特殊','符文連結裝飾（★10）*1、符文刻印裝飾（★10）*1、符文連結或刻印裝飾（★10～10+ 擇一）*1')
dungeon('페론 深層','1 樓特殊','復仇靈魂石*1')
dungeon('페론 深層','2 樓特殊','褻瀆靈魂石*1')
dungeon('深層地下城','非常困難特殊','復仇靈魂石*1、褻瀆靈魂石*1')
const boss='S3 · 巨人之墓 아에라칸'
add(boss,'12/21 · 共通基本','krUpdate17','魔物討伐證明*2、金幣*100')
for(const mode of ['普通','困難']){
 const hard=mode==='困難'
 add(boss,'12/21 · '+mode+'通關','krUpdate17','符文碎片*100、強化再燃燒催化劑*1、菁英鍊金術再燃燒催化劑*1、神秘骰子鑰匙箱*6、金幣*'+(hard?'210000':'200000')+'、S2 防具附魔（菁英）*1')
 add(boss,'12/21 · '+mode+'特殊','krUpdate17','星之印章 S*1、S2 徽章附魔（菁英～傳說）'+(hard?'或 S3 徽章附魔（傳說）':'')+'*1、S2 飾品附魔（菁英）*1'+(hard?'':'、大塊肉*1'))
}
}
if(kr)for(const [zone,wings,gold,shards] of [['女神庭院',1000,350000,25],['狼之森林',900,300000,15]]){
 add('S2 歷史 · '+zone,'11/09 · 每週一次','p48','精靈之翼*'+wings+'、金幣*'+gold+'、上鎖稀有秘術骰（3983）*6、高級秘術骰（3983）*6、★10 超越精髓碎片*'+shards)
}
if(kr){
 const drop=(mode,items)=>add('S3 倫達深淵・新區',mode,'krUpdate17',items)
 const dice=(quality,count=1)=>['武器','防具','飾品'].map(slot=>'深淵'+quality+'秘術骰（4420）・'+slot+'*'+count).join('、')
 for(const [level,quality,fossil,proof,gold,pot,rune,key,stable,amp,essence] of [
  ['入門','稀有',80,100,100,1,100,40,20,30,15],
  ['困難','菁英',90,200,150,2,150,80,40,50,24]
 ]){
  drop(level+'・限時挑戰',dice(quality)+'、倫達許願壺＋*3、悠遠深海化石*'+fossil)
  drop(level+'・重複通關','賽季經驗*400、魔物討伐證明*'+proof+'、愛心代幣、金幣*'+gold)
  drop(level+'・週結算','倫達許願壺＋*'+pot+'、悠遠深海化石*'+fossil+'、悠遠深海化石袋、符文碎片*'+rune+'、S3 次元鑰匙碎片*'+key+'、S3 穩定次元鑰匙碎片*'+stable+'、增幅碎片*'+amp+'、★10 超越精髓碎片*'+essence)
 }
 drop('入門／困難・通關',dice('稀有～菁英')+'、金幣*100000、魔物討伐證明*200、賽季經驗*400')
 drop('入門／困難・週結算',dice('菁英',3)+'、未知 ★10 武器古代符文碎片*2、未知 ★10 防具古代符文碎片*3、未知 ★10 飾品符文碎片*2、未知 ★10 徽章古代符文碎片、寵物裝備共鳴圖樣')
 for(const mode of ['入門／困難・通關特殊','入門／困難・重複特殊']){
  drop(mode,'沉迷魔力石（海底廢棄神殿）、執念魔力石（幻影之錨）、服從魔力石（深紅搖籃）、符文刻印裝飾 ★10 或 ★10+、符文結合裝飾 ★10 或 ★10+')
 }
 drop('入門／困難・通關特殊','酷寒裝備配方、酷寒裝備、菁英料理配方、★8～10++ 防具附魔卷軸、★8～10++ 飾品附魔卷軸、★10 神話裝備、職業大師勳章、盛宴材料・不滅之火')
 drop('入門／困難・重複特殊','Umbra Velvet 時裝一部位或時裝選擇箱、依區域取得深海珊瑚裝飾或魔法陣地飾／紅水晶裝飾／冰霜王座之一（買入 7 日後可轉售）')
}
if(kr){
 const raid=(mode,items)=>add('S3 赤炎領主 크라테야',mode,'krUpdate17',items)
 for(const hard of [false,true]){
  const tier=hard?'困難':'入門'
  raid(tier+'・通關','金色榮耀徽章碎片*'+(hard?20:10)+'、★8～10++ 防具附魔卷軸、★7～10 隨機符文（武器／防具／飾品／徽章）*'+(hard?3:2)+'、★10 超越精髓*'+(hard?2:1)+'、S3 秘術地下城次元鑰匙'+(hard?'':'碎片*50')+'、魔物討伐證明*200、賽季經驗*400、★9～10 聖騎士神器（隨機無色／'+(hard?'紅色／':'')+'金色）*'+(hard?2:1)+'、光之痕跡*'+(hard?100:80))
  raid(tier+'・通關特殊','★10 神話裝備、菁英料理配方'+(hard?'、冰霜裝備':''))
  raid(tier+'・重複通關','賽季經驗*400、魔物討伐證明*'+(hard?200:100)+'、愛心代幣*'+(hard?3:2)+'、金幣*'+(hard?1100:1000))
 }
 raid('困難・重複特殊','Sol Monarch 頭飾或時裝箱（僅箱可交易一次）、銅／銀／金雕像箱（不可交易或可交易一次）、劍或光環裝飾（購入後 7 日可再交易）')
}
if(kr){
 for(const [zone,modes] of [['에이렐',['困難','非常困難']],[ka,['入門','困難','非常困難']],[sc,['非常困難']]]){
  for(const mode of modes)add(zone,mode+' · 12/28 06:00 KST 通關預告','krUpdate23','S3 秘術地下城次元鑰匙類（替換既有 S2 對應品項）*未列')
 }
}
const listedLoot=loot.filter(row=>!row.archived)
