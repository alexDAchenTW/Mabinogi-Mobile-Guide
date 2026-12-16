// TW only. Percentages in each row start at the material's own star level.
const s1Odds=[
 [10,63,19.494,5.4,1.35,0.675,0.081],
 [15,72.25,10.74825,1.275,0.6375,0.08925],
 [20,75.2,4.248,0.48,0.072],
 [50,48.5,1.425,0.075],
 [60,39.6,0.4],
 [90,10]
]
// S1 only. All 27 results for each slot match on 2026-12-16.
const slotOdds={武器:s1Odds,防具:s1Odds,飾品:s1Odds,徽章:s1Odds}
const shardOdds=[13,45,13,12,7,3,2.5,2,1.5,1]
const oddsSource='https://now.nexon.com/service/mabimobile-tw?page='
const runePage=oddsSource+'292e72c1-799d-4e87-bf90-04925a88f96c'
const chestPage=oddsSource+'aa9ebae9-baf9-4650-aca7-dbe156f89013'
const petPage=oddsSource+'258d71d5-779e-4995-9df9-b37f974656f2'
const petItems=['貓的鈴鐺項圈','兔子的雛菊花冠','浣熊的條紋圍巾','博美犬的小緞帶','小狐狸的楓葉斗篷','小熊的蜂蜜罐','幼狼的月亮墜飾','獵犬的遊戲用圓盤','貓頭鷹的小棲木','西施犬的小頭冠','倉鼠的點心袋','小熊貓的條紋緞帶']
const petLevels=['高級','稀有','菁英','史詩','傳說']
const petRates=petItems.map(()=>[45,30,20,4.7,0.3])
function petUpdate(){
 const item=Number($('#petItem').value),grade=Number($('#petGrade').value),n=$('#petN').valueAsNumber
 const rates=petRates[item],p=rates.slice(grade).reduce((a,b)=>a+b,0)
 $('#petDist').innerHTML=oddsRows(rates,i=>petLevels[i])
 const goal=petLevels[grade]+(grade===4?'':'以上')
 const result=chanceAtLeastOnce(p,n)
 $('#petResult').textContent=Number.isInteger(n)&&n>=1&&n<=1000000?
 petItems[item]+' · '+goal+'單次 '+pretty(p)+'%　｜　'+pretty(n)+' 次至少出現一次 '+(result===100&&p<100?'>99.999999%':riskLabel(result))+'　｜　鑑定費 '+pretty(n*10000)+' 金幣':'請輸入 1 至 1,000,000 的整數。'
}
function petPanel(){
 return `<section class="box odds"><h3>寵物裝備鑑定</h3>
 <div class="filters"><label>未鑑定裝備　<select id="petItem" onchange="petUpdate()">${petItems.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')}</select></label>
 <label>目標稀有度　<select id="petGrade" onchange="petUpdate()">${petLevels.map((x,i)=>'<option value="'+i+'"'+(i===4?' selected':'')+'>'+x+(i===4?'':'以上')+'</option>').join('')}</select></label>
 <label>鑑定次數　<input type="number" id="petN" min="1" max="1000000" value="10" oninput="petUpdate()"></label></div>
 <div id="petDist"></div><output id="petResult" aria-live="polite"></output>
 <p>上表為台服 ${petItems.length} 件寵物裝備逐項核對的單次鑑定機率。累積機率假設各次獨立且機率固定。每件鑑定費 1 萬金幣，另計製作或購買成本。</p>
 <a href="${petPage}" target="_blank" rel="noopener">NEXON NOW · 未鑑定寵物裝備 ↗</a>　<a href="${sources.petGuideTW}" target="_blank" rel="noopener">台服鑑定與交易規則 ↗</a></section>`
}
const chanceAtLeastOnce=(percent,trials)=>percent>=100?100:-100*Math.expm1(trials*Math.log1p(-percent/100))
const pretty=n=>Number(n.toFixed(6)).toLocaleString('zh-TW',{maximumFractionDigits:6})
const riskLabel=p=>p>99.999999&&p<100?'>99.999999%':pretty(p)+'%'
function probabilityPage(){
return heading('star','台服機率與實測')+'<p class="muted">台服 S1 · NEXON NOW 查核 2026.12.16 · 符文晉階及寵物鑑定採 12/16 維護後公告表　｜　數值可能因版本或條件改變。</p>'+
'<div class="odds-grid"><section class="box odds"><h3>賽季 1 符文晉階</h3><div class="filters"><label>部位　<select id="runeSlot" onchange="oddsUpdate()">'+Object.keys(slotOdds).map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>材料等級　<select id="starLevel" onchange="oddsUpdate()">'+s1Odds.map((r,i)=>'<option value="'+i+'" '+(i===5?'selected':'')+'>★'+(i+2)+'</option>').join('')+'</select></label></div><div id="starDist"></div><p>台服 S1 四部位已逐表核對，相同星級的分布一致，含連續晉階。其他賽季不適用。</p><a target="_blank" rel="noopener" href="'+runePage+'">NEXON NOW · 符文晉階 ↗</a></section>'+
'<section class="box odds"><h3>符文碎片寶箱</h3><div id="shardDist"></div><p>每箱期望值 <b>'+pretty(shardOdds.reduce((sum,p,i)=>sum+p*15*(i+1)/100,0))+'</b> 片。期望值是長期平均，每箱實際數量依上表分布。</p><a target="_blank" rel="noopener" href="'+chestPage+'">NEXON NOW · 符文碎片寶箱 ↗</a></section></div>'+
'<section class="box odds"><h3>至少成功一次的機率</h3><div class="filters"><label>目標　<select id="goalOdds" onchange="oddsUpdate()"><option value="weapon">所選符文晉階至 ★8</option><option value="box">單箱取得 150 片</option><option value="custom">自訂單次機率</option></select></label><label id="customLabel" hidden>單次機率 %　<input id="singleOdds" type="number" min="0" max="100" step="any" oninput="oddsUpdate()"></label><label>嘗試次數　<input id="tries" type="number" min="1" max="1000000" value="10" oninput="oddsUpdate()"></label></div><output id="oddsAnswer" aria-live="polite"></output><p>假設每次獨立且機率固定，計算 1 − (1 − p)ⁿ。符文每次從上方所選材料等級開始，不含保底、累積加成或將結果接續晉階。</p></section>'+
petPanel()+'<section class="box odds"><h3>個人掉落紀錄</h3><p>每次只計符合掉落資格的場次，成功指該場至少取得一件。請把不同版本、難度、首通和重複通關分開記錄。資料僅存於本機。</p><label>掉落項目　<select id="dropPick" onchange="sampleUpdate()">'+loot.map(([z,m,n],i)=>'<option value="'+i+'">'+z+' · '+m+' · '+n+'</option>').join('')+'</select></label><div class="filters"><label>有效場次　<input id="runsN" type="number" value="1" min="1" max="1000000"></label><label>成功場次　<input id="winsN" type="number" value="0" min="0"></label><button class="go" onclick="sampleAdd()">新增紀錄</button><button class="pill" id="undoOdds" onclick="sampleUndo()">撤銷上筆</button></div><output id="sampleAnswer" aria-live="polite"></output><small>實測比例只描述個人樣本，不代表官方掉落率。區間以 Wilson 95% 信賴區間估算，前提為同條件、獨立試驗。</small></section>'
}
function oddsRows(values,label){return values.map((p,i)=>'<div class="odds-bar"><span>'+label(i)+'</span><meter min="0" max="100" value="'+p+'"></meter><b>'+pretty(p)+'%</b></div>').join('')}
function oddsUpdate(){
 petUpdate()
 const slot=$('#runeSlot').value,i=Number($('#starLevel').value),w=slotOdds[slot][i]
 $('#starDist').innerHTML=oddsRows(w,j=>'★'+(j+i+2)+(j?'':' 維持'))
 $('#shardDist').innerHTML=oddsRows(shardOdds,j=>(j+1)*15+' 片')
 const mode=$('#goalOdds').value,n=$('#tries').valueAsNumber,p=mode==='weapon'?w.at(-1):mode==='box'?shardOdds.at(-1):$('#singleOdds').valueAsNumber
 $('#customLabel').hidden=mode!=='custom'
 let result=chanceAtLeastOnce(p,n)
 $('#oddsAnswer').textContent=Number.isInteger(n)&&n>0&&n<=1000000&&p>=0&&p<=100?(mode==='weapon'?slot+' ★'+(i+2)+' → ★8　':'')+'單次 '+pretty(p)+'%　·　'+n+' 次至少成功一次 '+(result===100&&p<100?'>99.999999%':riskLabel(result)):'請輸入 0～100% 與 1～1,000,000 次整數。'
}
function sampleKey(){
 const row=loot[Number($('#dropPick').value)]
 return 'samples-v1-'+(row.sampleId||row.slice(0,3).join('|'))
}
function sampleAdd(){
 const n=$('#runsN').valueAsNumber,k=$('#winsN').valueAsNumber
 if(!Number.isInteger(n)||n<1||n>1000000||!Number.isInteger(k)||k<0||k>n){$('#sampleAnswer').textContent='請輸入有效的整數場次，成功場次不可超過有效場次。';return}
 put(sampleKey(),[...get(sampleKey()),[n,k]]);sampleUpdate()
}
function sampleUndo(){put(sampleKey(),get(sampleKey()).slice(0,-1));sampleUpdate()}
function sampleUpdate(){
 let records=get(sampleKey()),n=0,k=0
 for(const [tries,wins] of records){n+=tries;k+=wins}
 $('#undoOdds').disabled=!n
 let p=k/n,z=1.959964,a=1+z*z/n,mid=(p+z*z/(2*n))/a,margin=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/a
 $('#sampleAnswer').textContent=n?'累計 '+k+' / '+n+' 場　·　實測 '+(100*p).toFixed(2)+'%　·　95% 區間 '+(100*Math.max(0,mid-margin)).toFixed(2)+'% ～ '+(100*Math.min(1,mid+margin)).toFixed(2)+'%':'尚無紀錄。未公布的機率不以 0% 代替。'
}
