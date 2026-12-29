from pathlib import Path
p=Path('/mnt/data/wirdwork/index.html')
s=p.read_text()
old='''/* Prayer times page */
#prayer-page{position:fixed;inset:0;z-index:1200;display:none;overflow:auto;background:var(--bg);padding:24px 16px 40px}
#prayer-page.open{display:block}
.prayer-wrap{max-width:760px;margin:0 auto}
.prayer-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:22px}
.prayer-top h2{font:700 27px 'Amiri',serif;color:var(--gold)}
.prayer-close,.prayer-action{border:1px solid var(--border-strong);background:var(--surface);color:var(--text);border-radius:12px;padding:10px 15px;font:700 14px 'Tajawal',sans-serif;cursor:pointer}
.prayer-hero{background:linear-gradient(135deg,#0D2340,#102C37);border:1px solid var(--border-strong);border-radius:20px;padding:22px;text-align:center;margin-bottom:16px}
.prayer-date{color:#B8C8E0;font-size:14px}.prayer-next{font:700 26px 'Amiri',serif;margin:8px 0;color:#fff}.prayer-count{font-size:17px;color:#9FE8DC}
.prayer-list{display:grid;gap:10px;margin:16px 0}
.prayer-item{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;background:var(--surface);border:1px solid var(--border);border-radius:15px}
.prayer-item.next{border-color:var(--gold);background:linear-gradient(110deg,rgba(0,217,255,.10),var(--surface))}
.prayer-item strong{font-size:17px}.prayer-item time{font-size:18px;color:var(--gold);font-weight:800;direction:ltr}
.prayer-controls{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:18px;margin-top:16px}
.prayer-controls h3{margin-bottom:8px}.prayer-controls p{font-size:13px;line-height:1.8;color:var(--text-2);margin:7px 0 12px}
.prayer-toggle{width:100%;border:0;border-radius:12px;padding:14px;background:var(--gold);color:#07111D;font:800 16px 'Tajawal',sans-serif;cursor:pointer}
.prayer-toggle.off{background:var(--border-strong);color:var(--text)}
.prayer-audio-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px}.prayer-audio-row input{max-width:100%;color:var(--text)}
.prayer-status{font-size:13px;color:var(--text-2);margin-top:10px;line-height:1.7}
.prayer-reload{margin-top:12px}
@media(min-width:700px){#prayer-page{padding:34px 28px}.prayer-list{grid-template-columns:1fr 1fr}.prayer-item:last-child{grid-column:1/-1}}'''
new='''/* Prayer times page */
#prayer-page{position:fixed;inset:0;z-index:1200;display:none;overflow:auto;background:var(--bg);padding:24px 16px 40px}
#prayer-page.open{display:block}
.prayer-wrap{max-width:760px;margin:0 auto}
.prayer-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:22px}
.prayer-top h2{font:700 27px 'Amiri',serif;color:var(--gold)}
.prayer-close,.prayer-action{border:1px solid var(--border-strong);background:var(--surface);color:var(--text);border-radius:12px;padding:10px 15px;font:700 14px 'Tajawal',sans-serif;cursor:pointer}
.prayer-hero{background:linear-gradient(135deg,#0D2340,#102C37);border:1px solid var(--border-strong);border-radius:20px;padding:22px;text-align:center;margin-bottom:16px}
.prayer-date{color:#B8C8E0;font-size:14px}.prayer-next{font:700 26px 'Amiri',serif;margin:8px 0;color:#fff}.prayer-count{font-size:17px;color:#9FE8DC}
.prayer-list{display:flex;flex-direction:column;gap:11px;margin:16px 0}
.prayer-item{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:15px 18px;background:var(--surface);border:1px solid var(--border);border-radius:15px;direction:rtl;min-height:76px}
.prayer-item.next{border-color:var(--gold);background:linear-gradient(110deg,rgba(0,217,255,.10),var(--surface))}
.prayer-info{display:flex;flex-direction:column;gap:5px;min-width:0}.prayer-item strong{font-size:18px}.prayer-item time{font-size:17px;color:var(--gold);font-weight:800;direction:ltr;unicode-bidi:plaintext}.prayer-sub{font-size:12px;color:var(--text-2)}
.prayer-switch{position:relative;display:inline-flex;align-items:center;flex:0 0 auto;width:54px;height:30px;cursor:pointer}.prayer-switch input{position:absolute;opacity:0;width:1px;height:1px}.prayer-switch-track{position:absolute;inset:0;border-radius:30px;background:#9aa0a6;transition:.2s}.prayer-switch-track:before{content:"";position:absolute;width:22px;height:22px;right:4px;top:4px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0003;transition:.2s}.prayer-switch input:checked+.prayer-switch-track{background:#1b9b68}.prayer-switch input:checked+.prayer-switch-track:before{transform:translateX(-24px)}.prayer-switch input:focus-visible+.prayer-switch-track{outline:3px solid var(--gold);outline-offset:3px}
.prayer-controls{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:18px;margin-top:16px}
.prayer-controls h3{margin-bottom:8px}.prayer-controls p{font-size:13px;line-height:1.8;color:var(--text-2);margin:7px 0 12px}
.prayer-audio-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px}
.prayer-status{font-size:13px;color:var(--text-2);margin-top:10px;line-height:1.7}
.prayer-reload{margin-top:12px}
@media(max-width:420px){.prayer-item{padding:13px 14px}.prayer-item strong{font-size:16px}.prayer-item time{font-size:16px}}
'''
if old not in s: raise SystemExit('CSS block not found')
s=s.replace(old,new)
oldhtml='''  <div class="prayer-controls">
   <h3>تنبيه الأذان</h3>
   <p>فعّل التنبيه واسمح بالإشعارات. يمكنك اختيار ملف صوت الأذان من جهازك ليعمل عند دخول الوقت ما دامت الصفحة مفتوحة أو تعمل في الخلفية دون أن يغلقها النظام.</p>
   <button id="prayer-toggle" class="prayer-toggle off" onclick="togglePrayerAlerts()">تفعيل تنبيه الأذان</button>
   <div class="prayer-audio-row"><label for="prayer-audio-file">اختيار صوت الأذان:</label><input id="prayer-audio-file" type="file" accept="audio/*" onchange="setPrayerAudio(event)"></div>
   <div class="prayer-status" id="prayer-status">لم يتم تفعيل التنبيه بعد. اختر ملف الأذان من جهازك إذا رغبت بتشغيله.</div>
   <button class="prayer-action prayer-reload" onclick="loadPrayerTimes()">↻ تحديث المواقيت</button>
  </div>
 </div>
 <audio id="prayer-audio" preload="auto"></audio>'''
newhtml='''  <div class="prayer-controls">
   <h3>إعدادات الأذان</h3>
   <p>استخدم المفتاح بجانب كل صلاة لتشغيل الأذان لها. تم اختيار تسجيل أذان مرخّص للاستخدام العام، ويحتاج تشغيل الصوت إلى السماح به من المتصفح.</p>
   <div class="prayer-audio-row"><button class="prayer-action" type="button" onclick="testPrayerAudio()">▶ تجربة صوت الأذان</button></div>
   <div class="prayer-status" id="prayer-status">الأذان متوقف لكل الصلوات. فعّل الصلوات التي تريدها من المفاتيح بجانب المواعيد.</div>
   <button class="prayer-action prayer-reload" onclick="loadPrayerTimes()">↻ تحديث المواقيت</button>
  </div>
 </div>
 <audio id="prayer-audio" preload="none" src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Beautiful_adhan.ogg"></audio>'''
if oldhtml not in s: raise SystemExit('HTML block not found')
s=s.replace(oldhtml,newhtml)
start=s.index('/* مواقيت الصلاة والتنبيهات */')
end=s.index('</script>',start)
newjs='''/* مواقيت الصلاة والتنبيهات */
const PRAYER_NAMES={Fajr:'الفجر',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};
const PRAYER_KEYS=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
const PRAYER_AUDIO_URL='https://upload.wikimedia.org/wikipedia/commons/b/b0/Beautiful_adhan.ogg';
let prayerTimes={}, prayerEnabled={}, prayerLastFired='', prayerLoadedDate='';
function openPrayerTimes(){const p=document.getElementById('prayer-page');p.classList.add('open');p.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';loadPrayerTimes();}
function closePrayerTimes(){const p=document.getElementById('prayer-page');p.classList.remove('open');p.setAttribute('aria-hidden','true');document.body.style.overflow='';}
function prayerDateKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function prayerClean(t){return (t||'').split(' ')[0];}
function prayerMinutes(t){const a=prayerClean(t).split(':').map(Number);return a[0]*60+a[1];}
function prayerDisplayTime(t){const [hh,mm]=prayerClean(t).split(':').map(Number);if(!Number.isFinite(hh)||!Number.isFinite(mm))return '—';const d=new Date();d.setHours(hh,mm,0,0);return new Intl.DateTimeFormat('ar-JO',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:'Asia/Amman'}).format(d);}
function loadPrayerSettings(){try{const saved=JSON.parse(localStorage.getItem('wird_prayer_enabled')||'{}');PRAYER_KEYS.forEach(k=>prayerEnabled[k]=saved[k]===true);}catch(e){PRAYER_KEYS.forEach(k=>prayerEnabled[k]=false);}}
function savePrayerSettings(){try{localStorage.setItem('wird_prayer_enabled',JSON.stringify(prayerEnabled));}catch(e){}}
async function loadPrayerTimes(){
 const status=document.getElementById('prayer-status');status.textContent='جاري جلب مواقيت الصلاة لمدينة الزرقاء...';
 try{
  const d=new Date();const date=`${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}`;
  // AlAdhan city API; method 3 is Muslim World League. For Jordan's official published timetable, see the Ministry link below.
  const url=`https://api.aladhan.com/v1/timingsByCity/${date}?city=Zarqa&country=Jordan&method=3&school=0`;
  const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error('network');const j=await r.json();if(j.code!==200)throw new Error('api');
  prayerTimes=j.data.timings;prayerLoadedDate=prayerDateKey();
  const hijri=j.data.date?.hijri?.date||'';const greg=j.data.date?.readable||'';
  document.getElementById('prayer-date').textContent=`${greg} · ${hijri} هـ · الزرقاء، الأردن`;
  renderPrayerTimes();status.innerHTML='تم تحديث المواقيت تلقائياً. <a href="https://awqaf.gov.jo/ar/Pages/PrayerTime" target="_blank" rel="noopener" style="color:var(--gold);text-decoration:underline">تحقق من جدول وزارة الأوقاف الأردنية</a>.';
 }catch(e){status.textContent='تعذر تحميل المواقيت حالياً. تحقق من الإنترنت ثم أعد المحاولة. يمكنك مراجعة الجدول الرسمي لوزارة الأوقاف الأردنية من الرابط الموجود في الصفحة.';document.getElementById('prayer-list').innerHTML='<div class="prayer-item">تعذر تحميل مواقيت الصلاة</div>';}
}
function renderPrayerTimes(){
 if(!Object.keys(prayerTimes).length)return;
 const now=new Date(),mins=now.getHours()*60+now.getMinutes();
 let upcoming=PRAYER_KEYS.find(k=>prayerMinutes(prayerTimes[k])>mins);let tomorrow=false;if(!upcoming){upcoming='Fajr';tomorrow=true;}
 document.getElementById('prayer-list').innerHTML=PRAYER_KEYS.map(k=>`<div class="prayer-item ${k===upcoming&&!tomorrow?'next':''}"><div class="prayer-info"><strong>${PRAYER_NAMES[k]}${k===upcoming&&!tomorrow?' · الصلاة القادمة':''}</strong><time>${prayerDisplayTime(prayerTimes[k])}</time><span class="prayer-sub">${prayerEnabled[k]?'الأذان مفعّل':'الأذان متوقف'}</span></div><label class="prayer-switch" aria-label="تفعيل أذان ${PRAYER_NAMES[k]}"><input type="checkbox" ${prayerEnabled[k]?'checked':''} onchange="setPrayerEnabled('${k}',this.checked)"><span class="prayer-switch-track"></span></label></div>`).join('');
 const target=prayerMinutes(prayerTimes[upcoming])+(tomorrow?1440:0);let diff=target-mins;const h=Math.floor(diff/60),m=diff%60;document.getElementById('prayer-next').textContent=`الصلاة القادمة: ${PRAYER_NAMES[upcoming]}${tomorrow?' غداً':''}`;document.getElementById('prayer-count').textContent=`متبقي ${h? h+' ساعة ':''}${m} دقيقة`;
}
function setPrayerEnabled(key,on){prayerEnabled[key]=on;savePrayerSettings();renderPrayerTimes();const enabled=PRAYER_KEYS.filter(k=>prayerEnabled[k]).map(k=>PRAYER_NAMES[k]);document.getElementById('prayer-status').textContent=enabled.length?'الأذان مفعّل لـ: '+enabled.join('، '):'الأذان متوقف لكل الصلوات.';if(on){const a=document.getElementById('prayer-audio');a.volume=0.01;a.play().then(()=>{a.pause();a.currentTime=0;a.volume=1;}).catch(()=>{a.volume=1;});}}
async function testPrayerAudio(){const a=document.getElementById('prayer-audio');try{a.currentTime=0;a.volume=1;await a.play();document.getElementById('prayer-status').textContent='يتم تشغيل تجربة صوت الأذان.';}catch(e){document.getElementById('prayer-status').textContent='تعذر تشغيل الصوت. تأكد من اتصال الإنترنت ومن مستوى صوت الجهاز.';}}
function prayerCheck(){if(!Object.keys(prayerTimes).length)return;const d=new Date(),key=prayerDateKey(),now=d.getHours()*60+d.getMinutes();if(key!==prayerLoadedDate){loadPrayerTimes();return;}for(const k of PRAYER_KEYS){if(now===prayerMinutes(prayerTimes[k])){const stamp=key+'-'+k;if(stamp===prayerLastFired)continue;prayerLastFired=stamp;if(prayerEnabled[k]){const a=document.getElementById('prayer-audio');a.currentTime=0;a.play().catch(()=>{document.getElementById('prayer-status').textContent='حان وقت صلاة '+PRAYER_NAMES[k]+'، لكن المتصفح منع تشغيل الصوت تلقائياً.';});if('Notification'in window&&Notification.permission==='granted'){if(navigator.serviceWorker&&navigator.serviceWorker.controller){navigator.serviceWorker.ready.then(reg=>reg.showNotification('حان الآن وقت صلاة '+PRAYER_NAMES[k],{body:'حان وقت الصلاة',icon:'icon-192.png',tag:stamp})).catch(()=>{});}else new Notification('حان الآن وقت صلاة '+PRAYER_NAMES[k]);}}}}renderPrayerTimes();}
loadPrayerSettings();setInterval(prayerCheck,15000);setInterval(()=>{if(Object.keys(prayerTimes).length)renderPrayerTimes();},30000);
'''
s=s[:start]+newjs+s[end:]
p.write_text(s)

# Bump service worker cache version so users receive updated site shell.
sw=Path('/mnt/data/wirdwork/service-worker.js')
t=sw.read_text().replace("const CACHE_NAME = 'wird-shell-v1';", "const CACHE_NAME = 'wird-shell-v2';")
sw.write_text(t)
