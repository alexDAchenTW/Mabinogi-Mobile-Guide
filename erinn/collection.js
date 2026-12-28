// Apply the TW S1 recipe only to the exact pre-update ingredients.
function readTaiwanLife(){
 const db=JSON.parse(document.getElementById('life-data').textContent)
 const recipe=db.recipes.find(r=>r.id==='r56'&&r.name==='增幅蘑菇汁液')
 const m=recipe?.materials
 if(m?.length===2&&m[0].name==='增幅蘑菇孢子'&&m[0].qty===10&&m[1].name==='咻咻蘑菇汁液'&&m[1].qty===10){
  m[1]={name:'裝水的瓶子',qty:1}
  recipe.source='https://tw.nexon.com/mabinogimobile/home/news/update/3586805'
 }
 return db
}
(function(){

'use strict';const D=JSON.parse(document.getElementById('data').textContent), C=D.classes,R=D.runes,byId=new Map(R.map(r=>[r.id,r])), $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); const key='erinn-s1-guide-v1';let saved={owned:{},custom:{}};try{const a=JSON.parse(localStorage.getItem(key)||'null');if(a&&typeof a==='object'){saved.owned=a.owned||{};saved.custom=a.custom||{}}}catch(e){}let active=C.findIndex(c=>c.name==='樂師'),bi=0,editing=false,view='guide';const notify=t=>{const el=$('#toast');el.textContent=t;el.hidden=false;clearTimeout(notify.timer);notify.timer=setTimeout(()=>el.hidden=true,2300)};function persist(){try{localStorage.setItem(key,JSON.stringify(saved))}catch(e){notify('瀏覽器未允許本機儲存；請匯出資料。')}}
function getSlots(cl,b){return [{label:'武器',type:'武器',name:b.w},...b.a.map((name,i)=>({label:'防具 '+(i+1),type:'防具',name})),...b.acc.map((name,i)=>({label:'飾品 '+(i+1),type:'飾品',name})),{label:'徽章',type:'徽章',name:b.e}].map(s=>({...s,id:(s.type==='飾品'?cl.name:s.type)+'|'+s.name}))}function current(){let cl=C[active],base=cl.builds[bi];return {cl,base,b:saved.custom[cl.name+'|'+bi]||base}}function badgeIcon(t){return ({武器:'◇',防具:'△',飾品:'◈',徽章:'⬡'})[t]}
function updateView(v,routed=false){if(!routed && location.hash.split('/')[0]!=='#'+v){history.pushState(null,'','#'+v);window.highlightSection(v);window.scrollTo(0,0)}view=v;$$('.view').forEach(e=>e.classList.toggle('hide',e.id!==v));$$('.nav button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.view===v));if(v==='catalog')renderCatalog();if(v==='compare')renderCompare();if(v==='guide')renderBuild();if(window.renderLife)window.renderLife(v)}
function renderClasses(){const q=$('#classSearch').value.trim().toLowerCase();let out='';for(const g of [...new Set(C.map(c=>c.group))]){const matching=C.map((cl,i)=>({cl,i})).filter(({cl})=>cl.group===g&&([cl.name,cl.kr,...(cl.aliases||[])].join(' ')).toLowerCase().includes(q));if(!matching.length)continue;out+=`<div class="family"><div class="family-label">${esc(g)}</div>${matching.map(({cl,i})=>`<button class="classBtn" data-class="${i}" aria-pressed="${i===active}"><span>${esc(cl.name)}</span>${cl.focus?'<span class="dot">重點</span>':''}</button>`).join('')}</div>`}$('#classList').innerHTML=out||'<p class="muted">沒有符合的職業。</p>'}
function runeBtn(id,name){return `<button class="rune-link" data-rune="${esc(id)}">${esc(name)}</button>`}
function sevenPanel(cl,b){
 const db=D.seven;if(!db)return '';
 const spec=db.classes[cl.name];if(!spec)return '';
 const [mode,desc]=spec,keep='保留現裝，七星名稱／效果待核對',conditional='確認觸發條件才換';
 const choose=mode==='break'||b.w==='破壞者+'?'break':mode;
 const heal=choose==='heal';
 const arm=heal?[keep,keep,keep,keep,keep]:choose==='break'?['鉤爪','粉碎','武術家','毀滅',keep]:choose==='charge'?['執念','武術家','毀滅',keep,keep]:['武術家','毀滅',keep,keep,keep];
 const names=[heal?keep:choose==='break'?'破壞者':'劍舞',...arm,...b.acc.map(n=>'保留對應技能效果（'+n+' 為八星目標，七星待核對）'),heal?keep:choose==='break'?'追蹤者':keep];
 if(cl.name==='暗黑術士'&&b.acc.includes('地獄+'))names[7]='地獄';
 const labels=['武器','防具 1','防具 2','防具 3','防具 4','防具 5','飾品 1','飾品 2','飾品 3','徽章'];
 const targetNames=[b.w,...b.a,...b.acc,b.e];
 return '<section class="section" id="sevenGuide"><div class="topline"><h2>★7 史詩過渡與 ★8 替換</h2><span class="pill">台服 S1 · 候選</span></div><p class="notice">'+esc(db.status)+'</p><p>'+esc(desc)+'</p><div class="tablewrap"><table class="life-table"><thead><tr><th>部位</th><th>七星建議／保留項</th><th>已保存的七星效果</th><th>八星目標</th></tr></thead><tbody>'+labels.map((l,i)=>'<tr><td>'+l+'</td><td>'+esc(names[i])+'</td><td>'+esc(db.runes[names[i]]||'未確認，不套用八星數值')+'</td><td>'+esc(targetNames[i])+'</td></tr>').join('')+'</tbody></table></div><p class="muted">防具順序為候選槽位，不代表固定部位。七星候選與八星目標不是必然一對一晉階；若效果或生存下降，先保留原裝。武術家與毀滅僅在絕招使用頻率足夠時考慮；追蹤者須無防備觸發。</p>'+(cl.name==='暗黑術士'?'<p>成長支援：★4 束縛或墮落（20級）、★5 深淵（25級）、★5 狂氣（30級）。不是七星獎勵。玩家建議地獄＋與狂氣＋分開搭配。</p><a href="#tables/darkmage">查看暗黑術士詳細過渡與取得方式 →</a>':'')+'<p><a href="'+esc(db.source)+'" target="_blank" rel="noopener">七星圖鑑來源（站內最後保存 2026/12/21）</a> · <a href="https://mabinogimobile.nipponhashi.com/guides/darkmage-tw-s1-build-1216/" target="_blank" rel="noopener">暗黑術士玩家攻略</a></p></section>';
}
function renderBuild(){const {cl,base,b}=current(),slots=getSlots(cl,b),owned=slots.filter(s=>saved.owned[s.id]).length;$('#buildPanel').innerHTML=`<div class="topline"><div><h2>${esc(cl.name)}<span class="korean">${esc(cl.kr)}</span></h2><p class="muted">${esc(cl.desc)}</p></div><span class="pill">${cl.name==='暗黑術士'?'台服 S1 玩家候選':cl.focus?'四職業重點研究':'歷史 S1 配裝候選'}</span></div><div class="notice">${cl.name==='暗黑術士'?'飾品參考站內保存的台服玩家攻略；武器、防具與徽章包含機制推導候選，五種飾品名稱及星級尚待遊戲圖鑑核對。':cl.focus?'完整配置為四職業機制分析及韓服歷史 S1 參考。':'飾品參考韓服歷史 S1 調查；武器、防具及徽章為機制推導候選，尚未完成台服逐項驗證。'} 非台服實測最佳解。</div><div class="tabs">${cl.builds.map((x,i)=>`<button data-build="${i}" aria-pressed="${bi===i}">${esc(x.name)}</button>`).join('')}</div><div class="build-title">${esc(base.name)}${b!==base?' · 自訂配置':''}</div><div class="build-meta"><span class="pill">技能特化 ${esc(b.skill)}</span><span class="pill">已取得 ${owned}/10</span><span class="pill">${cl.name==='暗黑術士'?'八星目標候選':'八星傳說'}</span></div><p class="muted" style="margin-bottom:14px">${esc(b.why)}</p><div class="slot-grid">${slots.map((s,i)=>`<div class="slot" data-type="${s.type}"><div class="slot-type">${esc(s.label)}</div><span class="slot-icon" aria-hidden="true">${badgeIcon(s.type)}</span>${runeBtn(s.id,s.name)}${editing?`<select class="field" aria-label="修改${s.label}" data-slot="${i}">${R.filter(r=>r.type===s.type&&(r.type!=='飾品'||r.cls===cl.name)).map(r=>`<option value="${esc(r.name)}" ${r.name===s.name?'selected':''}>${esc(r.name)}</option>`).join('')}</select>`:''}<label class="own"><input type="checkbox" data-owned="${esc(s.id)}" ${saved.owned[s.id]?'checked':''}>已取得</label></div>`).join('')}</div><div class="actions"><button class="primary" id="editBuild">${editing?'完成編輯':'自訂配裝'}</button><button id="resetBuild">還原推薦</button><button id="copyBuild">複製配裝</button><button id="printBuild">列印</button></div><p class="muted" style="font-size:12px;margin-top:14px">防具欄為符文槽位規劃，不代表特定實體防具名稱或材質；技能特化數字沿用歷史攻略編號。</p>`;
$('#buildPanel').insertAdjacentHTML('beforeend',sevenPanel(cl,b));
$('#accessoryPanel').innerHTML=`<div class="topline"><div><h2>職業飾品圖鑑</h2><p class="muted">${esc(cl.name)} ${cl.acc.length} 種${cl.name==='暗黑術士'?'玩家攻略候選（非完整八星圖鑑）':'八星符文'} · 點選查看效果</p></div></div><div class="catalog-grid section">${cl.acc.map(n=>runeCard(byId.get(cl.name+'|'+n),b.acc.includes(n))).join('')}</div>`;renderClasses()}
function runeCard(r,recommended=false){return `<div class="rune-card"><div class="cardtop"><span class="slot-icon">${badgeIcon(r.type)}</span><span class="pill">${recommended?'本配置':r.type}</span></div><div style="margin-top:8px">${runeBtn(r.id,r.name)}</div><small>${esc(r.kr||r.cls||'通用')}${r.skill?' · 技能 '+r.skill:''}</small><p>${esc(r.effect||'詳細效果待核對。')}</p><small>${r.effectPartial?'部分資料／待核對':r.effectSource?'繁中 S1 圖鑑參考':r.effect?'韓服 S1 參考':'效果待核對'}</small><div class="collection-line"><small>${r.provisional?'星級待核對':'★8'}</small><label><input type="checkbox" data-owned="${esc(r.id)}" ${saved.owned[r.id]?'checked':''}>已取得</label></div></div>`}
function renderCatalog(){let q=$('#query').value.trim().toLowerCase(),t=$('#type').value,cl=$('#catalogClass').value,o=$('#ownership').value;const matches=R.filter(r=>(!t||t===r.type)&&(!cl||!r.cls||r.cls===cl)&&(!q||[r.name,r.kr,r.effect,r.cls,r.skill?'技能 '+r.skill:'',r.effectStatus].join(' ').toLowerCase().includes(q))&&(!o||(o==='owned'?saved.owned[r.id]:!saved.owned[r.id])));$('#catalogGrid').innerHTML=matches.map(r=>runeCard(r)).join('')||'<p class="muted">沒有符合條件的符文。</p>';$('#resultCount').textContent=`顯示 ${matches.length} / ${R.length} 種符文` ;let n=R.filter(r=>saved.owned[r.id]).length;$('#ownedCount').textContent=`已取得 ${n} / ${R.length}`;$('#ownedBar').style.width=(n/R.length*100)+'%'}
function detail(id){const r=byId.get(id);if(!r)return;$('#detailName').textContent=r.name;$('#detailType').textContent=(r.provisional?'星級待核對 ':'★8 ')+r.type+'符文';$('#detailKr').textContent=r.kr?'韓文原名：'+r.kr:(r.cls||'通用符文')+'｜韓文對照待核對';$('#detailEffect').textContent=(r.skill?'技能 '+r.skill+'｜':'')+(r.effect||'截圖只顯示名稱與星級；詳細效果尚未核對。');$('#detailStatus').textContent=r.provisional?'台服玩家攻略候選；非遊戲圖鑑確認。'+r.effectStatus:r.effectPartial?'名稱：台服圖鑑截圖；'+r.effectStatus+'。資料來源如下，請以遊戲內說明為準。':r.effectSource?'名稱：台服圖鑑截圖；效果：繁中第三方 S1 八星資料摘要（2026-12-10 核對）。非 NEXON 官方逐項驗證，實際數值、技能改版與開放狀態以客戶端為準。':r.effect?'名稱：台服圖鑑；功能：歷史韓服 S1 效果摘要，待台服核對。':'名稱已由台服圖鑑收錄，未提供推測的功能或數值。';$('#detailSource').hidden=!r.effectSource;const sourceLink=$('#detailSource a');if(sourceLink)sourceLink.href=r.effectSource||'https://starmoon.game-db.tw/game-data/runes/s1/';let hits=C.flatMap(cl=>cl.builds.filter(b=>getSlots(cl,b).some(s=>s.id===id)).map(b=>cl.name+' · '+b.name));$('#detailBuilds').textContent=hits.length?hits.join('、'):'目前沒有收錄的推薦配置。';$('#detail').showModal()}
const compareDefaults=['樂師','大劍戰士','戰士','冰霜術士'].map(n=>C.findIndex(c=>c.name===n)+'|0');function initCompare(){let all=C.flatMap((cl,i)=>cl.builds.map((b,j)=>({v:i+'|'+j,label:cl.name+'｜'+b.name})));$('#compareSelect').innerHTML=compareDefaults.map((v,i)=>`<select class="field" aria-label="比較配置 ${i+1}">${all.map(o=>`<option value="${o.v}" ${o.v===v?'selected':''}>${esc(o.label)}</option>`).join('')}</select>`).join('')}
function renderCompare(){let picks=$$('#compareSelect select').map(s=>{let [i,j]=s.value.split('|').map(Number);return {cl:C[i],b:C[i].builds[j]}}),ss=picks.map(p=>getSlots(p.cl,p.b));let html='<thead><tr><th>部位</th>'+picks.map(p=>`<th>${esc(p.cl.name)}<br>${esc(p.b.name)}</th>`).join('')+'</tr></thead><tbody>';for(let i=0;i<10;i++)html+=`<tr><td>${ss[0][i].label}</td>${ss.map(s=>`<td>${runeBtn(s[i].id,s[i].name)}</td>`).join('')}</tr>`;html+='</tbody>';$('#compareTable').innerHTML=html;let count={};ss.forEach(a=>a.filter(s=>s.type!=='飾品').forEach(s=>count[s.id]=(count[s.id]||0)+1));$('#shared').textContent='重複出現的武器、防具、徽章：'+(Object.entries(count).filter(([k,n])=>n>1).sort((a,b)=>b[1]-a[1]).map(([k,n])=>byId.get(k).name+'（'+n+' 套）').join('、')||'無')+'。此為符文共用方向，不代表實體裝備可跨職業共用。'}
function dl(filename,data){const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}async function copyText(s){try{await navigator.clipboard.writeText(s);notify('已複製配裝')}catch(e){const a=document.createElement('textarea');a.value=s;document.body.appendChild(a);a.select();try{document.execCommand('copy');notify('已複製配裝')}catch(e){notify('複製失敗，請手動選取。')}a.remove()}}
document.addEventListener('click',e=>{if(!e.target.closest('#codexBook'))return;const b=e.target.closest('button');if(!b)return;if(b.dataset.view)updateView(b.dataset.view);if(b.dataset.class!==undefined){active=+b.dataset.class;bi=0;editing=false;renderBuild()}if(b.dataset.build!==undefined){bi=+b.dataset.build;editing=false;renderBuild()}if(b.dataset.rune)detail(b.dataset.rune);switch(b.id){case'editBuild':editing=!editing;renderBuild();break;case'resetBuild':delete saved.custom[C[active].name+'|'+bi];editing=false;persist();renderBuild();notify('已還原推薦');break;case'copyBuild':{let {cl,b}=current();copyText([cl.name+'｜'+b.name,...getSlots(cl,b).map(s=>s.label+'：'+s.name),'技能特化：'+b.skill,'歷史 S1 參考配置'].join('\n'));break}case'printBuild':window.print();break;case'closeDialog':$('#detail').close();break;case'exportOwned':dl('erinn-s1-collection.json',{owned:saved.owned});break;case'exportAll':dl('erinn-s1-data.json',saved);break;case'importBtn':$('#importFile').click();break}});
document.addEventListener('change',e=>{let t=e.target;if(t.dataset.owned){if(t.checked)saved.owned[t.dataset.owned]=true;else delete saved.owned[t.dataset.owned];persist();if(view==='catalog')renderCatalog();else if(view==='guide')renderBuild();return}if(t.dataset.slot!==undefined){let {cl,b}=current(),n=+t.dataset.slot,copy=JSON.parse(JSON.stringify(b));if(n===0)copy.w=t.value;else if(n<6)copy.a[n-1]=t.value;else if(n<9)copy.acc[n-6]=t.value;else copy.e=t.value;if(new Set(copy.a).size<5||new Set(copy.acc).size<3){notify('同類槽位不可重複選擇同一符文');renderBuild();return}saved.custom[cl.name+'|'+bi]=copy;persist();renderBuild();return}if(['type','catalogClass','ownership'].includes(t.id))renderCatalog();if(t.closest('#compareSelect'))renderCompare()});$('#classSearch').addEventListener('input',renderClasses);$('#query').addEventListener('input',renderCatalog);
$('#importFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{let a=JSON.parse(await f.text());if(!a||typeof a!=='object'||!a.owned||typeof a.owned!=='object')throw Error();let own={};for(let r of R)if(a.owned[r.id]===true)own[r.id]=true;let custom={};for(let cl of C)for(let i=0;i<cl.builds.length;i++){let k=cl.name+'|'+i,b=a.custom?.[k];if(!b||!Array.isArray(b.a)||!Array.isArray(b.acc)||b.a.length!==5||b.acc.length!==3||new Set(b.a).size!==5||new Set(b.acc).size!==3)continue;if(getSlots(cl,b).every(s=>byId.has(s.id)))custom[k]={...cl.builds[i],w:b.w,a:b.a,acc:b.acc,e:b.e}}saved={owned:own,custom:a.custom?custom:saved.custom};persist();notify('匯入完成');updateView(view)}catch(err){notify('匯入失敗：檔案格式不正確')}e.target.value=''});$('#catalogClass').innerHTML+=[...C].map(cl=>`<option>${esc(cl.name)}</option>`).join('');initCompare();renderBuild();

;
(function lifeApp(data,core){
 const $l=id=>document.getElementById(id);
 const escL=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=n=>Number(n).toLocaleString('zh-TW');
 const amount=()=>Math.min(9999,Math.max(1,Math.floor(Number($l('lifeQty').value)||1)));
 const mat=(name,qty)=>'<span class="tr-mat-wrap"><button type="button" class="life-mat" data-life-mat="'+escL(name)+'">'+escL(name)+(qty==null?'':' × '+fmt(qty))+'</button>'+(window.trackItemButton?window.trackItemButton(name):'')+'</span>';
 const mats=(list,mul=1)=>'<div class="life-mats">'+list.map(m=>mat(m.name,m.qty*mul)).join('')+'</div>';
 const source=r=>'<a class="life-src" href="'+escL(r.source)+'" target="_blank" rel="noopener noreferrer">資料來源</a>';
 const station=r=>escL(r.station)+(r.level?' Lv.'+r.level:'')+(r.skill!=null?' · 技能 Lv.'+r.skill:'');
 const time=n=>n>=60?Math.floor(n/60)+' 小時 '+(n%60)+' 分':n+' 分';
 const empty='<p class="life-empty">本站尚未收錄符合條件的紀錄，不代表遊戲中不存在。</p>';
 let selected=null,craftLimit=48,shopLimit=60,activeNpc=null;
 function recipeCard(r,quantity=1){
  const b=Math.ceil(quantity/r.out);
  return '<article class="life-card"><div class="topline"><h3>'+escL(r.name)+'</h3>'+(window.trackItemButton?window.trackItemButton(r.name):'')+'</div><p class="life-meta">'+escL(r.group)+' · '+station(r)+'</p><p>單批產出 '+r.out+' 件'+(r.minutes!=null?' · '+time(r.minutes):'')+'</p>'+(quantity>1?'<p class="life-meta">目標 '+fmt(quantity)+' 件：'+fmt(b)+' 批，實際產出 '+fmt(b*r.out)+' 件</p>':'')+mats(r.materials,b)+'<div class="life-actions"><button data-life-recipe="'+escL(r.id)+'">展開配方</button> '+source(r)+'</div></article>';
 }
 function showDetail(){
  const box=$l('lifeCraftDetail'),r=core.recipeById.get(selected);
  if(!r){box.innerHTML='';return}
  const q=amount(),b=Math.ceil(q/r.out);let p;try{p=core.plan(r,q)}catch(err){box.textContent=err.message;return}
  box.innerHTML='<div class="life-detail"><div class="topline"><h3>'+escL(r.name)+'｜製作試算</h3><div>'+(window.trackItemButton?window.trackItemButton(r.name):'')+'<button data-life-close="1">關閉</button></div></div><p class="life-meta">'+station(r)+'</p><p>目標 '+fmt(q)+' 件 · '+fmt(b)+' 批 · 實際產出 '+fmt(b*r.out)+' 件</p><h3>直接需求</h3>'+mats(r.materials,b)+'<h3>多階展開後需取得的材料</h3>'+mats(p.need)+'<p class="life-meta">以零庫存、固定批量、無大成功為前提，已共用本次試算多產的材料。沒有收錄配方的材料視為待取得，不一定是採集原料。</p><details open><summary>加工／製作步驟（先做下游所需的中間材料）</summary>'+p.steps.slice().reverse().map(s=>'<div class="life-card" style="margin-top:8px"><strong>'+escL(s.name)+'</strong> · '+fmt(s.batches)+' 批／'+fmt(s.produced)+' 件<p class="life-meta">'+escL(s.station)+(s.level?' Lv.'+s.level:'')+'</p>'+mats(s.inputs)+'</div>').join('')+'</details><p>已知加工標準工時合計：'+time(p.time)+'（不含未提供的製作時間、會員、設備縮時及並行；非實際完工時間）。</p>'+(p.spare.length?'<h3>預計剩餘</h3>'+mats(p.spare):'')+(p.warnings.length?'<p class="notice">'+escL(p.warnings.join('；'))+'</p>':'')+source(r)+'</div>';
 }
 function craft(){
  const rows=core.findRecipes($l('lifeCraftQ').value,$l('lifeCraftGroup').value);
  $l('lifeCraftCount').textContent='符合 '+rows.length+' 條配方 · 顯示 '+Math.min(craftLimit,rows.length)+' 條';
  $l('lifeCraftResults').innerHTML=rows.length?rows.slice(0,craftLimit).map(r=>recipeCard(r,amount())).join(''):empty;
  $l('lifeMoreCraft').hidden=rows.length<=craftLimit;showDetail();
 }
 function shopTable(rows){
  return rows.length?'<div class="tablewrap"><table class="life-table"><thead><tr><th>地區／NPC</th><th>取得物品</th><th>支付貨幣／素材</th><th>交易／限購</th><th>追蹤</th><th>來源</th></tr></thead><tbody>'+rows.map(t=>'<tr><td>'+escL(t.region)+'<br><button data-life-npc="'+escL(t.npc)+'" data-life-region="'+escL(t.region)+'">'+escL(t.npc)+'</button></td><td>'+mat(t.name,t.out)+'</td><td>'+mats(t.cost)+'</td><td>'+escL(t.kind)+'<br>'+escL(t.reset)+'／'+escL(t.limit)+(t.limit==='不限'?'':' 次')+(t.condition?'<br><small>'+escL(t.condition)+'</small>':'')+'</td><td>'+(window.trackTradeButton?window.trackTradeButton(t):'')+'</td><td>'+source(t)+'</td></tr>').join('')+'</tbody></table></div>':empty;
 }
 function shops(){
  let rows=core.findShops($l('lifeShopQ').value,$l('lifeRegion').value,$l('lifeKind').value,$l('lifeReset').value);
  if(activeNpc)rows=rows.filter(t=>t.npc===activeNpc);
  $l('lifeShopCount').textContent='符合 '+rows.length+' 筆交易 · 顯示 '+Math.min(shopLimit,rows.length)+' 筆'+(activeNpc?' · NPC：'+activeNpc:'');
  $l('lifeShopResults').innerHTML=shopTable(rows.slice(0,shopLimit));
  $l('lifeMoreShop').hidden=rows.length<=shopLimit;
 }
 function reverse(){
  const q=$l('lifeMatQ').value.trim(),box=$l('lifeMatResults');if(!q){box.innerHTML='<p class="life-empty">輸入素材名稱，或點選其他查詢頁的材料／商品。</p>';return}
  const z=core.reverse(q,$l('lifeMatMatch').value==='exact');
  const group=(title,rows,renderer)=>'<div class="life-resultgroup"><h3>'+title+'（'+rows.length+'）</h3>'+renderer(rows)+'</div>';
  const recipeRows=rows=>rows.length?'<div class="life-grid">'+rows.map(r=>recipeCard(r)).join('')+'</div>':empty;
  box.innerHTML='<div class="life-actions"><strong>'+escL(core.canonical(q))+'</strong>'+(window.trackItemButton?window.trackItemButton(core.canonical(q)):'')+'</div>'+group('直接用於製作',z.uses,recipeRows)+group('可支付或交換成的物品',z.spent,shopTable)+group('可以向 NPC 取得',z.received,shopTable)+group('此物品的製作配方',z.produces,recipeRows)+'<details><summary>間接製作用途（'+z.indirect.length+'）</summary><p class="life-meta">透過本站已收錄的中間材料推導，並非直接消耗搜尋的材料。</p>'+recipeRows(z.indirect)+'</details>';
 }
 window.renderLife=v=>{if(v==='craft')craft();if(v==='materials')reverse();if(v==='shops')shops()};
 const option=s=>'<option value="'+escL(s)+'">'+escL(s)+'</option>';
 $l('lifeCraftGroup').insertAdjacentHTML('beforeend',[...new Set(data.recipes.map(r=>r.group))].map(option).join(''));
 $l('lifeRegion').insertAdjacentHTML('beforeend',[...new Set(data.trades.map(t=>t.region))].map(option).join(''));
 const items=[...new Set([...data.recipes.flatMap(r=>[r.name,...r.materials.map(m=>m.name)]),...data.trades.flatMap(t=>[t.name,...t.cost.map(x=>x.name)]),...Object.keys(data.aliases)])].sort((a,b)=>a.localeCompare(b,'zh-Hant'));
 $l('lifeItems').innerHTML=items.map(option).join('');
 ['lifeCraftQ','lifeCraftGroup','lifeQty'].forEach(id=>$l(id).addEventListener('input',()=>{if(id!=='lifeQty'){craftLimit=48;selected=null}craft()}));
 ['lifeShopQ','lifeRegion','lifeKind','lifeReset'].forEach(id=>$l(id).addEventListener('input',()=>{if(id==='lifeShopQ'||id==='lifeRegion')activeNpc=null;shopLimit=60;shops()}));
 ['lifeMatQ','lifeMatMatch'].forEach(id=>$l(id).addEventListener('input',reverse));
 document.addEventListener('click',e=>{if(!e.target.closest('#codexBook'))return;
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.lifeMat){$l('lifeMatQ').value=b.dataset.lifeMat;$l('lifeMatMatch').value='exact';updateView('materials');}
  if(b.dataset.lifeRecipe){const r=core.recipeById.get(b.dataset.lifeRecipe);if(!r)return;$l('lifeCraftQ').value=r.name;$l('lifeCraftGroup').value='';selected=r.id;craftLimit=48;updateView('craft');$l('lifeCraftDetail').scrollIntoView({block:'nearest'});}
  if(b.dataset.lifeNpc){activeNpc=b.dataset.lifeNpc;$l('lifeShopQ').value=b.dataset.lifeNpc;$l('lifeRegion').value=b.dataset.lifeRegion;$l('lifeKind').value='';$l('lifeReset').value='';shopLimit=60;updateView('shops');}
  if(b.dataset.lifeClose){selected=null;showDetail();}
  if(b.id==='lifeMoreCraft'){craftLimit+=48;craft();}
  if(b.id==='lifeMoreShop'){shopLimit+=60;shops();}
  if(b.id==='lifeClearCraft'){$l('lifeCraftQ').value='';$l('lifeCraftGroup').value='';$l('lifeQty').value='1';selected=null;craftLimit=48;craft();}
  if(b.id==='lifeClearShop'){$l('lifeShopQ').value='';$l('lifeRegion').value='';$l('lifeKind').value='';$l('lifeReset').value='';activeNpc=null;shopLimit=60;shops();}
  if(b.id==='lifeClearMat'){$l('lifeMatQ').value='';$l('lifeMatMatch').value='exact';reverse();}
 });
})(readTaiwanLife(),(function lifeCore(data){
 const normalize=s=>String(s??'').normalize('NFKC').trim();
 const canonical=s=>Object.prototype.hasOwnProperty.call(data.aliases,normalize(s))?data.aliases[normalize(s)]:normalize(s);
 const match=(s,q,exact=false)=>exact?canonical(s).toLowerCase()===canonical(q).toLowerCase():canonical(s).toLowerCase().includes(canonical(q).toLowerCase());
 const recipeByName=new Map(),recipeById=new Map();
 for(const r of data.recipes){if(!recipeByName.has(r.name))recipeByName.set(r.name,[]);recipeByName.get(r.name).push(r);recipeById.set(r.id,r)}
 function findRecipes(q='',group=''){return data.recipes.filter(r=>(!group||r.group===group)&&match(r.name,q))}
 function findShops(q='',region='',kind='',reset=''){return data.trades.filter(t=>(!region||t.region===region)&&(!kind||t.kind===kind)&&(!reset||t.reset===reset)&&[t.npc,t.region,t.name,...t.cost.map(x=>x.name)].some(s=>match(s,q)))}
 function reverse(q,exact=true){
  const m=s=>match(s,q,exact),uses=data.recipes.filter(r=>r.materials.some(x=>m(x.name))),produces=data.recipes.filter(r=>m(r.name)),received=data.trades.filter(t=>m(t.name)),spent=data.trades.filter(t=>t.cost.some(x=>m(x.name)));
  const seen=new Set(uses.map(r=>r.id)),frontier=new Set(uses.map(r=>r.name)),indirect=[];
  while(frontier.size){const next=new Set();for(const r of data.recipes){if(!seen.has(r.id)&&r.materials.some(x=>frontier.has(x.name))){seen.add(r.id);indirect.push(r);next.add(r.name)}}frontier.clear();for(const n of next)frontier.add(n)}
  return {uses,produces,received,spent,indirect};
 }
 function plan(root,qty){
  const spare=new Map(),need=new Map(),steps=[],warnings=new Set();let time=0,visits=0;
  const add=(m,k,v)=>m.set(k,(m.get(k)||0)+v);
  function visit(r,n,path){
   if(++visits>10000)throw Error('配方展開超過安全上限');
   const batches=Math.ceil(n/r.out),produced=batches*r.out,inputs=r.materials.map(m=>({name:m.name,qty:m.qty*batches}));
   add(spare,r.name,produced-n);if(r.minutes!=null)time+=r.minutes*batches;
   steps.push({name:r.name,batches,produced,station:r.station,level:r.level,inputs});
   for(const m of inputs){
    const have=spare.get(m.name)||0,used=Math.min(have,m.qty),missing=m.qty-used;
    spare.set(m.name,have-used);if(!missing)continue;
    const choices=recipeByName.get(m.name)||[];
    if(!choices.length||path.has(m.name)){add(need,m.name,missing);if(path.has(m.name))warnings.add('循環配方：'+m.name+' 已停止展開');continue}
    if(choices.length>1)warnings.add(m.name+' 有多個配方；中間材料使用第一個收錄配方');
    visit(choices[0],missing,new Set([...path,m.name]));
   }
  }
  visit(root,qty,new Set([root.name]));
  return {steps,need:[...need].map(([name,qty])=>({name,qty})),spare:[...spare].filter(x=>x[1]>0).map(([name,qty])=>({name,qty})),time,warnings:[...warnings]};
 }
 return {normalize,canonical,match,findRecipes,findShops,reverse,plan,recipeById};
})(readTaiwanLife()));
;
/* S1 personal tracker, embedded in index.html for offline use. */
(function trackerApp(d,c){
 const $=id=>document.getElementById(id),storageKey='erinn-s1-tracker-v1',h=x=>String(x??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v])),f=n=>Number(n).toLocaleString('zh-TW'),tw=n=>new Date(n).toLocaleString('zh-TW',{timeZone:'Asia/Taipei',hour12:false});
 let s=c.blank(),blocked=false,storageOK=true;
 try{const raw=localStorage.getItem(storageKey);if(raw)s=c.sanitize(JSON.parse(raw))}catch(e){blocked=true;storageOK=false}
 function save(){if(!blocked)try{localStorage.setItem(storageKey,JSON.stringify(s));storageOK=true}catch(e){storageOK=false} $('trStorage').textContent=storageOK?'已儲存於此瀏覽器，不會上傳 GitHub。':blocked?'原紀錄無法讀取，已停止覆寫。請先匯出目前資料或匯入備份。':'本機儲存失敗，請匯出備份。'}
 function star(type,id){const on=(type==='item'?s.items.some(x=>x.name===id):s.routes.some(x=>x.id===id));return `<button type="button" class="tr-star" data-track-${type}="${h(id)}" aria-pressed="${on}" aria-label="${on?'取消追蹤':'加入追蹤'} ${h(type==='item'?id:c.map.get(id)?.name||'交易')}" title="${on?'取消追蹤':'加入追蹤'}">${on?'★':'☆'}</button>`}
 window.trackItemButton=n=>star('item',c.canon(n));window.trackTradeButton=t=>star('route',c.key(t));
 function syncStars(){document.querySelectorAll('[data-track-item],[data-track-route]').forEach(b=>{const item=b.dataset.trackItem,id=item??b.dataset.trackRoute,on=item!==undefined?s.items.some(x=>x.name===id):s.routes.some(x=>x.id===id);b.textContent=on?'★':'☆';b.setAttribute('aria-pressed',String(on));b.title=on?'取消追蹤':'加入追蹤';b.setAttribute('aria-label',b.title+' '+(item??c.map.get(id)?.name??'交易'))})}
 const link=n=>`<button data-life-mat="${h(n)}">${h(n)}</button>`,cost=t=>t.cost.map(x=>link(x.name)+' ×'+f(x.qty)).join('、'),meta=t=>h(t.region+'／'+t.npc+' · '+t.kind+' · '+t.reset+' '+t.limit+(t.limit==='不限'?'':' 次')+(t.condition?' · '+t.condition:''));
 const field=(type,id,p,v)=>`<input class="field tr-input" data-tr-field="${p}" data-tr-type="${type}" data-tr-id="${h(id)}" ${p==='note'?'maxlength="500" type="text"':'type="number" min="'+(p==='goal'&&type!=='item'?1:0)+'" max="999999999" step="1"'} value="${h(v)}" aria-label="${{note:'備註',stock:'庫存',goal:'目標'}[p]}">`;
 const fields=(type,id,x,stock=false)=>`<div class="tr-fields">${stock?'<label>現有庫存'+field(type,id,'stock',x.stock)+'</label>':''}<label>${stock?'庫存目標':'每期目標次數'}${field(type,id,'goal',x.goal)}</label><label>備註${field(type,id,'note',x.note)}</label></div>`;
 const counter=(type,id,n,g,max,out=1)=>`<div class="tr-count"><button data-tr-delta="-1" data-tr-type="${type}" data-tr-id="${h(id)}" ${n===0?'disabled':''} aria-label="減少一次">−</button><strong>${f(n)} / ${f(g)}</strong><button data-tr-delta="1" data-tr-type="${type}" data-tr-id="${h(id)}" ${n>=max?'disabled':''} aria-label="增加一次">＋</button><button data-tr-delta="finish" data-tr-type="${type}" data-tr-id="${h(id)}" ${n>=g?'disabled':''}>達成目標</button></div><progress max="${g}" value="${Math.min(n,g)}"></progress><p class="life-meta">${type==='route'?'已取得 '+f(n*out)+' 件 · ':''}${n>=g?'已達成':'剩 '+f(g-n)+' 次'}</p>`;
 function itemCard(i){const routes=d.trades.filter(t=>t.name===i.name);return `<article class="life-card"><div class="topline"><h3>${link(i.name)}</h3>${star('item',i.name)}</div>${fields('item',i.name,i,true)}<p class="life-meta">${i.goal?'庫存 '+f(i.stock)+'／'+f(i.goal)+' · '+(i.stock>=i.goal?'已達成':'缺 '+f(i.goal-i.stock)):'未設定庫存目標'}</p><details><summary>NPC 取得方式（${routes.length}）</summary>${routes.map(t=>`<div class="tr-log">${star('route',c.key(t))} <strong>${h(t.name)} ×${t.out}</strong><span class="life-meta">${meta(t)}</span><span>${cost(t)}</span></div>`).join('')||'<p>目前未收錄。</p>'}</details></article>`}
 function routeCard(r,ms){const t=c.map.get(r.id);if(!t)return `<article class="life-card"><h3>目前未收錄的交易</h3><p>${h(r.label)}</p>${star('route',r.id)}<p>保留紀錄，暫停計算。</p></article>`;const n=c.count(s,'route',r.id,t.reset,ms),g=c.goal(r,t);return `<article class="life-card"><div class="topline"><h3>${link(t.name)} ×${t.out}</h3>${star('route',r.id)}</div><p class="life-meta">${meta(t)}</p><p>支付：${cost(t)}</p>${counter('route',r.id,n,g,c.cap(t),t.out)}${fields('route',r.id,{...r,goal:g})}<a class="life-src" href="${h(t.source)}" target="_blank" rel="noopener">資料來源</a></article>`}
 function taskCard(t,ms){return `<article class="life-card"><div class="topline"><h3>${h(t.name)}</h3><button data-tr-remove="${h(t.id)}">移除</button></div><p class="life-meta">${t.cycle} · 自訂事項</p>${counter('task',t.id,c.count(s,'task',t.id,t.cycle,ms),t.goal,9999)}${fields('task',t.id,t)}</article>`}
 const empty=x=>`<p class="life-empty">${h(x)}</p>`;
 let lastPeriod='';
 function clocks(){const p=c.periods(),down=ms=>{const n=Math.max(0,Math.ceil((ms-Date.now())/60000));return Math.floor(n/1440)+'天 '+Math.floor(n%1440/60)+'小時 '+n%60+'分'};$('trDailyClock').textContent='下次 '+tw(p.nextDaily)+'｜'+down(p.nextDaily);$('trWeeklyClock').textContent='下次 '+tw(p.nextWeekly)+'｜'+down(p.nextWeekly);return p.daily+'|'+p.weekly}
 function render(){const ms=Date.now();lastPeriod=clocks();const cy=$('trCycle').value,filter=$('trFilter').value,q=$('trSearch').value.trim().toLowerCase(),match=x=>x.toLowerCase().includes(q),show=(done)=>!filter||(filter==='done'?done:!done),rs=s.routes.map(r=>({r,t:c.map.get(r.id)})),done=x=>x.t&&c.count(s,'route',x.r.id,x.t.reset,ms)>=c.goal(x.r,x.t),tdone=t=>c.count(s,'task',t.id,t.cycle,ms)>=t.goal;
 for(const cycle of ['每日','每週']){const rr=rs.filter(x=>x.t?.reset===cycle),tt=s.tasks.filter(t=>t.cycle===cycle);$(cycle==='每日'?'trDailyStat':'trWeeklyStat').textContent=(rr.filter(done).length+tt.filter(tdone).length)+' / '+(rr.length+tt.length)+' 項達成'}
 $('trItemStat').textContent=s.items.length+' 件收藏 · '+s.routes.length+' 筆交易';
 $('trItems').innerHTML=s.items.filter(i=>match(i.name+' '+i.note)).map(itemCard).join('')||empty('尚無符合條件的收藏，可在查詢頁按 ☆ 或直接輸入物品。');
 $('trRoutes').innerHTML=rs.filter(x=>(!cy||x.t?.reset===cy)&&match(x.r.label+' '+x.r.note)&&show(done(x))).map(x=>routeCard(x.r,ms)).join('')||empty('尚無符合條件的交易追蹤。');
 $('trTasks').innerHTML=s.tasks.filter(t=>(!cy||t.cycle===cy)&&match(t.name+' '+t.note)&&show(tdone(t))).map(t=>taskCard(t,ms)).join('')||empty('尚無符合條件的自訂事項。');
 const needs=c.pending(s,ms);$('trNeeds').innerHTML=needs.length?`<div class="tablewrap"><table class="life-table"><thead><tr><th>材料／貨幣</th><th>每日剩餘</th><th>每週剩餘</th><th>手動庫存</th><th>合計缺口</th></tr></thead><tbody>${needs.map(n=>`<tr><td>${link(n.name)} ${star('item',n.name)}</td><td>${f(n.daily)}</td><td>${f(n.weekly)}</td><td>${n.stock===null?'未記錄':f(n.stock)}</td><td>${n.missing===null?'未知':f(n.missing)}</td></tr>`).join('')}</tbody></table></div>`:empty('沒有尚未完成的追蹤交易需求。');
 const logs=a=>a.map(x=>`<div class="tr-log"><span class="life-meta">${h(tw(x.at))}</span><strong>${h(x.title)}</strong><span class="tr-pre">${h(x.detail)}</span></div>`).join('');
 $('trHistory').innerHTML=logs(s.history.slice(0,100))||empty('尚無歷史紀錄。');$('trAlerts').innerHTML=logs(s.alerts)||empty('目前沒有未讀資料變動。');$('trAck').disabled=!s.alerts.length;
 $('trCheckInfo').textContent='本站資料日期：'+(d.updated||'未標示')+'；上次本機比對：'+(s.checked?tw(Date.parse(s.checked)):'—')+'；未讀 '+s.alerts.length+' 則。';syncStars()
 }
 const refresh=()=>{save();if(view==='tracker')render();else syncStars()};
 const prior=window.renderLife;window.renderLife=v=>{if(prior)prior(v);if(v==='tracker')render();else syncStars()};
 c.reconcile(s);save();
 ['trSearch','trCycle','trFilter'].forEach(id=>$(id).addEventListener('input',render));
 function addItem(){const n=c.canon($('trItemName').value);if(c.addItem(s,n)){c.record(s,'收藏物品',n);$('trItemName').value='';refresh()}else notify(n?'已收藏':'請輸入名稱')}
 $('trAddItem').addEventListener('click',addItem);$('trItemName').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addItem()}});
 $('trAddTask').addEventListener('click',()=>{const name=$('trTaskName').value.trim().slice(0,150);if(!name){notify('請輸入事項名稱');return}s.tasks.push({id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),name,cycle:$('trTaskCycle').value,goal:Math.max(1,c.num($('trTaskGoal').value,9999)),note:''});c.record(s,'新增事項',name);$('trTaskName').value='';refresh()});
 const find=(type,id)=>type==='item'?s.items.find(x=>x.name===id):type==='route'?s.routes.find(x=>x.id===id):s.tasks.find(x=>x.id===id);
 document.addEventListener('change',e=>{const a=e.target.dataset,p=a.trField;if(!p)return;const r=find(a.trType,a.trId);if(!r||!['goal','stock','note'].includes(p))return;const old=r[p];r[p]=p==='note'?e.target.value.slice(0,500):c.num(e.target.value,a.trType==='item'?999999999:9999);if(p==='goal'&&a.trType!=='item')r[p]=c.goal(r,c.map.get(r.id));if(old!==r[p])c.record(s,(r.name||r.label)+'｜'+{goal:'目標',stock:'庫存',note:'備註'}[p],String(old??'')+' → '+String(r[p]));refresh()});
 document.addEventListener('click',e=>{if(!e.target.closest('#codexBook'))return;const b=e.target.closest('button');if(!b)return;const a=b.dataset;
 if(a.trackItem!==undefined){const n=c.canon(a.trackItem),i=s.items.findIndex(x=>x.name===n);if(i>=0){if(!confirm('取消收藏？庫存與備註也會移除，歷史保留。'))return;s.items.splice(i,1);c.record(s,'取消收藏',n)}else if(c.addItem(s,n))c.record(s,'收藏物品',n);refresh();return}
 if(a.trackRoute!==undefined){const i=s.routes.findIndex(x=>x.id===a.trackRoute);if(i>=0){if(!confirm('取消交易追蹤？已登記的當期次數及歷史仍保留。'))return;c.record(s,'取消交易追蹤',s.routes[i].label);s.routes.splice(i,1)}else if(c.addRoute(s,a.trackRoute))c.record(s,'追蹤交易',find('route',a.trackRoute).label);refresh();return}
 if(a.trRemove){const r=find('task',a.trRemove);if(r&&confirm('移除自訂事項？歷史保留。')){s.tasks=s.tasks.filter(x=>x.id!==r.id);c.record(s,'移除事項',r.name);refresh()}return}
 if(a.trDelta){const type=a.trType,r=find(type,a.trId);if(!r)return;const t=type==='route'?c.map.get(r.id):null;if(type==='route'&&!t)return;const cy=t?t.reset:r.cycle,n=c.count(s,type,r.id,cy),g=c.goal(r,t);c.change(s,type,r.id,cy,a.trDelta==='finish'?Math.max(0,g-n):Number(a.trDelta),t?c.cap(t):9999,r.name||r.label);refresh()}
 });
 $('trAck').addEventListener('click',()=>{s.alerts=[];refresh()});
 $('trExport').addEventListener('click',()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='erinn-tracker-'+c.periods().daily+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});
 $('trImport').addEventListener('click',()=>$('trFile').click());$('trFile').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>15000000)throw Error('備份過大');const a=c.sanitize(JSON.parse(await file.text()));if(!confirm('以備份取代目前追蹤資料？原有符文收藏不受影響。'))return;s=a;blocked=false;c.reconcile(s);refresh();notify('匯入完成')}catch(err){notify('匯入失敗：'+err.message)}finally{e.target.value=''}});
 $('trCheck').addEventListener('click',async()=>{const btn=$('trCheck');btn.disabled=true;$('trRemote').textContent='正在查詢本站資料檔…';try{if(location.protocol==='file:')throw Error('離線模式無法檢查網站');const u=new URL('data/life.json',location.href);u.searchParams.set('_',Date.now());const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const latest=await r.json();if(!Array.isArray(latest.trades)||!Array.isArray(latest.recipes))throw Error('格式不符');const diff=s.items.flatMap(i=>c.diff(c.snapshot(i.name),c.snapshot(i.name,latest))),m=new Map(latest.trades.map(t=>[c.key(t),t]));for(const x of s.routes){const a=m.get(x.id),b=c.map.get(x.id);if((a?c.sig(a):'missing')!==(b?c.sig(b):'missing'))diff.push(x.label+'：交易已變更')}$('trRemote').textContent=JSON.stringify(latest)===JSON.stringify(d)?'網站資料與此頁相同。':'網站資料與此頁不同，請重新載入網站以同步。'+(diff.length?' 收藏相關差異：'+[...new Set(diff)].slice(0,10).join('；'):' 未發現收藏相關差異。')+' 資料日期：'+(latest.updated||'—');c.reconcile(s);refresh()}catch(err){$('trRemote').textContent='無法確認網站更新：'+err.message+'。個人紀錄不受影響。'}finally{btn.disabled=false}});
 function tick(){if(view==='tracker'&&clocks()!==lastPeriod)render()}setInterval(tick,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
 window.addEventListener('storage',e=>{if(e.key===storageKey&&e.newValue)try{s=c.sanitize(JSON.parse(e.newValue));if(view==='tracker')render();else syncStars()}catch(err){}});
})(readTaiwanLife(),(function trackerCore(d){
 const canon=x=>{const n=String(x??'').normalize('NFKC').trim().slice(0,150);return Object.prototype.hasOwnProperty.call(d.aliases,n)?d.aliases[n]:n};
 const key=t=>JSON.stringify([t.region,t.npc,t.kind,t.name,t.cost.map(c=>c.name).sort()]);
 const map=new Map(d.trades.map(t=>[key(t),t]));
 const num=(v,max=999999999)=>Math.min(max,Math.max(0,Math.floor(Number(v)||0)));
 const cap=t=>t.limit==='不限'?9999:Math.max(1,num(t.limit,9999));
 const label=t=>`${t.region}／${t.npc}｜${t.name} ×${t.out} ← ${t.cost.map(m=>m.name+' ×'+m.qty).join('、')}｜${t.reset} ${t.limit}${t.condition?'｜'+t.condition:''}`;
 const sig=t=>JSON.stringify([t.out,t.cost.map(c=>[c.name,c.qty]).sort(),t.reset,t.limit,t.condition]);
 function snapshot(n,data=d){return [...data.recipes.filter(r=>r.name===n||r.materials.some(m=>m.name===n)).map(r=>`配方｜${r.name} ×${r.out}｜${r.group}｜設備 ${r.level}／技能 ${r.skill??'—'}／分鐘 ${r.minutes??'—'}｜${r.materials.map(m=>m.name+' ×'+m.qty).sort().join('、')}`),...data.trades.filter(t=>t.name===n||t.cost.some(m=>m.name===n)).map(label)].sort()}
 function diff(a,b){return [...b.filter(x=>!a.includes(x)).map(x=>'新增／變更：'+x),...a.filter(x=>!b.includes(x)).map(x=>'原資料移除／變更：'+x)]}
 function periods(ms=Date.now()){const dt=new Date(ms+7200000),start=Date.UTC(dt.getUTCFullYear(),dt.getUTCMonth(),dt.getUTCDate()),week=start-((dt.getUTCDay()+6)%7)*86400000;return {daily:new Date(start).toISOString().slice(0,10),weekly:new Date(week).toISOString().slice(0,10),nextDaily:start+86400000-7200000,nextWeekly:week+604800000-7200000}}
 const period=(cycle,ms)=>cycle==='每週'?periods(ms).weekly:periods(ms).daily;
 const blank=()=>({version:1,items:[],routes:[],tasks:[],counts:[],history:[],alerts:[],checked:''});
 const str=(x,n=500)=>typeof x==='string'?x.slice(0,n):'';
 function sanitize(s){if(!s||s.version!==1||!['items','routes','tasks','counts','history','alerts'].every(k=>Array.isArray(s[k])))throw Error('備份格式不符');const uniq=(a,k)=>[...new Map(a.map(x=>[k(x),x])).values()];const logs=a=>a.filter(x=>x&&Number.isFinite(x.at)&&typeof x.title==='string').slice(0,1000).map(x=>({at:x.at,title:str(x.title,2000),detail:str(x.detail,8000)}));return {version:1,items:uniq(s.items.slice(0,2000).filter(x=>x&&typeof x.name==='string'&&canon(x.name)).map(x=>({name:canon(x.name),stock:num(x.stock),goal:num(x.goal),note:str(x.note),snapshot:Array.isArray(x.snapshot)?x.snapshot.filter(y=>typeof y==='string').slice(0,3000).map(y=>str(y,3000)):[]})),x=>x.name),routes:uniq(s.routes.slice(0,2000).filter(x=>x&&typeof x.id==='string'&&x.id.length<2000).map(x=>({id:x.id,label:str(x.label,2000),signature:str(x.signature,5000),goal:Math.max(1,num(x.goal,9999)),note:str(x.note)})),x=>x.id),tasks:uniq(s.tasks.slice(0,1000).filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&x.name.trim()&&['每日','每週'].includes(x.cycle)).map(x=>({id:str(x.id,150),name:str(x.name,150),cycle:x.cycle,goal:Math.max(1,num(x.goal,9999)),note:str(x.note)})),x=>x.id),counts:uniq(s.counts.slice(-10000).filter(x=>x&&typeof x.id==='string'&&['route','task'].includes(x.type)&&['每日','每週'].includes(x.cycle)&&/^\d{4}-\d{2}-\d{2}$/.test(x.period)).map(x=>({type:x.type,id:str(x.id,2000),cycle:x.cycle,period:x.period,n:num(x.n,9999)})),x=>JSON.stringify([x.type,x.id,x.cycle,x.period])),history:logs(s.history),alerts:logs(s.alerts),checked:str(s.checked,80)}}
 function record(s,title,detail,at=Date.now()){s.history.unshift({at,title,detail});s.history=s.history.slice(0,1000)}
 function addItem(s,n){n=canon(n);if(!n||s.items.some(x=>x.name===n))return false;s.items.push({name:n,stock:0,goal:0,note:'',snapshot:snapshot(n)});return true}
 function addRoute(s,id){const t=map.get(id);if(!t||s.routes.some(x=>x.id===id))return false;s.routes.push({id,label:label(t),signature:sig(t),goal:t.limit==='不限'?1:cap(t),note:''});return true}
 const count=(s,type,id,cycle,ms)=>s.counts.find(x=>x.type===type&&x.id===id&&x.cycle===cycle&&x.period===period(cycle,ms))?.n||0;
 const goal=(r,t)=>Math.max(1,Math.min(t?cap(t):9999,num(r.goal,9999)||1));
 function change(s,type,id,cycle,delta,max,title,ms=Date.now()){const p=period(cycle,ms),n=count(s,type,id,cycle,ms),v=Math.max(0,Math.min(Math.max(max,n),n+delta));if(v===n)return false;let row=s.counts.find(x=>x.type===type&&x.id===id&&x.cycle===cycle&&x.period===p);if(!row){row={type,id,cycle,period:p,n:0};s.counts.push(row)}row.n=v;record(s,title,`${cycle} ${p}：${n} → ${v} 次`,ms);return true}
 function reconcile(s,ms=Date.now()){for(const i of s.items){const a=snapshot(i.name),changes=diff(i.snapshot,a);if(changes.length)s.alerts.unshift({at:ms,title:i.name,detail:changes.join('\n')});i.snapshot=a}for(const r of s.routes){const t=map.get(r.id),v=t?sig(t):'missing';if(v!==r.signature){s.alerts.unshift({at:ms,title:'追蹤交易變更',detail:r.label+' → '+(t?label(t):'目前未收錄')});r.signature=v;if(t){r.label=label(t);r.goal=goal(r,t)}}}s.alerts=s.alerts.slice(0,500);s.checked=new Date(ms).toISOString()}
 function pending(s,ms=Date.now()){const a=new Map();for(const r of s.routes){const t=map.get(r.id);if(!t)continue;const n=Math.max(0,goal(r,t)-count(s,'route',r.id,t.reset,ms));if(!n)continue;for(const m of t.cost){const k=canon(m.name),v=a.get(k)||{name:k,daily:0,weekly:0};v[t.reset==='每週'?'weekly':'daily']+=m.qty*n;a.set(k,v)}}return [...a.values()].map(x=>{const i=s.items.find(i=>i.name===x.name);return {...x,stock:i?i.stock:null,missing:i?Math.max(0,x.daily+x.weekly-i.stock):null}}).sort((a,b)=>a.name.localeCompare(b.name,'zh-Hant'))}
 return {canon,key,map,num,cap,label,sig,snapshot,diff,periods,period,blank,sanitize,record,addItem,addRoute,count,goal,change,reconcile,pending};
})(readTaiwanLife()));

window.showCollection=function(v,q){
 const fields={guide:'classSearch',catalog:'query',craft:'lifeCraftQ',materials:'lifeMatQ',shops:'lifeShopQ'};
 if(q && fields[v]){
   if(v==='catalog')for(const id of ['type','catalogClass','ownership'])document.getElementById(id).selectedIndex=0;
   if(v==='shops')document.getElementById('lifeClearShop').click();
   if(v==='materials')document.getElementById('lifeMatMatch').selectedIndex=1;
   if(v==='craft')document.getElementById('lifeClearCraft').click();
   const target=document.getElementById(fields[v]);target.value=q;
   target.dispatchEvent(new Event('input',{bubbles:true}));
   if(v==='guide'){let n=C.findIndex(c=>c.name===q||(c.aliases||[]).includes(q));if(n>=0){active=n;bi=0;editing=false}}
 }
 updateView(v,true)
}
})();
