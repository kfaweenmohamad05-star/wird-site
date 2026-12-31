// إشعارات وِرد عبر OneSignal (تصل حتى والتطبيق مغلق)
(function(){
  const APP_ID='b3d26ac9-b886-4271-9c9a-1658d1a8c0f7';
  const sdk=document.createElement('script'); sdk.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js'; sdk.defer=true; document.head.appendChild(sdk);
  const base=location.pathname.replace(/[^/]*$/,''); // مثل /my-website/
  let OS=null, initError='';
  sdk.onerror=()=>{initError='تعذر تحميل ملف OneSignal (قد يكون مانع إعلانات)'};
  window.OneSignalDeferred=window.OneSignalDeferred||[];
  window.OneSignalDeferred.push(async function(o){
    try{ await o.init({appId:APP_ID,serviceWorkerPath:base.slice(1)+'push/onesignal/OneSignalSDKWorker.js',serviceWorkerParam:{scope:base+'push/onesignal/'}}); }catch(e){initError=String(e&&e.message||e);return}
    OS=o; paint(); sync(); o.User.PushSubscription.addEventListener('change',()=>{paint();sync()});
  });
  const on=()=>!!(OS&&OS.User.PushSubscription.optedIn&&OS.User.PushSubscription.id);
  // إبلاغ السكربت بمدينة المستخدم حتى يرسل بمواقيتها
  let tries=0;
  async function sync(){
    if(!on())return;
    const id=OS.User.PushSubscription.id, place=selectedPrayerPlace();
    const r=await wirdMail({action:'subscribe',sub:id,city:selectedPrayerCity()[0],country:place.country,method:place.method});
    paint();
    const b=document.getElementById('wird-notify-btn');
    if(r.ok){tries=0;if(b)b.textContent='🔔 الإشعارات مفعّلة ومسجّلة ✓ (اضغط للإيقاف)';return}
    if(b)b.textContent='⚠️ لم يكتمل التسجيل: '+r.message;
    if(++tries<4)setTimeout(sync,5000);
  }
  function paint(){
    const b=document.getElementById('wird-notify-btn'); if(!b)return;
    const v=on(); b.textContent=v?'🔔 الإشعارات مفعّلة (اضغط للإيقاف)':'🔕 تفعيل الإشعارات';
    b.style.background=v?'#0f9f6e':'transparent'; b.style.color=v?'#fff':'var(--text)'; b.setAttribute('aria-pressed',v);
  }
  async function toggle(){
    const ios=/iPhone|iPad|iPod/.test(navigator.userAgent), app=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
    if(ios&&!app)return alert('على الآيفون: افتح الموقع في Safari، اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية»، وافتح وِرد من الأيقونة الجديدة.');
    if(!OS)return alert('خدمة الإشعارات لم تبدأ.\nالسبب: '+(initError||'ما زالت تُحمّل')+'\nالإشعارات مدعومة: '+('PushManager'in window?'نعم':'لا'));
    try{
      if(on()){const id=OS.User.PushSubscription.id;await OS.User.PushSubscription.optOut();await wirdMail({action:'unsubscribe',sub:id});}
      else{
        await OS.Notifications.requestPermission();
        if(!OS.Notifications.permission)return alert('لم يتم السماح بالإشعارات. فعّلها من إعدادات المتصفح.');
        await OS.User.PushSubscription.optIn(); setTimeout(()=>{paint();sync()},3000);
      }
    }catch(e){alert('تعذر تغيير حالة الإشعارات، حاول مرة أخرى.')}
    paint();
  }
  const f=document.getElementById('set-font');
  if(f){const b=document.createElement('button');b.type='button';b.id='wird-notify-btn';
    b.style.cssText='width:100%;padding:13px;margin:10px 0;border-radius:14px;border:1px solid var(--border);font-weight:700;font-size:15px;cursor:pointer';
    b.onclick=toggle;f.parentElement.before(b);paint();}
  document.getElementById('prayer-city')?.addEventListener('change',()=>setTimeout(sync,500));
  document.getElementById('prayer-country')?.addEventListener('change',()=>setTimeout(sync,500));
})();
