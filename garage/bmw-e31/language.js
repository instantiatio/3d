(()=>{
 const key='instantiatio.garage.lang'
 const button=document.getElementById('lang')
 try{if(localStorage.getItem(key)==='en')button.click()}catch{}
 button.addEventListener('click',()=>{try{localStorage.setItem(key,document.documentElement.lang)}catch{}})
})()
