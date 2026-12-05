(function(){
var WA='966553067099';
var nav=document.getElementById('nav'),burger=document.getElementById('burger');
if(burger&&nav){burger.onclick=function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)};}
var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12});els.forEach(function(el){io.observe(el)});}
else{els.forEach(function(el){el.classList.add('in')});}
document.querySelectorAll('.filters button').forEach(function(b){b.addEventListener('click',function(){
 var f=b.dataset.f;document.querySelectorAll('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
 document.querySelectorAll('#works-all .wk').forEach(function(c){c.classList.toggle('off',f!=='all'&&c.dataset.f.split(' ').indexOf(f)<0)});
})});
var form=document.getElementById('form'),sel=document.getElementById('f-sv');
if(sel){var m=location.search.match(/[?&]s=(\w+)/);if(m){sel.value=m[1];}}
if(form){form.addEventListener('submit',function(e){
 e.preventDefault();var ar=document.documentElement.lang==='ar',ok=true,first=null;
 var M={req:ar?'هذا الحقل مطلوب':'This field is required',ph:ar?'اكتب رقمًا صحيحًا':'Enter a valid number',em:ar?'اكتب بريدًا صحيحًا':'Enter a valid email'};
 form.querySelectorAll('.fld').forEach(function(f){f.classList.remove('bad');var er=f.querySelector('.err');if(er)er.textContent='';});
 function bad(el,msg){var f=el.closest('.fld');f.classList.add('bad');f.querySelector('.err').textContent=msg;el.setAttribute('aria-invalid','true');ok=false;if(!first)first=el;}
 ['f-name','f-co','f-ph','f-sv'].forEach(function(id){var el=document.getElementById(id);el.removeAttribute('aria-invalid');if(!el.value.trim())bad(el,M.req);});
 var ph=document.getElementById('f-ph');if(ph.value.trim()&&ph.value.replace(/\D/g,'').length<8)bad(ph,M.ph);
 var em=document.getElementById('f-em');if(em.value.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim()))bad(em,M.em);
 if(!ok){first.focus();return;}
 var lines=[ar?'طلب مشروع جديد من موقع زين':'New project request from the Zain website',
  (ar?'الاسم: ':'Name: ')+form.name.value.trim(),(ar?'الشركة: ':'Company: ')+form.company.value.trim(),
  (ar?'الجوال: ':'Phone: ')+ph.value.trim()];
 if(em.value.trim())lines.push((ar?'البريد: ':'Email: ')+em.value.trim());
 lines.push((ar?'الخدمة: ':'Service: ')+sel.options[sel.selectedIndex].text);
 if(form.message.value.trim())lines.push((ar?'التفاصيل: ':'Details: ')+form.message.value.trim());
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
 var old=form.querySelector('.ok');if(old)old.remove();
 var d=document.createElement('p');d.className='ok';d.setAttribute('role','status');d.textContent=ar?'تم تجهيز رسالتك في واتساب. اضغط إرسال هناك ليوصلنا طلبك.':'Your message is ready in WhatsApp. Press send there to reach us.';form.appendChild(d);
});}
})();
