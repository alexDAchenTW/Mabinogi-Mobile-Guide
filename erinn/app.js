const region=kr?'韓服':'台服'
const $=s=>document.querySelector(s),main=$('#atlas'),dialog=$('#reading')
const paths={book:'M12 21Q7 17 2 18V5Q7 4 12 8Q17 4 22 5V18Q17 17 12 21V8M5 2L12 5L19 2',mark:'M5 3H19V22L12 17L5 22Z',search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',star:'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9ZM20 2V6M18 4H22',news:'M4 4H20V20H4ZM8 8H16M8 12H16M8 16H12M1 8V18Q1 20 4 20',tool:'M12 2A10 10 0 1 1 11.99 2M17 7L14 14L7 17L10 10Z'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('i[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i))
const get=k=>JSON.parse(localStorage.getItem((kr?'erinn-':'erinn-tw-')+k)||'[]'),put=(k,v)=>localStorage.setItem((kr?'erinn-':'erinn-tw-')+k,JSON.stringify(v))
$('nav a[href="#news"]').textContent=region+'情報'
const sections={guide:'職業配裝',catalog:'符文圖鑑',compare:'配裝比較',craft:'製作配方',materials:'素材反查',shops:'NPC 商店',tracker:'個人追蹤',sources:'資料來源'}
$('#region').innerHTML='<div class="wrap"><strong>'+region+(kr?'限定 · 韓國時間':' S1 · 台灣時間')+'</strong>'+Object.entries(sections).map(([id,name])=>'<a href="'+(kr?'./':'')+'#'+id+'">'+name+'</a>').join('')+'<a class="switch" href="'+(kr?'./':'?kr#news')+'">'+(kr?'返回台服':'韓服專區')+' ⇄</a></div>'
function highlightSection(p){
 document.querySelectorAll('nav a,#region a').forEach(a=>{const on=a.hash==='#'+p&&!a.classList.contains('switch');a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 document.title=(sections[p]||'瑪奇 Mobile '+region+'攻略')+'｜愛爾琳手札'
}
function globalResults(q){
 const {classes,runes}=JSON.parse($('#data').textContent),{recipes,trades}=JSON.parse($('#life-data').textContent)
 const match=(...a)=>a.some(v=>String(v||'').toLowerCase().includes(q.toLowerCase()))
 const hits=[
 ['guide',classes.filter(c=>match(c.name,c.kr,...(c.aliases||[])))],
 ['catalog',runes.filter(r=>match(r.name,r.cls,r.kr,r.effect))],
 ['craft',recipes.filter(r=>match(r.name))],
 ['materials',recipes.filter(r=>r.materials.some(m=>match(m.name)))],
 ['shops',trades.filter(t=>match(t.name,t.npc,t.region,...t.cost.map(c=>c.name)))]]
 const block=document.createElement('div');block.className='global-hits'
 for(const [v,items] of hits)if(items.length){const link=document.createElement('a');link.className='pill';link.href='#'+v+'/'+encodeURIComponent(q);link.textContent=sections[v]+' · '+items.length+' →';block.append(link)}
 if(block.children.length)$('#list').before(block)
}
document.title='愛爾琳手札｜瑪奇 Mobile '+region+'攻略'
let saved=get('saved'),cat='全部',query=''
function mark(i){return '<button aria-label="切換收藏" aria-pressed="'+saved.includes(i)+'" data-mark="'+i+'" class="bookmark '+(saved.includes(i)?'marked':'')+'" onclick="toggle('+i+')">'+icon('mark')+'</button>'}
function toggle(i){saved=saved.includes(i)?saved.filter(x=>x!==i):[...saved,i];put('saved',saved);document.querySelectorAll('[data-mark="'+i+'"]').forEach(b=>b.outerHTML=mark(i));if(location.hash==='#saved')list()}
const heading=(i,t,l='',a='查看更多')=>'<div class="line"><h2>'+icon(i)+t+'</h2>'+(l?'<a href="#'+l+'">'+a+'　→</a>':'')+'</div>'
const form='<form class="search" onsubmit="event.preventDefault();search(this.q.value)">'+icon('search')+'<input name="q" type="search" aria-label="搜尋攻略" placeholder="搜尋職業、符文、副本或素材…" autocomplete="off"><button class="go">搜尋</button></form>'
function search(s){const target='#guides/'+encodeURIComponent(s.trim());if(location.hash===target)render();else location.hash=target}
function feed(n){return '<div class="box feed">'+news.map(([d,c,t],i)=>({d,c,t,i})).sort((a,b)=>b.d.localeCompare(a.d)||b.i-a.i).slice(0,n).map(({d,c,t,i})=>'<button class="item" onclick="read('+(100+i)+')"><time>'+d+'</time><span class="tag t'+c+'">'+c+'</span><strong>'+t+'</strong><span>›</span></button>').join('')+'</div>'}
function read(i,sourceId){let [c,t,s,k,...ps]=i>=100?news[i-100]:rows[i]
$('#reading article').innerHTML='<span class="tag">'+(i>=100?''+region+'情報 · 2026.'+c+' · '+t:c)+'</span> '+mark(i)+'<h2>'+(i>=100?s:t)+'</h2>' +(!kr&&(k.includes('growth16')||k.includes('mageBuild'))?'<a class="pill" href="#tables/darkmage" onclick="this.closest(&quot;dialog&quot;).close()">七星過渡配裝與八星替換表 →</a>':'')+(!kr&&k.startsWith('catGift ')?'<a class="pill" href="#tables" onclick="dialog.close()">已截止・活動紀錄 →</a>':'')+(!kr&&k==='update16 newYearCopy'?'<a class="pill" href="#tables" onclick="dialog.close()">新年任務獎勵表 →</a>':'')+(!kr&&k==='twMaint23 twMaintCopy23'?handbook.twMaintenance()+'<a class="pill" href="#tables" onclick="dialog.close()">深淵獎勵與友情袋規則 →</a>':'')+(!kr&&k==='house16 houseCopy'?handbook.houseShop():'')+(!kr&&/^(cake23|xmas23|packs23) /.test(k)?handbook.winter23(k.split(' ')[0]):'')+(!kr&&k==='passDec'?passPanel():'')+(kr&&i>=100?handbook.readers(k,sourceId)+'<h3>公告摘要</h3>':'')+ps.map(p=>{let [a,b]=p.split('｜');return b?'<h3>'+a+'</h3><p>'+b+'</p>':'<p>'+a+'</p>'}).join('')+(kr&&i>=100?handbook.bilingual(k):'')+'<h3>資料來源</h3>'+k.split(' ').map(x=>link(x)).join('')+'<small>'+(kr&&i>=100?'2026.12.24':(!kr&&c==='12.23')||['twMaint23 twMaintCopy23','petGuideTW patch'].includes(k)?'2026.12.23':k==='house16 houseCopy'||k==='update16 newYearCopy'?'2026.12.22':k.includes('mageBuild')?'2026.12.21 整理，沿用 12/16～12/20 既有來源':(kr?i>=100||k==='oq3 n45':['update16','catGift catCopy','returnGift returnCopy'].includes(k))?'2026.12.21':!kr&&i===6?'2026.12.19':!kr&&[16,17,18].includes(i)?'2026.12.18':k.includes('krMaint17')||k.includes('krGift17')||(kr?[113,115]:[4,13,14,15,117,118,119]).includes(i)?'2026.12.17':(kr?[111,112]:[1,4,8,9,12,100,101,106,107,108,109,110,111,112,113,114,115,116]).includes(i)?'2026.12.16':(kr?[103,110]:[1,2,4,7,9,10,11,12,100,107]).includes(i)?'2026.12.15':'2026.12.14')+' 查核 · '+(kr?'韓服日期以 KST 為準':k.split(' ').every(key=>sources[key]?.startsWith('https://tw.nexon.com/'))?'台服官方資料':'台服社群細節尚未逐項經官方確認')+'，以實裝公告為準。</small>'
dialog.showModal();dialog.scrollTop=0}
function link(k){let u=sources[k];return '<a target="_blank" rel="noopener" href="'+u+'">'+(u.includes('tw.nexon')||u.includes('forum.nexon.com/mabinogimobiletw/')?'台灣 NEXON':u.includes('nexon.com')?'韓國 NEXON':u.includes('gamer.com')?'巴哈姆特':'台服社群 Wiki')+' · '+u.split('/').filter(Boolean).slice(-2).join(' / ')+' ↗</a>'}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function filter(c){cat=c;list()}
function list(){
const only=location.hash==='#saved'
let ids=only?saved:rows.map((_,i)=>i).concat(query?news.map((_,i)=>100+i):[])
const norm=s=>s.toLowerCase().replace(/\s/g,'').replaceAll('台','臺')
ids=ids.filter(i=>{let a=i>=100?news[i-100]:rows[i];return a&&(cat==='全部'||cat===a[0])&&query.split(/\s+/).every(w=>norm(a.join(' ')).includes(norm(w)))})
$('#list').innerHTML=(only?'':'<div class="filters">'+['全部',...new Set(rows.map(a=>a[0]))].map(c=>'<button class="pill '+(cat===c?'active':'')+'" onclick="filter(this.textContent)">'+c+'</button>').join('')+'</div>')+'<p class="muted">'+ids.length+' 筆'+(only?' · 收藏保存在此瀏覽器':'')+'</p><div class="box">'+(ids.map(i=>{let [a,b,c]=i>=100?[''+region+'情報',news[i-100][2],news[i-100][0]]:rows[i];return '<div class="entry"><button class="item" onclick="read('+i+')"><span class="tag">'+a+'</span><strong>'+b+'<small>'+c+'</small></strong></button>'+mark(i)+'</div>'}).join('')||'<p>'+(only?'點攻略或情報旁的書籤，即可在這裡閱讀。':'攻略文章沒有符合項目，可查看上方圖鑑結果或改用較短關鍵字。')+' <a href="#guides">查看全部攻略 →</a></p>')+'</div>'}
function render(){
dialog.close();let [p,q]=location.hash.slice(1).split('/');p=p||'home';cat='全部';query='';try{query=decodeURIComponent(q||'')}catch{}
highlightSection(p)
const book=$('#codexBook'),isBook=Object.hasOwn(sections,p)
if($('#detail').open)$('#detail').close()
book.hidden=!isBook;main.hidden=isBook
if(isBook){main.innerHTML='';$('#bookTitle').textContent=sections[p];window.showCollection(p,query);scrollTo(0,0);return}

let content=''
if(p==='guides'||p==='saved')content=heading(p==='saved'?'mark':'book',p==='saved'?'我的收藏':'攻略圖鑑')+(p==='saved'?'':form)+'<div id="list"></div>'
else if(p==='tables')content=!kr&&q==='darkmage'?handbook.magePage():handbook.page()
else if(p==='purple')content=tracker()
else if(p==='chance'&&!kr)content=probabilityPage()
else if(p==='loot')content=lootPage()
else if(p==='news')content=heading('news',''+region+'情報')+'<p>'+(kr?'韓服公告 · 韓國時間快 1 小時。':'台服 S1 活動與公告 · 日期為活動、預定更新或攻略日期。')+'預告以正式公告為準。</p>'+feed(news.length)+ '<p>'+link('p2')+'　'+link('t0')+'</p>'
else if(p==='tools')content=toolsPage()
else content='<section class="hero"><div class="wrap"><div class="eyebrow">MABINOGI MOBILE · '+(kr?'KR':'TW')+'</div><h1>愛爾琳冒險指南</h1>'+form+'<div class="hot">熱門搜尋 <a href="./#purple" style="background:#684888;color:white;padding:4px 11px;border-radius:24px">紫洞</a>'+'<a class="chance-hot" href="#tables">'+(kr?'韓服數據與機率':'玩家表格')+'</a>'+(kr?'':'<a class="chance-hot" href="#tables/darkmage">暗黑術士・七星過渡</a><a class="chance-hot" href="#chance">機率試算</a>')+(kr?['倫達深淵','符文','茉莉','住宅']:['巴里深淵','符文','茉莉']).map(t=>'<button onclick="search(this.textContent)">'+t+'</button>').join('')+'</div></div></section><div class="wrap"><div class="grid"><section>'+heading('star','精選攻略','guides','全部攻略')+'<div class="posters">'+rows.slice(0,3).map(([c,t,s],i)=>'<div class="poster" style="--art:url(erinn/'+i+'.webp)"><button onclick="read('+i+')"><em>'+c+'</em><b>'+t+'</b><small>'+s+'</small></button>'+mark(i)+'</div>').join('')+'</div></section><aside>'+heading('news',''+region+'情報','news')+feed(5)+'</aside></div>'+heading('tool','冒險工具','tools','全部工具')+'<div class="box">'+names.map((n,i)=>'<a class="item" href="#tools/'+i+'"><strong>'+n+'</strong>→</a>').join('')+'</div></div>'
main.innerHTML=p==='home'?content:'<div class="wrap page">'+content+'</div>'
if(p==='tables'){if(kr)handbook.filter();else if(q!=='darkmage')handbook.twRates()}
if(['news','chance','tools','guides'].includes(p))main.querySelector('.page .line')?.insertAdjacentHTML('afterend',handbook.nav())
if(main.querySelector('#list')){if($('.search'))$('.search').q.value=query;list()}
if(p==='guides'&&query){
if(!kr)globalResults(query);let matches=listedLoot.filter(r=>query.toLowerCase().split(/\s+/).every(x=>r.join(' ').toLowerCase().includes(x)))
if(matches.length){let a=document.createElement('a');a.className='item';a.href='#loot/find/'+encodeURIComponent(query);a.textContent='查看「'+query+'」的 '+matches.length+' 筆掉落紀錄 →';$('#list').before(a)}
if(!kr&&/機率|晉階|掉率|寶箱/.test(query))$('#list').insertAdjacentHTML('beforebegin','<a class="pill" href="#chance">台服機率與實測 →</a>');if(query.includes('紫洞'))$('#list').insertAdjacentHTML('beforebegin','<a class="pill" href="#purple">紫洞追蹤 →</a>')
}
if(p==='loot'&&query==='find'){try{$('#find').value=decodeURIComponent(location.hash.split('/')[2])}catch{}results()}
else if(p==='loot'){$('#zone').value=query||'';results()}
if(p==='purple')tick(true)
if(p==='chance'&&!kr){if(loot[+q])$('#dropPick').value=String(+q);oddsUpdate();sampleUpdate();if(q)$('#dropPick').scrollIntoView({block:'center'})}
if(p==='tools'){if(!kr)main.querySelector('.page .line').insertAdjacentHTML('afterend','<a class="item box" href="#chance"><strong>機率表、晉階試算與個人掉落紀錄</strong>→</a>');let d=main.querySelectorAll('details')[Number(q)||0];if(d)d.open=true;calc()}
scrollTo(0,0)
if(kr&&p==='news'&&/^\d+$/.test(q||'')){
 const idx=news.findIndex(row=>sources[row[3].split(' ')[0]]?.endsWith('/'+q))
 const match=idx>=0?idx:news.findIndex(row=>row[3].split(' ').some(key=>sources[key]?.endsWith('/'+q)))
 if(match>=0)read(100+match,q)
}
}
const names=kr?['第三季改版待辦清單','茉莉化石兌換試算','住宅購屋試算','MML 聲部字數檢查']:['每日與每週清單','茉莉魔石兌換試算','MML 聲部字數檢查']
const tasks=['已截止 · 12/16 22:59 前完成龍之血事前登錄','已截止 · 12/16 22:59 前完成倫達排名、秘密自警團任務及 S2 成就領獎','12/17 維護後核對符文分解與無主戰利品箱內容','已截止 · 12/21 04:59 前完成白色魅魔與舊區地獄成就','12/21 05:00 後先挑戰倫達新區，再安排舊區','12/28 05:00 後至官廳找艾文領新區結算','2027/01/14 04:59 前向西蒙兌換鏡片']
const num=(id,l)=>'<label>'+l+'　<input type="number" min="0" value="0" id="'+id+'"></label>'
function periodKey(weekly){
const d=new Date(Date.now()+7200000)
if(weekly)d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7)
return (weekly?'week':'day')+d.toISOString().slice(0,10)
}
function checklist(){
return [['每日',['檢查登入與限時活動','確認魔族貢品和深層地下城','週幾地下城','檢查 06:00、18:00 兼職']],['每週',['巴里深淵第一區','巴里深淵第二區','巴里深淵第三區','格里斯貝恩','白魅魔','野外首領','公會定期委託','週日地下城額外箱']]].map(([n,a],i)=>'<h3>'+n+' · '+(i?'週一':'每天')+' 06:00 重置</h3>'+a.map((t,j)=>'<label><input type="checkbox" data-period="'+periodKey(i)+'" value="'+j+'" '+(get(periodKey(i)).includes(j)?'checked':'')+'> '+t+'</label>').join('')).join('')+'<output></output>'+link('v4')
}
function toolsPage(){let parts=['<p>韓服第三季時程，以下已換算台灣時間。勾選紀錄保存在本機。</p>'+tasks.map((s,i)=>'<label><input type="checkbox" '+(get('tasks').includes(i)?'checked':'')+'> '+s+'</label>').join('')+'<output></output>'+link('n45')+'　'+link('n49'),
'<p>採 6/25 韓服深海化石價格，不含第三季新商品。</p>'+num('have','已有化石')+'<select id="cost" aria-label="商品">'+['武器符文壺 · 900','防具符文壺 · 900','飾品符文壺 · 600','飾品碎片 50 個 · 240','一般許願壺 · 10','變異深淵化石 · 1'].map((s,i)=>'<option value="'+[900,900,600,240,10,1][i]+'">'+s+'</option>').join('')+'</select>'+num('qty','購買份數')+'<output></output>'+link('oq5'),
num('gold','持有金幣')+num('score','裝潢分數')+'<output></output>'+link('oq1'),
'<p>韓服每聲部上限 2,400 字元，含空白及換行。僅計字數，未驗證 MML 語法。</p>'+Array.from({length:6},(_,i)=>'<label>聲部 '+(i+1)+'<textarea rows="2"></textarea><small></small></label>').join('')+link('ob3')]
if(!kr){parts[0]=checklist();parts[1]='<p>台服巴里深淵 · 社群參考價，兌換前請核對遊戲內價格與限購數量。</p>'+num('have','已有魔石')+'<select id="cost" aria-label="商品"><option value="900">武器符文壺 · 900</option><option value="600">防具符文壺 · 600</option><option value="900">飾品符文壺 · 900</option><option value="10">巴里許願壺 · 10</option></select>'+num('qty','購買份數')+'<output></output>'+link('v1');parts.splice(2,1);parts[2]=parts[2].replace('韓服每聲部上限 2,400 字元','以韓服每聲部 2,400 字元為參考，台服上限未確認')}
return heading('tool','冒險工具')+'<section oninput="calc()">'+parts.map((s,i)=>'<details><summary>'+names[i]+'</summary>'+s+'</details>').join('')+'</section>'}
function calc(){let out=main.querySelectorAll('output'),done=Array.from(main.querySelectorAll('input[type=checkbox]')).flatMap((e,i)=>e.checked?[i]:[]);if(kr)put('tasks',done);else for(let k of new Set(Array.from(document.querySelectorAll('[data-period]'),e=>e.dataset.period)))put(k,Array.from(document.querySelectorAll('[data-period="'+k+'"]:checked'),e=>Number(e.value)));out[0].textContent='已完成 '+done.length+' / '+main.querySelectorAll('input[type=checkbox]').length
let v=id=>Math.max(0,Math.floor(+$('#'+id).value||0)),f=n=>n.toLocaleString('zh-TW'),need=v('qty')*v('cost')
out[1].textContent='共需 '+f(need)+' 枚，尚缺 '+f(Math.max(0,need-v('have')))+' 枚。現有資源可換 '+f(Math.floor(v('have')/v('cost')))+' 份。'
if(kr)out[2].innerHTML=['小型','中型','大型','特大一般','特大擴張'].map((s,i)=>{let g=Math.max(0,[10000,50000,2000000,4000000,15000000][i]-v('gold')),d=Math.max(0,[0,650,3800,8500,8500][i]-v('score'));return s+'　'+(g+d?'尚缺 '+f(g)+' 金幣、'+f(d)+' 分':'已達金幣與分數門檻')}).join('<br>')
main.querySelectorAll('textarea').forEach(e=>{let n=Array.from(e.value).length;e.nextSibling.textContent=n+' / 2,400'+(n>2400?'　超出 '+(n-2400)+' 字':'')})}
let dayKey=periodKey(0)
setInterval(()=>{if(dayKey!==periodKey(0)){dayKey=periodKey(0);if(!kr&&location.hash.startsWith('#tools')){main.querySelector('details').innerHTML='<summary>'+names[0]+'</summary>'+checklist();calc()}}},15000)
onhashchange=render;render()
