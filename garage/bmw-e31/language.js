// Align the bundled viewer's initial toggle state with the English HTML before saving any user choice.
(()=>{
 const key='instantiatio.garage.lang'
 const button=document.getElementById('lang')
 for(const b of document.querySelectorAll('.env button'))b.dataset.ru=b.querySelector('span').dataset.ru
 let restoring=true
 function describe(){
  button.lang=button.textContent.toLowerCase()
  button.title=button.lang==='en'?'English':'Русский'
 }
 function restore(){
  restoring=true
  let lang='en'
  try{if(localStorage.getItem(key)==='ru')lang='ru'}catch{}
  if(document.documentElement.lang!==lang)button.click()
  describe()
  restoring=false
 }
 button.click()
 button.addEventListener('click',()=>{
  describe()
  if(!restoring)try{localStorage.setItem(key,document.documentElement.lang)}catch{}
 })
 restore()
 addEventListener('pageshow',restore)
})()
