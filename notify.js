// إشعارات وِرد عبر OneSignal (تصل حتى والتطبيق مغلق)
(function(){
  const APP_ID='b3d26ac9-b886-4271-9c9a-1658d1a8c0f7';
  const sdk=document.createElement('script'); sdk.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js'; sdk.defer=true; document.head.appendChild(sdk);
  const base=location.pathname.replace(/[^/]*$/,''); // مثل /my-website/
  let OS=null;
  window.OneSignalDeferred=window.OneSignalDeferred||[];
  window.OneSignalDeferred.push(async function(o){
    await o.init({appId:APP_ID,serviceWorkerPath:base.slice(1)+'push/onesignal/OneSignalSDKWorker.js',serviceWorkerParam:{scope:base+'push/onesignal/'}});
    OS=o; paint(); sync(); o.User.PushSubscription.addEventListener('change',()=>{paint();sync()});
  });
  const on=()=>!!(OS&&OS.User.PushSubscription.optedIn&&OS.User.PushSubscription.id);
  // إبلاغ السكربت بمدينة المستخدم حتى يرسل بمواقيتها
  async function sync(){
    if(!on())return;
    const place=selectedPrayerPlace();
    const r=await wirdMail({action:'subscribe',sub:OS.User.PushSubscription.id,city:selectedPrayerCity()[0],country:place.country,method:place.method});
    if(!r.ok)console.warn('subscribe:',r.message);
  }
  function paint(){
    const b=document.getElementById('wird-notify-btn'); if(!b)return;
    const v=on(); b.textContent=v?'🔔 الإشعارات مفعّلة (اضغط للإيقاف)':'🔕 تفعيل الإشعارات';
    b.style.background=v?'#0f9f6e':'transparent'; b.style.color=v?'#fff':'var(--text)'; b.setAttribute('aria-pressed',v);
  }
  async function toggle(){
    if(!OS)return alert('خدمة الإشعارات لم تجهز بعد. تأكد من الإنترنت. على الآيفون ثبّت التطبيق أولاً ثم افتحه من الشاشة الرئيسية.');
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
