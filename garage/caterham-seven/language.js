// The embedded Seven viewer updates several labels in Russian during playback.
(()=>{
 const key='instantiatio.garage.lang',button=document.getElementById('locale')
 const ru=new Map(Object.entries({
  "Interactive Caterham model. Drag or swipe to rotate.": "Интерактивная модель Caterham. Вращайте мышью или касанием.",
  "Auto-rotate": "Автовращение",
  "Dark studio": "Тёмная студия",
  "Light studio": "Светлая студия",
  "Switch lighting": "Сменить свет",
  "Controls": "Управление",
  "Fullscreen": "Во весь экран",
  "Exit fullscreen": "Выйти из полноэкранного режима",
  "Loading model…": "Загружаю модель…",
  "Chassis": "Шасси",
  "View": "Ракурс",
  "Three-quarter": "Три четверти",
  "Front": "Спереди",
  "Side": "Сбоку",
  "Rear": "Сзади",
  "Top": "Сверху",
  "Chassis only": "Только шасси",
  "Exploded view": "Разборка",
  "Disassembly progress": "Разборка автомобиля",
  "Disassemble": "Запустить разборку",
  "Reassemble": "Запустить сборку",
  "Pause": "Пауза",
  "Built": "В сборе",
  "Bonnet": "Капот",
  "Wings": "Крылья",
  "Wheels": "Колёса",
  "Interior": "Салон",
  "Engine": "Двигатель",
  "Reassemble and reset view": "Собрать и вернуть исходный вид",
  "Zoom out": "Отдалить",
  "Zoom in": "Приблизить",
  "Close": "Закрыть",
  "Could not load 3D. Check WebGL 2 support and reload.": "Не удалось открыть 3D. Проверьте поддержку WebGL 2 в браузере и перезагрузите страницу.",
  "Illustrative disassembly of model v06. Parts follow simplified paths.": "Визуальная разборка модели v06. Траектории условны.",
  "How to use the viewer": "Как управлять",
  "Drag with a mouse or one finger to orbit. Use the wheel or pinch to zoom. Right-drag or use two fingers to pan.": "Вращайте машину мышью или пальцем. Для приближения используйте колёсико или разведите два пальца. Чтобы сдвинуть вид, тяните правой кнопкой мыши или двумя пальцами.",
  "Move the slider in either direction, or select a stage. Press play to start or pause. Play from 100% to put the car back together.": "Двигайте ползунок в обе стороны или выберите название этапа. Кнопка ▶ запускает показ и ставит его на паузу. В конце она запускает сборку.",
  "Choose Chassis only in the View menu to isolate the frame and suspension. Choose another view to leave this mode. Press R to reset.": "В меню «Ракурс» можно оставить только раму и ходовую. Другой ракурс вернёт все детали. Клавиша R восстанавливает исходный вид."
}))
 const en=new Map(Array.from(ru,([a,b])=>[b,a]))
 let selected
 function translate(el){
  const labels=selected==='ru'?ru:en
  for(const attr of ['title','aria-label']){
   const val=el.getAttribute(attr)
   if(labels.has(val))el.setAttribute(attr,labels.get(val))
  }
  for(const node of el.childNodes)if(node.nodeType===Node.TEXT_NODE&&labels.has(node.data.trim()))node.data=labels.get(node.data.trim())
 }
 const controls=document.querySelectorAll('button:not(#locale),button span,label,canvas,input,#notice,dialog small,dialog p,dialog h2')
 const observer=new MutationObserver(changes=>changes.forEach(change=>translate(change.target)))
 for(const el of controls)observer.observe(el,{childList:true,attributes:true,attributeFilter:['aria-label','title']})
 function apply(lang){
  selected=lang
  document.documentElement.lang=lang
  button.lang=lang==='en'?'ru':'en'
  button.textContent=button.lang.toUpperCase()
  button.setAttribute('aria-label',lang==='en'?'Русский':'English')
  controls.forEach(translate)
 }
 button.onclick=()=>{apply(button.lang);try{localStorage.setItem(key,selected)}catch{}}
 function restore(){try{apply(localStorage.getItem(key)==='ru'?'ru':'en')}catch{apply('en')}}
 restore()
 addEventListener('pageshow',restore)
})()
