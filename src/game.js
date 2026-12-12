
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const key='chance-isles-v1',home=$('#home'),play=$('#play'),guide=$('#guide')
let data={}
try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
let best=levels.map((_,i)=>[1,2,3].includes(data.best?.[i])?data.best[i]:0),sound=data.sound!==false
const unlocked=()=>best.indexOf(0)===-1?11:best.indexOf(0)
let selected=unlocked(),step=-1,points=0,done=false,ac,timer,canSave=true
const num=i=>String(i+1).padStart(2,'0'),total=()=>best.reduce((a,b)=>a+b,0)
const stars=n=>`<div class="stars" aria-label="තරු ${n}/3">${each(3,i=>i<n?star:star.replace('<svg','<svg class="dim"'))}</div>`
const btn=(id,name,cls='minor')=>`<button id="${id}" class="${cls}">${name}</button>`
function save(){try{localStorage.setItem(key,JSON.stringify({best,sound}))}catch{canSave=false}}
function tell(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2900)}
function tone(good=true){
 if(!sound)return
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()
 if(ac.state==='suspended')ac.resume()
 ;(good?[523,659,784]:[311,261]).forEach((hz,i)=>{
 const osc=ac.createOscillator(),vol=ac.createGain(),t=ac.currentTime+i*.092
 osc.frequency.value=hz;vol.gain.setValueAtTime(.001,t);vol.gain.exponentialRampToValueAtTime(.07,t+.018);vol.gain.exponentialRampToValueAtTime(.001,t+.24)
 osc.connect(vol).connect(ac.destination);osc.start(t);osc.stop(t+.25)
 })}catch{}
}
function celebrate(){
 if(reduced)return
 if(window.confetti){window.confetti({particleCount:105,spread:80,origin:{y:.66}});return}
 for(let i=0;i<50;i++){let s=document.createElement('i');s.className='spark';s.style.cssText=`left:${Math.random()*100}%;background:${['#ffc623','#34c89b','#fe6970','#65cafd'][i%4]};animation-delay:${Math.random()*.65}s`;document.body.append(s);setTimeout(()=>s.remove(),2600)}
}
function drawMap(){
 if(home.hidden)return
 const k=Math.floor(selected/4),w=home.clientWidth,h=home.clientHeight
 const sm=w<700,low=h<=540,top=low?83:sm?110:Math.max(132,h*.13+43),bottom=low?96:sm?136:Math.max(152,h*.05+128),space=Math.max(92,h-top-bottom)
 let scale=sm?Math.min(w/795,space/945,.72):Math.min(w/1370,space/466,1.58)
 const coords=sm?[[.28,.84],[.715,.651],[.266,.38],[.72,.182]]:[[.154,.718],[.373,.34],[.625,.703],[.843,.318]]
 const pts=coords.map(([x,y],i)=>[x*w,top+space*y,scale*(k*4+i===selected?1.15:.94)])
 $('#scene').innerHTML=mapArt(w,h,k,pts)+pts.map(([x,y,s],i)=>{
 const n=k*4+i,locked=n>unlocked(),chosen=n===selected
 const size=Math.max(low?36:sm?47:56,Math.min(112,s*79))*(chosen?1.1:1)
 return `<button data-level="${n}" class="node ${locked?'locked':''} ${chosen?'active':''}" style="left:${x}px;top:${y+6*s}px;font-size:${size}px" aria-label="${num(n)} ${levels[n][0]} ${locked?'අගුළු දමා ඇත':''}" aria-pressed="${chosen}">${locked?icon('lock')+`<small class="num">${n+1}</small>`:`<span>${n+1}</span>`}${best[n]?stars(best[n]):''}</button>`
 }).join('')
 $('#score').innerHTML=star+total()+'<small>/ 36</small>'
 $('#world').innerHTML=btn('prev',icon('left'),'nav')+['01 · මුල් පියවර','02 · සම්භාවිතා නියම','03 · ගණන් කිරීම'][k]+btn('next',icon('right'),'nav')
 for(const [id,dir,label] of [['prev',-1,'පෙර සිතියම'],['next',1,'ඊළඟ සිතියම']]){
 const el=$('#'+id);el.disabled=k+dir<0||k+dir>2;el.setAttribute('aria-label',label);el.onclick=()=>{selected=Math.max((k+dir)*4,Math.min((k+dir)*4+3,unlocked()));drawMap()}
 }
 const locked=selected>unlocked()
 $('#dock').innerHTML=`<div><div class="tag">LEVEL ${num(selected)} ${locked?'<span class="badge">අගුළු දමා ඇත</span>':stars(best[selected])}</div><h1>${levels[selected][0]}</h1></div>`+btn('start',locked?'මට්ටම '+num(unlocked())+' '+icon('play'):(best[selected]?'නැවත':'පටන් ගමු')+icon('play'),'primary')
 $('#start').onclick=()=>begin(locked?unlocked():selected)
 $('#scene').onclick=e=>{const el=e.target.closest('[data-level]');if(!el)return
 const n=+el.dataset.level
 if(n===selected&&n<=unlocked())begin(n)
 else{selected=n;drawMap();if(n>unlocked())tell(`මුලින් ${num(unlocked())} මට්ටම සමත් වෙන්න.`)}}
}
function back(){play.hidden=true;home.hidden=false;step=-1;selected=Math.min(unlocked(),selected);drawMap();window.scrollTo(0,0)}
function showBook(){
 guide.innerHTML=`<div class="row"><h2>පාඩම් සිතියම</h2><button class="round" aria-label="වසන්න">${icon('close')}</button></div><p>පාඩම කියවලා අත්හදා බලන්න. එක් හරි උත්තරයකට තරුවක්. තරු 2ක් ගත්තම ඊළඟ මට්ටම විවෘත වෙනවා.</p><div class="muted">සම්භාවිතාව • PDF පිටු 1–39</div>`+each(12,i=>`<button class="guideRow" data-i="${i}"><b>${num(i)}</b><span>${levels[i][0]}<small>පිටු ${levels[i][1]}</small></span>${i>unlocked()?icon('lock'):stars(best[i])}</button>`)
 guide.onclick=e=>{if(e.target.closest('.round'))guide.close();const b=e.target.closest('[data-i]');if(b){guide.close();selected=+b.dataset.i;drawMap();if(selected>unlocked())tell('මුලින් මට්ටම '+num(unlocked())+' සමත් වෙන්න.');else begin(selected)}}
 guide.showModal();guide.scrollTop=0
}
function die(n){return `<span class="diebox" role="img" aria-label="${n}"><span class="dice">${each(9,i=>`<i ${['','4','08','048','0268','02468','023568'][n].includes(i)?'':'style="visibility:hidden"'}></i>`)}</span></span>`}
function model(type){
 const target=$('#demo')
 if(!type){target.hidden=true;return}
 target.hidden=false
 const tab=(rows)=>'<table>'+rows.map(r=>'<tr>'+r.split('|').map(c=>`<td>${c}</td>`).join('')+'</tr>').join('')+'</table>'
 if(type==='dice'){
 target.innerHTML=`<div id="cube">${die(5)}</div>${btn('roll','කැටය පෙරළන්න')}<p id="log" aria-live="polite">1 · 2 · 3 · 4 · 5 · 6</p>`
 const rolls=[]
 $('#roll').onclick=()=>{let a=Math.floor(6*Math.random())+1;rolls.push(a);$('#cube').innerHTML=die(a);$('#cube span').classList.add('roll');$('#log').textContent='අවසන් ප්‍රතිඵල  •  '+rolls.slice(-10).join(' · ')}
 }
 if(type==='flip'){
 let H=0,N=0
 target.innerHTML=`<div id="ratio" aria-live="polite"></div><div class="bar"><i></i></div><div class="row">${btn('ten','වාර 10ක්')+btn('hundred','වාර 100ක්')+btn('clear','මුලට')}</div>`
 let flip=n=>{if(!n)H=N=0;N+=n;while(n--)if(Math.random()<.5)H++
 $('#ratio').textContent=`H = ${H}   •   T = ${N-H}   •   ${N?H+' / '+N+' = '+(H/N).toFixed(3):'වාර 0'}`
 $('.bar i').style.width=(N?100*H/N:0)+'%'}
 $('#ten').onclick=()=>flip(10);$('#hundred').onclick=()=>flip(100);$('#clear').onclick=()=>flip(0);flip(0)
 }
 if(type==='sets'||type==='venn'){
 function venn(m){
 const circle=x=>`<circle cx="${x}" cy="60" r="48"/>`
 const colors=['#ffd765','#54d9c5','#69c9fc']
 target.innerHTML=svg(`<defs><clipPath id="a">${circle(99)}</clipPath></defs><rect x="2" y="2" width="286" height="116" rx="15" fill="${m===3?'#ffd65a':'#fff'}" stroke="#264e73" stroke-width="2"/><g stroke="#275579" stroke-width="2"><g fill="${m===1?colors[0]:m===0?colors[1]:'white'}">${circle(99)}</g><g fill="${m===1?colors[0]:m===0?colors[2]:m===3?colors[0]:'white'}">${circle(159)}</g><g clip-path="url(#a)" fill="${m===3?'white':m===0?'#a89df6':colors[0]}">${circle(159)}</g></g><g fill="#142e53" font-family="Lilita" font-size="19"><text x="12" y="24">S</text><text x="78" y="35">A</text><text x="169" y="35">B</text><text x="66" y="68">1  2</text><text x="124" y="68">3</text><text x="162" y="68">4  5</text><text x="241" y="68">6</text></g>`,'0 0 290 120').replace('<svg ','<svg style="width:290px" ')+(type==='sets'?'':`<div class="row" style="margin-top:12px">${['A ∪ B','A ∩ B','A′'].map((x,i)=>btn('v'+i,x,'minor '+(m===i+1?'chosen':''))).join('')}</div>`)
 target.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>venn(i+1))
 }
 venn(type==='sets'?0:1)
 }
 if(type==='grid'){
 target.innerHTML=`<div class="grid"></div><label>එකතුව <input type="range" id="sum" min="2" max="12" value="7"></label><div id="res"></div>`
 const update=()=>{let count=0,v=+$('#sum').value;$('.grid').innerHTML=each(36,i=>{const n=i%6+Math.floor(i/6)+2;if(n===v)count++;return `<span class="${n===v?'hit':''}">${n}</span>`});$('#res').textContent=`P(${v}) = ${count}/36`}
 $('#sum').oninput=update;update()
 }
 if(type==='bag'){
 let n=4,b=5
 const show=()=>{target.innerHTML=`<div class="row">${each(n,()=>'<i class="ball"></i>')+each(b,()=>'<i class="ball blue"></i>')}</div><p>සුදු ${n} · නිල් ${b} · සුදු එකක් ලැබෙන ඉඩ ${n+b?n+'/'+(n+b):'–'}</p><div class="row">${btn('take','එකක් ගන්න')+btn('refill','නැවත පුරවන්න')}</div>`
 $('#take').disabled=!(n+b);$('#take').onclick=()=>{Math.random()<n/(n+b)?n--:b--;show()};$('#refill').onclick=()=>{n=4;b=5;show()}}
 show()
 }
 if(type==='tree')target.innerHTML=tab(['බඳුන|සුදු|නිල්','පළමු|4|5','දෙවැනි|5|4'])+'<p>පළමු බඳුනෙන් බෝලයක් දෙවැන්නට මාරු කරනවා.</p>'
 if(type==='bayes')target.innerHTML=tab(['යන්ත්‍රය|නිෂ්පාදනය|දෝෂ අනුපාතය','A|25%|5%','B|35%|4%','C|40%|2%'])
 if(type==='order'||type==='group'){
 let code='',seen=new Set(),group=type==='group'
 const render=()=>{
 target.innerHTML=`<div class="row">${each(4,i=>btn('c'+i,'ABCD'[i]))}</div><div class="code">${code.padEnd(2,'_')}</div>${btn('resetCode','වෙනත් දෙකක්')}<p>හමුවුණු ${group?'යුගල':'කේත'} ${seen.size}/${group?6:12}  ${[...seen].join(' · ')}</p>`
 target.querySelectorAll('button').forEach((el,i)=>{if(i===4)return;el.disabled=code.includes(el.textContent)||code.length===2;el.onclick=()=>{code+=el.textContent;if(code.length===2)seen.add(group?code.split('').sort().join(''):code);render()}})
 $('#resetCode').onclick=()=>{code='';render()}
 };render()
 }
 if(type==='dist'){
 target.innerHTML=tab(['ප්‍රතිඵලය|HH|HT|TH|TT','X|2|1|1|0'])+`<div class="row" style="margin-top:12px">${each(3,i=>btn('d'+i,'X ≤ '+i))}</div><p id="cum"></p>`
 target.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{$('#cum').textContent=`F(${i}) = ${['1/4','3/4','4/4 = 1'][i]}`})
 $('#d0').click()
 }
 if(type==='radio')target.innerHTML=`<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:3px;max-width:220px;margin:auto">${each(100,i=>`<i style="height:9px;border-radius:4px;background:${i<10?'#fb6043':'#29b790'}"></i>`)}</div><p>🟧 දෝෂ සහිත 10   ·   🟩 හොඳ 90</p>`
}
function shell(title,content){
 $('#toast').textContent=''
 play.innerHTML=`<article class="panel"><div class="row"><button class="round" id="exit" aria-label="සිතියමට">${icon('close')}</button><span class="tag">LEVEL ${num(selected)}</span>${stars(points)}</div><h2 tabindex="-1">${title}</h2>${content}</article>`
 $('#exit').onclick=back;window.scrollTo(0,0);$('h2').focus({preventScroll:true})
}
function begin(n){
 if(n>unlocked())return
 selected=n;step=-1;points=0;home.hidden=true;play.hidden=false
 const [name,pages,lesson,formula,example,demo]=levels[n]
 shell(name,`<div class="muted">පාඩම  •  පිටු ${pages}</div><p>${lesson}</p><div class="formula">${formula}</div><p>${example}</p><div id="demo" class="model"></div><div class="foot"><span class="muted">අභියෝග 3ක් · සමත් වීමට තරු 2ක්</span>${btn('go','සෙල්ලම් කරමු '+icon('play'),'primary')}</div>`)
 model(demo)
 if(demo==='tree')paths($('#demo'))
 if(demo==='bayes')machine($('#demo'))
 if(demo==='radio')sample($('#demo'))
 $('#go').onclick=()=>{step=0;question()}
}
function question(){
 done=false
 const level=levels[selected],q=level[6+step],multi=!!q.labels,chosen=new Set(),opts=multi?q.labels:q.options
 let order=opts.map((_,i)=>i)
 if(!multi)for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 shell(level[0],`<div class="muted">අභියෝගය ${step+1} / 3  •  ${multi?'ගැළපෙන සියල්ල තෝරන්න':'එක් පිළිතුරක් තෝරන්න'}</div><h3>${q.ask}</h3><div class="model" id="demo"></div><div class="options ${multi?'multi':''}">${order.map(i=>`<button class="answer" data-ans="${i}" aria-pressed="false">${q.model==='faces'?die(i+1):opts[i]}</button>`).join('')}</div><div class="tip" hidden>${level[2]}<br><br>${level[3]}</div><div aria-live="polite" id="feedback"></div><div class="foot">${btn('help','පාඩම බලන්න')+btn('check','පරීක්ෂා කරමු '+icon('tick'),'primary')}</div>`)
 model(q.model==='faces'?'':q.model)
 const answers=[...document.querySelectorAll('.answer')]
 answers.forEach(el=>el.onclick=()=>{
 if(done)return
 const i=+el.dataset.ans
 if(multi&&chosen.has(i))chosen.delete(i)
 else{if(!multi)chosen.clear();chosen.add(i)}
 answers.forEach(a=>{let on=chosen.has(+a.dataset.ans);a.classList.toggle('chosen',on);a.setAttribute('aria-pressed',on)})
 })
 $('#help').onclick=()=>{const tip=$('.tip');tip.hidden=!tip.hidden;$('#help').textContent=tip.hidden?'පාඩම බලන්න':'වසන්න';if(!tip.hidden)tip.scrollIntoView({block:'nearest'})}
 $('#check').onclick=()=>{
 if(done){if(++step===3)finish();else question();return}
 if(!chosen.size)return tell('මුලින් පිළිතුරක් තෝරන්න.')
 const correct=q.indices||[0],ok=correct.every(i=>chosen.has(i))&&chosen.size===correct.length
 tone(ok)
 answers.forEach(el=>{
 const i=+el.dataset.ans;el.disabled=true
 if(correct.includes(i))el.classList.add('good')
 else if(chosen.has(i))el.classList.add('bad')
 })
 done=true;if(ok)points++
 $('.panel .stars').outerHTML=stars(points);$('.tip').hidden=true;$('#help').hidden=true
 $('#feedback').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><b>${ok?'හරියටම හරි! +1 ★':'නිවැරදි පිළිතුර  •  '+correct.map(i=>opts[i]).join(', ')}</b><br>${q.why}</div>`
 $('#check').innerHTML=(step===2?'ප්‍රතිඵල':'ඊළඟ එක')+icon('next')
 $('.foot').style.justifyContent='flex-end';$('.foot').scrollIntoView({block:'nearest'})
 }
}
function finish(){
 let pass=points>=2,win=pass&&selected===11
 if(pass){best[selected]=Math.max(best[selected],points);save();celebrate();tone()}
 shell(win?'දූපත් 12ම ජය ගත්තා!':pass?'මට්ටම සමත්!':'තව වරක් උත්සාහ කරමු',`<div class="center"><div class="tag" style="justify-content:center">${levels[selected][0]}</div>${stars(points)}<h3>නිවැරදි පිළිතුරු ${points} / 3</h3><p>${win?'මුළු තරු '+total()+' / 36':pass?'ඊළඟ පාඩම • '+levels[selected+1][0]:'සමත් වෙන්න හරි පිළිතුරු 2ක් ඕනේ. පාඩම ආයෙත් බලලා උත්සාහ කරමු.'}</p>${!canSave?'<p>මේ අවස්ථාවේ ප්‍රගතිය සුරැකෙන්නේ ක්‍රීඩාව වසන තෙක් පමණයි.</p>':''}${btn('again',pass&&!win?'ඊළඟ මට්ටම '+icon('next'):win?'සිතියමට':'නැවත උත්සාහ කරමු','primary')}<br><br>${btn('other',pass?'නැවත ක්‍රීඩා කරන්න':'සිතියමට')}</div>`)
 $('#again').onclick=()=>win?back():begin(selected+(pass?1:0));$('#other').onclick=()=>pass?begin(selected):back()
}
$('#book').innerHTML=icon('book');$('#book').onclick=showBook
function updateSound(){$('#sound').innerHTML=icon(sound?'volume':'mute');$('#sound').setAttribute('aria-pressed',sound)}
$('#sound').onclick=()=>{sound=!sound;updateSound();save();if(sound)tone()}
updateSound()
window.addEventListener('resize',drawMap)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!play.hidden)back()})
drawMap()
try{sea()}catch(e){console.warn('Ocean fallback',e)}


function paths(target){
 const outcomes=['සුදු','නිල්']
 function render(color){
 const row=(y,n)=>`<text x="199" y="${y+5}" font-size="13">${outcomes[n%2]} ${[6,4,5,5][n]}/10</text><text x="315" text-anchor="end" font-size="13" y="${y+5}">${[24,16,25,25][n]}/90</text>`
 const chart=each(2,i=>{const y=35+76*i
 return P(`M6 73L44 ${y}`,'none','#337795',3)+`<text x="51" y="${y+5}" font-size="13">${outcomes[i]} ${i+4}/9</text>`+each(2,j=>`<g opacity="${color===j?1:.6}">${P(`M112 ${y}L180 ${y-17+34*j}`,'none',color===j?'#025574':'#587690',3)+E(182,y-17+34*j,8,'10','#174568')+E(182,y-17+34*j,6,8,j?'#2a96fe':'white')+row(y-17+34*j,2*i+j)}</g>`)})
 target.innerHTML=svg(`<g fill="#112f4d" font-family="Noto" font-weight="700">${chart}</g>`,'0 0 321 145').replace('<svg ','<svg style="width:420px" ')+`<div class="row">${each(2,j=>btn('b'+j,'අවසානයේ '+outcomes[j],'minor '+(color===j?'chosen':'')))}</div><p>${color?'16/90 + 25/90 = 41/90':'24/90 + 25/90 = 49/90'}</p>`
 $('#b0').onclick=()=>render(0);$('#b1').onclick=()=>render(1)
 }
 render(0)
}
function machine(target){
 target.insertAdjacentHTML('beforeend',`<p>භාණ්ඩ 2,000ක් හැදුවොත් දෝෂ සහිත ගණන බලන්න.</p><div class="row">${each(3,i=>btn('m'+i,'ABC'[i]))}</div><p id="production" aria-live="polite"></p>`)
 for(let i=0;i<3;i++)$('#m'+i).onclick=()=>{
 target.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('chosen',i===j))
 $('#production').textContent=`${'ABC'[i]}   •   ${[500,700,800][i]} × ${[5,4,2][i]}% = ${[25,28,16][i]}`
 }
 $('#m0').click()
}
function sample(target){
 const parts=target.querySelectorAll('i')
 target.insertAdjacentHTML('beforeend',btn('sample','අහඹුවෙන් 2ක් ගන්න')+'<p id="report" aria-live="polite"></p>')
 $('#sample').onclick=()=>{
 const a=Math.floor(100*Math.random());let b=Math.floor(99*Math.random());if(b>=a)b++
 parts.forEach((el,i)=>{el.style.opacity=i===a||i===b?'1':'.34';el.style.outline=i===a||i===b?'2px solid #11294a':''})
 const x=Number(a<10)+Number(b<10)
 $('#report').textContent=`X = ${x}   •   `+(x?'මිලදී ගන්නේ නැහැ':'සියල්ල මිලදී ගන්නවා')
 }
}

