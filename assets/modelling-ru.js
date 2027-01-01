;(function interactive(){
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
for(let button of all('.copy'))button.onclick=async()=>{
 let p=button.closest('aside').querySelector('p'),success=false
 try{await navigator.clipboard.writeText(p.innerText);success=true}
 catch{
  let sel=getSelection(),range=document.createRange()
  range.selectNodeContents(p);sel.removeAllRanges();sel.addRange(range)
  try{success=document.execCommand('copy')}catch{}
  if(success)sel.removeAllRanges()
 }
 button.textContent=success?'Скопировано ✓':'Текст выделен'
 setTimeout(()=>button.textContent='Скопировать',2400)
}
const form=$('.calc'),out=form.querySelector('output')
function calculate(){
 const [base,n,pix,w]=Array.from(form.querySelectorAll('input')).map(i=>Number(i.value.trim().replace(',','.').replace(/\s/g,'')))
 if(![base,n,pix,w].every(x=>x>0&&Number.isFinite(x))||pix>=w){out.textContent='Введите положительные числа. Ширина листа должна быть больше расстояния между осями.';return}
 const f=(x,d=2)=>x.toLocaleString('ru-RU',{minimumFractionDigits:d,maximumFractionDigits:d})
 let res=base/n/pix
 out.innerHTML=`<b>Ширина подложки ${f(w*res)} мм</b>База модели ${f(base/n)} мм · ${f(res,6)} мм/пиксель`
}
form.oninput=calculate;form.onreset=()=>requestAnimationFrame(calculate);form.onsubmit=e=>e.preventDefault();calculate()
const curves=window.bimmerCurves
let canvas=$('canvas'),c=canvas.getContext('2d'),focus='all',yaw=34,pitch=17
let angles={angle:[34,17],side:[0,0],top:[0,90],front:[90,0],back:[-90,0]}
let deg=Math.PI/180
const paths=[]
for(let [name,v] of Object.entries(curves)){
 for(let mirror of (v.m?[1,-1]:[1])){
 let points=v.p.map(triple=>triple.map(([x,y,z])=>[x*mirror,y,z]))
 if(v.loop)points.push(points[0])
 paths.push({code:name.split(' ')[0],points,mirror})
 }
}
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(window.devicePixelRatio||1,3)
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h)
 const cy=Math.cos(yaw*deg),sy=Math.sin(yaw*deg),cp=Math.cos(pitch*deg),sp=Math.sin(pitch*deg)
 const project=([x,y,z])=>[y*cy+x*sy,(x*cy-y*sy)*sp-z*cp]
 let color=({code})=>focus==='hood'?({H01:'#ffd269',H02:'#58eeed'})[code]:focus==='glass'&&code==='G10'?'#ffcf64':null
 let visible=paths.filter(o=>!(o.mirror<0&&Math.abs(sy)<.00001&&Math.abs(sp)<.00001))
 let target=focus==='all'?visible:visible.filter(color)
 let pts=target.flatMap(o=>o.points.map(p=>project(p[0])))
 const bounds=i=>{let vs=pts.map(p=>p[i]);return [Math.min(...vs),Math.max(...vs)]}
 const [l,r]=bounds(0),[t,b]=bounds(1)
 const scale=Math.min(w/Math.max(15,r-l),h/Math.max(15,b-t))*(focus==='all'?.89:.77)
 function screen(p){let [x,y]=project(p);return [w/2+(x-(l+r)/2)*scale,h/2+(y-(t+b)/2)*scale]}
 c.lineJoin='round';c.lineCap='round'
 for(let highlight of [false,true])for(let o of visible){
 const col=color(o);if(Boolean(col)!==highlight)continue
 const p=o.points
 const depth=p.reduce((z,[[x,y]])=>z+(x*cy-y*sy)*cp,0)/p.length
 c.globalAlpha=highlight?1:Math.min(1,Math.max(.28,.76+depth/115))
 c.strokeStyle=col||(focus!=='all'?'#88bdd251':/^[FR]$/.test(o.code)?'#9fbfd790':/^G/.test(o.code)?'#98e6f4bc':'#70d7c9c9')
 c.lineWidth=highlight?(w>500?2.5:1.7):(w>500?1.05:.78)
 c.beginPath();c.moveTo(...screen(p[0][0]))
 for(let i=1;i<p.length;i++)c.bezierCurveTo(...screen(p[i-1][2]),...screen(p[i][1]),...screen(p[i][0]))
 c.stroke()
 }
 c.globalAlpha=1
}
function select(group,id){for(let b of all(`[data-${group}]`))b.setAttribute('aria-pressed',b.dataset[group]===id)}
for(let button of all('[data-turn]'))button.onclick=()=>{
 const a=button.dataset.turn;[yaw,pitch]=angles[a];select('turn',a);draw()
}
function update(){
 $('#legend').textContent={all:'Выберите участок, чтобы приблизить его.',hood:'Жёлтым выделен гребень, бирюзовым — основание ската.',glass:'Жёлтым выделен контур бокового окна.'}[focus]
 draw()
}
for(let button of all('[data-focus]'))button.onclick=()=>{focus=button.dataset.focus;select('focus',focus);update()}
let last
function drag(x,y){
 yaw+=x;pitch=Math.max(-90,Math.min(90,pitch+y))
 select('turn','free');draw()
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=[e.clientX,e.clientY,e.pointerId]}
canvas.onpointermove=e=>{
 if(!last||last[2]!==e.pointerId)return
 drag((e.clientX-last[0])*.45,(e.clientY-last[1])*.4)
 last=[e.clientX,e.clientY,e.pointerId]
}
canvas.onlostpointercapture=()=>last=null
canvas.onkeydown=e=>{let step={ArrowUp:[0,5],ArrowDown:[0,-5],ArrowRight:[5,0],ArrowLeft:[-5,0]}[e.key];if(step){e.preventDefault();drag(...step)}}
new ResizeObserver(draw).observe(canvas);update()
})()
