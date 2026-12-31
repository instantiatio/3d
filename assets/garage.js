const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
function read(k){try{return localStorage.getItem('instantiatio.garage.'+k)}catch{}}
function save(k,v){try{localStorage.setItem('instantiatio.garage.'+k,v)}catch{}}
function language(lang){
 document.documentElement.lang=lang
 for(const b of all('.locale button'))b.setAttribute('aria-pressed',b.lang===lang)
 for(const e of all('[data-ru]')){
  e.dataset.en??=e.textContent
  e.textContent=e.dataset[lang]
 }
 for(const e of all('[data-ru-title]')){
  e.dataset.orig??=e.title
  e.title=lang==='ru'?e.dataset.ruTitle:e.dataset.orig
  e.setAttribute('aria-label',e.title)
 }
}
function layout(view){
 $('#cars').classList.toggle('list',view==='list')
 for(const b of all('.views button'))b.setAttribute('aria-pressed',view===b.id)
}
for(const b of all('.locale button'))b.onclick=()=>{save('lang',b.lang);language(b.lang)}
for(const b of all('.views button'))b.onclick=()=>{layout(b.id);save('view',b.id)}
$('#about').onclick=()=>$('dialog').showModal()
$('#close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{
 const r=e.currentTarget.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close()
}
for(const scene of all('.scene')){
 const names=scene.dataset.gallery.split(','),image=scene.querySelector('img'),card=scene.parentElement,link=card.querySelector('a')
 const pages=document.createElement('div')
 pages.className='pages'
 let n=0,down=null,block=0
 function show(i){
  n=(i+names.length)%names.length
  image.src='assets/'+names[n]+'.jpg'
  Array.from(pages.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===n))
 }
 function button(root,cls,ru,en,action){
  const b=document.createElement('button')
  b.className=cls;b.title=en;b.dataset.ruTitle=ru;b.onclick=action;root.appendChild(b);return b
 }
 for(const sign of [-1,1]){
  const next=sign>0
  const b=button(scene,'step '+(next?'next':'prev'),next?'Следующий ракурс':'Предыдущий ракурс',next?'Next image':'Previous image',()=>show(n+sign))
  b.innerHTML='<svg><use href="#chevron"/></svg>'
 }
 scene.append(pages)
 names.forEach((_,i)=>button(pages,'','Ракурс '+(i+1),'Image '+(i+1),()=>show(i)))
 show(0)
 link.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;down=[e.clientX,e.clientY];block=0})
 link.addEventListener('pointerup',e=>{
  if(!down||!e.isPrimary||$('#cars').classList.contains('list'))return
  let dx=e.clientX-down[0],dy=e.clientY-down[1];down=null
  if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.4){block=performance.now()+500;show(n+(dx<0?1:-1))}
 })
 link.addEventListener('pointercancel',()=>down=null)
 link.addEventListener('click',e=>{if(e.detail&&performance.now()<block)e.preventDefault()})
}
function restore(){layout(read('view')==='list'?'list':'grid');language(read('lang')==='ru'?'ru':'en')}
restore()
addEventListener('pageshow',restore)
