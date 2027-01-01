// ترتيب الواجهة على الهاتف + التحكم بحجم العرض
(function(){
  const phone=matchMedia('(max-width:760px)').matches;
  const get=()=>{try{return localStorage.getItem('wird_scale')}catch(e){return null}};
  const apply=v=>document.documentElement.style.zoom=v;
  apply(get()||(phone?'0.9':'1'));
  const css=document.createElement('style');
  css.textContent=`@media(max-width:760px){
  .settings-note,.pf-reset-note,.ts-hint{display:none!important}
  .hero p,.hero-bits,.tips-section .section-head p,.section .tip,body>.foot,main .foot,.info-grid,.contact-card ~ .footer,.footer,.privacy{display:none!important}
  .hero{padding:18px 16px!important;min-height:0!important}.hero h1{font-size:26px!important}
  .section{padding:14px!important}.tip-card{padding:12px!important}.tip-card p{display:none}
  .tips-section:not(.open) .tips-grid{display:none!important}
  .tips-section .section-head{cursor:pointer;margin:0!important}.tips-section .section-head h2::after{content:" ▾"}
  }`;
  document.head.appendChild(css);
  document.querySelector('.tips-section .section-head')?.addEventListener('click',e=>e.currentTarget.parentElement.classList.toggle('open'));
  // القبلة: الشرح الطويل يظهر عند الطلب فقط
  const boxes=[...document.querySelectorAll('p.box:not(#sun)')];
  if(phone&&boxes.length){const d=document.createElement('details');d.className='box';d.innerHTML='<summary>طريقة الاستخدام والدقة</summary>';boxes[0].before(d);boxes.forEach(b=>{b.className='';d.appendChild(b)});}
  const f=document.getElementById('set-font');
  if(f){
    const row=document.createElement('div');row.style.cssText='display:flex;gap:8px;align-items:center;margin:10px 0';
    row.innerHTML='<span style="flex:1">حجم الأزرار والصفحة</span>';
    [['صغير','0.8'],['متوسط','0.9'],['كبير','1']].forEach(([name,v])=>{
      const b=document.createElement('button');b.type='button';b.textContent=name;b.dataset.v=v;
      b.onclick=()=>{try{localStorage.setItem('wird_scale',v)}catch(e){}apply(v);paint()};row.appendChild(b);});
    const paint=()=>row.querySelectorAll('button').forEach(b=>{const on=b.dataset.v===document.documentElement.style.zoom;
      b.style.cssText='padding:8px 12px;border-radius:10px;border:1px solid var(--border);font-weight:700;cursor:pointer;background:'+(on?'#16a5ae':'transparent')+';color:'+(on?'#fff':'var(--text)')});
    f.parentElement.before(row);paint();
  }
})();
// خانة رمز التحقق: تقبل اللصق مع فراغات أو أرقام عربية وتُبقي ٦ أرقام
document.addEventListener('input',e=>{
  if(e.target.id!=='au-code'&&e.target.id!=='pf-reset-code')return;
  e.target.value=e.target.value.replace(/[٠-٩۰-۹]/g,d=>d.charCodeAt(0)&15).replace(/\D/g,'').slice(0,6);
},true);
