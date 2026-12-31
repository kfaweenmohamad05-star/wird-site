// عدّاد المتصلين الآن
(function(){
  const URL_='https://script.google.com/macros/s/AKfycbzdUgXjOLHB_dSZO_DcMKDRec9VIUlY2ym0gGoELNxBHiTGh7wG0ywYTdL-D4AnzAEfAw/exec';
  let device=null; try{device=localStorage.getItem('wird_device')}catch(e){}
  if(!device){device=(Math.random().toString(36).slice(2)+Date.now().toString(36)).slice(0,24);try{localStorage.setItem('wird_device',device)}catch(e){}}
  const id=device+'.'+Math.random().toString(36).slice(2,8); // رقم خاص بهذه الصفحة
  let seq=0,box=null;
  function show(n){
    const t=document.querySelector('.header .brand-text'); if(!t)return;
    if(!box){box=document.createElement('div');box.id='wird-online';box.innerHTML='<i></i><span></span>';t.appendChild(box);}
    box.hidden=!(n>0); if(n>0)box.lastChild.textContent='المتصلون الآن: '+n;
  }
  async function ping(){
    if(document.hidden||!navigator.onLine)return show(0);
    const mine=++seq;
    try{
      const r=await (await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'ping',id:id})})).json();
      if(mine===seq)show(r.ok?r.online:0);
    }catch(e){if(mine===seq)show(0)}
  }
  // إبلاغ الخادم فور الخروج
  function leave(){seq++;navigator.sendBeacon(URL_,JSON.stringify({action:'leave',id:id}));}
  document.addEventListener('visibilitychange',()=>document.hidden?leave():ping());
  addEventListener('pagehide',leave);
  addEventListener('pageshow',e=>{if(e.persisted)ping()});
  addEventListener('offline',()=>show(0)); addEventListener('online',ping);
  ping(); setInterval(ping,30000);
})();
