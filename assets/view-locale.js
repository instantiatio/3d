;(function viewer(){
 const url=new URL(location.href)
 const requested=url.searchParams.get('lang')
 const explicit=requested==='ru'||requested==='en'
 const key='instantiatio.garage.lang'
 if(explicit)try{localStorage.setItem(key,requested)}catch{}
 document.addEventListener('DOMContentLoaded',()=>{
  const back=document.querySelector('a[href="../../"]'),toggle=document.getElementById('lang')
  const isSeven=location.pathname.includes('caterham-seven')
  function refresh(){
   const lang=document.documentElement.lang
   if(back)back.href=lang==='ru'?'../../ru/#garage':'../../#garage'
   if(explicit&&url.searchParams.get('lang')!==lang){
    url.searchParams.set('lang',lang)
    history.replaceState(history.state,'',url)
   }
  }
  function init(){
   if(isSeven&&!document.body.dataset.ready)return
   if(explicit&&document.documentElement.lang!==url.searchParams.get('lang'))toggle.click()
   refresh()
  }
  if(isSeven)new MutationObserver(init).observe(document.body,{attributes:true,attributeFilter:['data-ready']})
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  init()
  addEventListener('pageshow',init)
 })
})()
