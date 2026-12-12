
const $=s=>document.querySelector(s), each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function sea(){
 const canvas=$('#ocean'),g=canvas.getContext('webgl',{alpha:false,antialias:false})
 if(!g)return
 const program=g.createProgram()
 function sh(t,s){const a=g.createShader(t);g.shaderSource(a,s);g.compileShader(a);if(!g.getShaderParameter(a,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(a));g.attachShader(program,a)}
 sh(g.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')
 sh(g.FRAGMENT_SHADER,`precision highp float;
uniform vec2 res;uniform float time;
float hash(vec2 p){return fract(4375.13*sin(dot(p,vec2(17.81,92.73))));}
float waves(vec2 p){
 vec2 a=floor(p), b=fract(p);float z=9.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
 vec2 q=vec2(float(i),float(j));float h=hash(a+q);
 vec2 d=q-b+0.5+0.32*sin(time*0.7+h*vec2(36.,134.));z=min(z,dot(d,d));}
 return z;}
void main(){vec2 uv=gl_FragCoord.xy/res; vec2 p=gl_FragCoord.xy/res.y;
vec3 col=mix(vec3(.018,.46,.78),vec3(.10,.825,.875),smoothstep(.0,.78,uv.y));
col=mix(col,vec3(.51,.946,.93),smoothstep(.73,1.1,uv.y));
p.x+=.016*sin(p.y*27.+time*.38);p.y+=.009*cos(p.x*14.-time*.4);
float w=waves(p*vec2(6.,13.)); col+=vec3(.035,.093,.072)*smoothstep(.16,.7,w);
col+=.029*sin(p.x*10.+p.y*17.+time*.2);
gl_FragColor=vec4(col,1.);}`)
 g.linkProgram(program);if(!g.getProgramParameter(program,g.LINK_STATUS))return
 g.useProgram(program);const buf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW)
 const pos=g.getAttribLocation(program,'p'),tm=g.getUniformLocation(program,'time'),rs=g.getUniformLocation(program,'res')
 g.enableVertexAttribArray(pos);g.vertexAttribPointer(pos,2,g.FLOAT,false,0,0)
 let last=-1000
 function frame(t){requestAnimationFrame(frame)
 if(t-last<55)return
 let d=Math.min(1,1100/innerWidth),w=Math.round(innerWidth*d),h=Math.round(innerHeight*d)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;g.viewport(0,0,w,h);g.uniform2f(rs,w,h)}
 else if(last>0&&(reduced||!$('#play').hidden))return
 last=t;g.uniform1f(tm,t*.001);g.drawArrays(g.TRIANGLES,0,3)}
 frame(0)
}
const gold='<path d="M0-21 6-8 21-6 10 5 13 20 0 13-13 20-10 5-21-6-6-8Z" fill="#ffbf19" stroke="#a25114" stroke-width="3.4" stroke-linejoin="round"/><path d="M0-18 5-6 17-5 1 0-10 16-8 4-18-5-5-6Z" fill="#ffec68"/><path d="m0-14-4 10-10 1" fill="none" stroke="white" stroke-width="2"/>'
const svg=(content,box='-24 -24 48 48')=>`<svg viewBox="${box}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${content}</svg>`
const star=svg(gold)
const icon=(name)=>svg(`<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${({
 book:'<path d="M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1ZM12 6v15"/>',
 volume:'<path d="M3 9h4l6-5v16l-6-5H3ZM17 9q3 3 0 6M20 5q6 7 0 14"/>',
 mute:'<path d="M3 9h4l6-5v16l-6-5H3ZM17 10l5 5m0-5-5 5"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 next:'<path d="M5 12h14m-7-7 7 7-7 7" stroke-width="3.6"/>',
 right:'<path d="m9 5 7 7-7 7" stroke-width="4"/>',left:'<path d="m15 5-7 7 7 7" stroke-width="4"/>',
 close:'<path d="m6 6 12 12M18 6 6 18" stroke-width="3.4"/>',
 play:'<path d="M6 4v16l14-8Z" fill="currentColor"/>',
 tick:'<path d="m4 12 5 5L20 6" stroke-width="4"/>'
 })[name]}</g>`,'0 0 24 24')
const G=(x,y,s,c,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${c}</g>`
const E=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const P=(d,c,stroke='none',w=2)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const U=(id,x=0,y=0,s=1,r=0)=>G(x,y,s,`<use href="#${id}"/>`,r)
const grad=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
const palette=[['#c3f84c','#58bd28','#15894d','#086856'],['#ffe966','#ff8a37','#c34347','#8b345c'],['#a3ffce','#2cd5b8','#288b9b','#235589']]
function defs(k){
 const [lime,grass,mid,dark]=palette[k]
 return `<defs>${grad('sand','#fff499','#f9bc57')+grad('green',lime,grass)+grad('leaf',grass,mid)+grad('trunk','#bb6631','#f5ae46')+grad('lava','#fa7941','#713f55')+grad('rock','#c3d3b5','#658392')+grad('foam','#faffff','#c0edf6')}
 <g id="bush">${E(0,0,32,11,dark)}${each(7,i=>G(0,2,.7+i%3*.21,P('M0 1Q-16-24 0-37Q15-22 0 1',i%2?mid:grass,dark,1.6)+P('M-1-3Q-9-21 0-36',i%2?grass:lime),i*26-78))}</g>
 <g id="palm">${E(1,0,27,7,'#43542d48')}${P('M-10 1Q14-37-6-94L4-95Q27-43 9 1Q1 6-10 1','url(#trunk)','#714025',3)}
 ${each(5,i=>P(`M${1+6*Math.sin(i*.8)} ${-11-i*16}q5 4 12 1`,'none','#a05a2a',3))}
 ${each(8,i=>G(0,-90,(i%2?'-':'')+[.91,.99,1.07,1.05,.8,.89,.7,.77][i]+' '+[1.18,1.22,1,1,.92,1,1,1][i],P('M0 1Q-24-24-44-6L-43-16-50-3Q-63 2-73 15Q-60-45-14-24L-9-17-9-21Q-3-17 0 1','url(#leaf)',dark,2.7)+P('M-3-8Q-48-38-72 12Q-54-48-9-20Z',lime),[41,-37,4,-7,-28,32,-58,61][i]))}
 ${E(0,-85,9,9,'#8d4620')+E(-12,-90,7,7,'#b56528')+E(10,-91,7,7,'#d58235')}</g>
 <g id="stone">${P('M-23 1-20-14-7-23 13-22 24-7 20 3 2 7Z','#51677e','#335368',2)+P('M-23 1-20-14-7-23 13-22 8-8-4 4Z','url(#rock)')+P('M-18-14-6-22 12-21 5-17Z','#f2f4d9')}</g>
 <g id="bloom">${each(5,i=>G(0,0,1,E(0,-5,4,6,'#ff5452'),i*72))}${E(0,0,4,4,'#fff564')}</g>
 <g id="boat">${E(0,5,49,7,'#097caa77')+P('M-44 1Q-2 8 40-2L28 12H-27Z','#a44a28','#773936',3)+P('M-42 1Q0 8 39-2','none','#ffca54',4)+P('M0-2V-65','none','#87472b',4)+P('M-4-56Q-31-34-35-6L-4-3Z','#fffbea','#db985b')+P('M6-49Q32-29 34-9L6-5Z','#ff5946','#ad3435')+P('M6-34 23-26 29-16 6-23Z','#ffefc2')+P('M0-65-23-59 0-54Z','#ff4136')}</g>
 <g id="cloud">${P('M-105 5Q-117-19-77-24Q-71-60-29-49C-12-120 67-84 58-45Q92-52 98-17C152-15 139 23 111 24H-89Q-107 23-105 5','url(#foam)')+P('M-93-6Q-75-28-54-14Q-58-42-23-34Q-1-94 46-53Q9-118-31-49Q-66-59-77-24Z','white')}</g>
 <g id="fox">${E(0,0,36,8,'#85431255')+P('M11-7Q45 2 46-40Q26-44 10-13','#f37520','#753523',3)+P('M44-38Q44-25 38-19L36-25 31-23 30-33Z','#fff5d9')+P('M-18-29Q-25-19-15-2H-6L0-7 6-2H15Q20-15 14-30Z','#f88824','#6f3024',3)+E(0,-16,9,10,'#ffedd2')+P('M-17-32L-33-18-23-16-17-10-8-29','#f8373b','#872634')+P('M-23-31Q0-18 19-28L14-21Q-8-17-23-25Z','#ff4751','#a5262d')+P('M-30-44-37-85Q-32-95-9-71Q0-74 11-71Q34-95 36-83L30-45 35-42Q24-26 0-26Q-24-26-35-42Z','#ff8925','#733527',3)+P('M-30-79-17-68-27-59ZM29-79 17-68 27-59Z','#a44234')+P('M-32-45Q-21-53-4-40H4Q21-54 32-45Q19-26 0-28Q-19-26-32-45','#fff4d6')+E(-15,-48,4,6,'#312338')+E(15,-48,4,6,'#312338')+E(-14,-50,1.6,2,'white')+E(16,-50,1.6,2,'white')+E(0,-40,5,3.6,'#342637')+P('M-5-35Q0-31 5-35','none','#44243a',1.7)+P('M-29-61Q-23-84 0-83Q22-83 28-61','#ffd571','#753d27',3)+P('M-27-69Q-4-62 26-69L29-60H-29Z','#984821')+E(0,-60,39,6,'#7f4327')+E(0,-62,38,5,'#ffc856')+E(1,-83,5,3,'#945827')}</g>
 </defs>`
}


function island(t,k,active){
 const [light,green,mid,dark]=palette[k]
 let seed=999+t*89+k*120,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const shape='M-150 7Q-157-17-119-22Q-119-50-62-49Q-46-68-8-61Q39-75 60-51Q118-52 122-20Q165-10 148 13Q172 44 116 47Q98 71 49 60Q14 81-29 65Q-90 77-102 52Q-165 50-150 7Z'
 const slab=(s,y,f,c='none',w=1)=>G(0,y,s,P(shape,f,c,w))
 const base=slab(1.24,20,'#4bf8e65c')+slab(1.14,20,'#a1fff5','#d6ffff',3)+slab(1.07,20,'#35bed4')+slab(1,14,'#bf6a33','#37616c',4)+slab(1,7,'#ef9743')+slab(1,0,'url(#sand)','#ffe993',4)+
 each(48,i=>{let a=rand()*6.28,r=.7+rand()*.22;return E(Math.cos(a)*140*r,7+Math.sin(a)*59*r,rand()*3+1,1.5,i%2?'#f69f43':'#fff3a6')})+
 G(-4,-7,'.86 .78',P(shape,mid,dark,5))+G(-4,-13,'.87 .81',P(shape,'url(#green)',light,4))+
 P('M-74-24 Q5-75 45-33Q59-17 24-8Q-30 12 24 37L53 50Q37 59 11 52C-89 18 27-26 24-31Q21-46-74-24','#ffe191')
 const hill=(x,y,s)=>G(x,y,s,P('M-55 0-40-45-28-50-20-76 13-82 34-60 50-5Z','#655474','#334d62',3)+P('M-55 0-40-45-28-50-20-76 13-82 2-45-15-39-25-5Z','url(#rock)')+P('M-25-69-21-79 12-85 26-74 24-64 5-68-6-59-13-69Z','url(#green)',mid,3))
 const features=[
 hill(54,-48,.67)+U('palm',-88,-13,'0.94 0.96',-12)+U('palm',86,-28,'-.73 .73',-3)+U('palm',117,3,'-.55 .55',-16),
 hill(-25,-42,1.1)+hill(15,-37,1.36)+U('palm',-101,-6,.68,-15)+U('palm',86,-24,.67,20)+
 G(0,-48,1,each(4,i=>P(`M${-64+8*i} ${-i*17}h${128-16*i}v-19H${-64+8*i}Z`,'url(#rock)','#435266',3))+P('M-40-69V-115H38V-69Z','#7b9194','#435266',4)+P('M-50-109V-126H48V-109Z','url(#green)',dark,3)+P('M-17-48V-84Q0-108 17-84V-48Z','#274154','#f3bd51',4)+G(0,-111,.62,gold)),
 hill(40,-33,1.26)+hill(-34,-30,1.65)+hill(-78,-15,.73)+P('M-47-147Q-54-96-34-64L-42-36H8Q-6-96-13-146Z','#86f8ff','#efffff',4)+P('M-40-142Q-46-102-27-58L-27-40H-4L-24-142Z','#30b3f3')+E(-20,-40,48,12,'#edffff')+U('palm',93,-12,.85,18)+U('palm',-110,-7,.58,-16),
 G(-10,-35,1,P('M-107 9Q-49-49-35-126L35-126Q51-53 112 3Z','url(#lava)','#483958',4)+P('M-83-8-43-60-24-72-5-119 16-62 55-31 30-40 1-48-41-23Z','#914452')+P('M-40-114-33-132Q2-143 36-132L46-96 27-111 16-76 5-117-4-108-15-121-53-67Z','#ff541c','#ffb333',3)+E(0,-131,32,5,'#ffed56')+each(10,i=>E(rand()*86-43,-137-rand()*44,3,5,'#ff8b2f')))+U('palm',-106,6,.6,-23)+U('stone',95,-9,1.6)
 ][t]
 return base+each(9,i=>U('bush',i*25-100,-32-Math.sin(i*.39)*15,.72+rand()*.5))+features+
 each(12,i=>U('bush',i*20-110,-8-Math.sin(i*.28)*21,.6+rand()*.43))+
 U('stone',-123,24,.74)+U('stone',-142,30,.48)+U('bush',-84,21,.87)+U('bush',-55,31,.58)+U('bloom',-88,5,.8)+U('bloom',-74,12,.57)+U('stone',100,24,.87)+U('bush',78,28,.72)+U('bloom',89,17,.68)+U('bloom',65,22,.45)+
 P('M-146 46q17 21 45 16M11 85q20 1 42-9M125 61q38-6 38-31','none','white',4)+
 (active?U('fox',-72,6,1.13)+G(70,-16,1,P('M0 0V-109','none','#783924',6)+P('M2-107Q37-119 67-99L51-88 62-72Q32-87 2-74Z','#ff4848','#ac2c3b',3)+E(0,-109,6,6,'#ffc935')+G(24,-93,.52,gold)):'')
}
function mapArt(w,h,k,points){
 let seed=420,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const small=w<700,unit=small?.67:Math.min(1.4,w/1250,h/745)
 let a=defs(k)+each(115,i=>{
 const x=rand()*w,y=rand()*h
 return i%5?P(`M${x} ${y}q5 3 11 0t12 0`,'none','#ceffff5e',2.5):G(x,y,.4+rand()*.6,P('M0-12 2-2 10 0 2 2 0 12-2 2-10 0-2-2Z','#ffffffcb'))
 })
 a+=each(5,i=>U('cloud',[0,.14,.8,.98,.06][i]*w,[.11,.035,.014,.16,.04][i]*h,unit*[1.6,1,1.45,1.55,1.45][i]))
 a+=each(3,i=>G(w*(small?.09:.23)+i*28*unit,h*.19+Math.sin(i*4)*12,unit*(1-i*.1),P('M-12 0Q-3-3 0 5Q4-4 12-4','none','#247e98',3)))
 const islet=(x,y,s)=>G(x*w,y*h,s*unit,E(0,6,69,20,'#c5fff9')+E(0,3,60,17,'#39bfd0')+E(0,0,53,14,'#ffd578')+U('stone',-18,-7,1.2)+U('palm',9,-5,.64,16)+U('bush',16,-3,.66)+U('stone',34,1,.6))
 if(!small)a+=islet(.055,.39,.79)+islet(.94,.74,.8)+islet(.52,.32,.43)+U('stone',.11*w,h*.445,.5)
 a+=`<g class="boat">${U('boat',w*(small?.84:.465),h*(small?.66:.695),unit*.9,-7)}${U('boat',w*(small?.16:.69),h*(small?.36:.245),unit*.55,4)}</g>`
 let road=''
 for(let i=0;i<3;i++){
 const [x,y]=points[i],[X,Y]=points[i+1],ax=(x+X)/2,ay=(y+Y)/2
 road+=small?`M${x} ${y}C${x} ${Y-42} ${X} ${y+42} ${X} ${Y}`:`M${x} ${y}C${ax+80*unit} ${y+85*unit} ${ax-80*unit} ${Y+50*unit} ${X} ${Y}`
 }
 a+=`<path d="${road}" fill="none" stroke="#137ca5" opacity=".54" stroke-width="${9*unit}" stroke-linecap="round" stroke-dasharray="${12*unit} ${21*unit}"/><path d="${road}" transform="translate(0 -2)" fill="none" stroke="#fff9db" stroke-width="${7*unit}" stroke-linecap="round" stroke-dasharray="${12*unit} ${21*unit}"/>`
 const order=[3,2,1,0].sort((i,j)=>points[i][1]-points[j][1])
 for(let i of order){let [x,y,s]=points[i];a+=G(x,y,s,island((i+k)%4,k,k*4+i===selected))}
 a+=each(2,i=>G(i?w:0,h,`${i?-1:1} ${1}`,each(10,j=>G(-14,32,unit*(small?.58:1)*(1+rand()*.43),P('M0 0Q-40-85 0-180Q32-139 24-90L10-99 24-72Q28-28 0 0','#087563','#085567',3)+P('M0 0Q-39-84 0-180Q-9-94 0 0','#12a776')+P('M0-13Q-10-84 0-172','none','#095b64',2),j*11-18))))
 return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${a}</svg>`
}

