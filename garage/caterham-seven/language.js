(()=>{
 try{if(localStorage.getItem('instantiatio.garage.lang')!=='en')return}catch{return}
 document.documentElement.lang='en'
 const labels=new Map(Object.entries({
  'Интерактивная модель Caterham. Вращайте мышью или касанием.':'Interactive Caterham model. Drag or swipe to rotate.',
  'Автовращение':'Auto-rotate','Тёмная студия':'Dark studio','Светлая студия':'Light studio','Сменить свет':'Switch lighting',
  'Управление':'Controls','Во весь экран':'Fullscreen','Выйти из полноэкранного режима':'Exit fullscreen','Загружаю модель…':'Loading model…',
  'Шасси':'Chassis','Ракурс':'View','Три четверти':'Three-quarter','Спереди':'Front','Сбоку':'Side','Сзади':'Rear','Сверху':'Top','Только шасси':'Chassis only',
  'Разборка':'Exploded view','Разборка автомобиля':'Disassembly progress','Запустить разборку':'Disassemble','Запустить сборку':'Reassemble','Пауза':'Pause',
  'В сборе':'Built','Капот':'Bonnet','Крылья':'Wings','Колёса':'Wheels','Салон':'Interior','Двигатель':'Engine',
  'Собрать и вернуть исходный вид':'Reassemble and reset view','Отдалить':'Zoom out','Приблизить':'Zoom in','Закрыть':'Close','Как управлять':'Controls',
  'Не удалось открыть 3D. Проверьте поддержку WebGL 2 в браузере и перезагрузите страницу.':'Could not load 3D. Check WebGL 2 support and reload.',
  'Визуальная разборка модели v06. Траектории условны.':'Illustrative disassembly of model v06. Parts follow simplified paths.'
 }))
 const help=['Drag with a mouse or one finger to orbit. Use the wheel or pinch to zoom. Right-drag or use two fingers to pan.',
 'Move the slider in either direction, or select a stage. Press play to start or pause. Play from 100% to put the car back together.',
 'Choose Chassis only in the View menu to isolate the frame and suspension. Choose another view to leave this mode. Press R to reset.']
 document.querySelectorAll('dialog p').forEach((el,i)=>el.textContent=help[i])
 function translate(e){
  for(let k of ['title','aria-label']){
   const val=e.getAttribute(k)
   if(labels.has(val))e.setAttribute(k,labels.get(val))
  }
  for(let t of e.childNodes)if(t.nodeType===Node.TEXT_NODE&&labels.has(t.data.trim()))t.data=labels.get(t.data.trim())
 }
 const observer=new MutationObserver(ms=>ms.forEach(m=>translate(m.target)))
 document.querySelectorAll('button,button span,label,canvas,input,#notice,dialog small').forEach(e=>{
  translate(e)
  observer.observe(e,{childList:true,attributes:true,attributeFilter:['aria-label','title']})
 })
})()
