// تنبيهات وِرد (تعمل ما دام التطبيق مفتوحاً أو في الخلفية القريبة)
(function(){
  const KEY='wird_notify', AR={Fajr:'الفجر',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};
  const on=()=>{try{return localStorage.getItem(KEY)==='1'&&Notification.permission==='granted'}catch(e){return false}};
  async function send(title,body,tag){
    const o={body,tag,icon:'icon-192.png',badge:'icon-192.png',dir:'rtl',lang:'ar'};
    try{(await navigator.serviceWorker.ready).showNotification(title,o)}catch(e){try{new Notification(title,o)}catch(_){}}
  }
  function once(tag,ts,title,body){
    const late=Date.now()-ts, k='wird_sent_'+tag, day=new Date(ts).toDateString();
    if(late<0||late>15*60000||localStorage.getItem(k)===day)return;
    localStorage.setItem(k,day); send(title,body,tag);
  }
  function check(){
    if(!on()||typeof prayerTimes==='undefined'||!Object.keys(prayerTimes).length)return;
    const at=k=>prayerTargetTimestamp(prayerTimes[k]);
    for(const k in AR) if(prayerTimes[k]) once(k,at(k),'حان وقت صلاة '+AR[k],'حيّ على الصلاة، حيّ على الفلاح');
    once('morning',at('Fajr')+30*60000,'أذكار الصباح ☀️','ابدأ يومك بذكر الله');
    once('evening',at('Asr')+30*60000,'أذكار المساء 🌙','لا تنسَ أذكار المساء');
    const eight=new Date();eight.setHours(20,0,0,0);
    const ramadan=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}).format(new Date())==='9';
    once('motivate',eight.getTime(),ramadan?'ورد رمضان 🌙':'واصل حفظك 📖',ramadan?'أكمل وردك اليومي من القرآن':'صفحة اليوم تقرّبك من الختمة');
  }
  function row(){
    const f=document.getElementById('set-font'); if(!f||document.getElementById('wird-notify-btn'))return;
    const b=document.createElement('button');b.type='button';b.id='wird-notify-btn';
    b.style.cssText='width:100%;padding:13px;margin:10px 0;border-radius:14px;border:1px solid var(--border);font:700 15px inherit;cursor:pointer';
    const paint=()=>{const v=on();b.textContent=v?'🔔 الإشعارات مفعّلة (اضغط للإيقاف)':'🔕 تفعيل الإشعارات';b.style.background=v?'#0f9f6e':'transparent';b.style.color=v?'#fff':'var(--text)';b.setAttribute('aria-pressed',v)};
    b.onclick=async()=>{
      if(on()){localStorage.setItem(KEY,'0');return paint()}
      if(!('Notification'in window))return alert('متصفحك لا يدعم الإشعارات. على الآيفون ثبّت التطبيق على الشاشة الرئيسية أولاً.');
      if(await Notification.requestPermission()!=='granted')return alert('لم يتم السماح بالإشعارات. فعّلها من إعدادات المتصفح.');
      localStorage.setItem(KEY,'1');paint();send('وِرد','تم تفعيل الإشعارات ✓','welcome');check();
    };
    f.parentElement.before(b);paint();
  }
  row(); setInterval(check,20000); document.addEventListener('visibilitychange',check);
})();
