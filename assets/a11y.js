/* כפתור ותפריט נגישות (פרוטוטייפ). נטען בסוף ה-body בשני הדפים. */
(function(){
 var KEY='am-a11y',st={size:0,contrast:false,gray:false,links:false,still:false,font:false};
 try{var s=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in s)st[k]=s[k]}catch(e){}
 var save=function(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
 var root=document.documentElement,SIZES=[1,1.1,1.2,1.35];

 var css=document.createElement('style');
 css.textContent=
 '.a11y-btn{position:fixed;right:18px;bottom:var(--a11y-b,18px);z-index:95;width:52px;height:52px;border-radius:50%;border:0;background:#1F4E8C;color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.22)}'+
 '.a11y-btn svg{width:30px;height:30px;fill:currentColor}'+
 '.a11y-panel{position:fixed;right:18px;bottom:calc(var(--a11y-b,18px) + 64px);z-index:96;width:min(320px,calc(100vw - 36px));max-height:calc(100vh - 140px);overflow:auto;background:#fff;color:#1a1a1a;border-radius:18px;box-shadow:0 16px 48px rgba(0,0,0,.28);padding:18px;font:15px/1.4 system-ui,"Assistant",sans-serif;display:none}'+
 '.a11y-panel.open{display:block}'+
 '.a11y-panel h2{font:700 18px/1.2 system-ui,sans-serif;margin:0 0 12px;color:#1a1a1a}'+
 '.a11y-panel .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
 '.a11y-panel button{font:inherit;min-height:48px;border-radius:12px;border:1.5px solid #CDD3DA;background:#F6F8FA;color:#1a1a1a;cursor:pointer;padding:8px}'+
 '.a11y-panel button[aria-pressed=true]{background:#1F4E8C;border-color:#1F4E8C;color:#fff}'+
 '.a11y-panel .sz{grid-column:1/-1;display:flex;gap:8px;align-items:center}.a11y-panel .sz span{flex:1;text-align:center;font-weight:600}.a11y-panel .sz button{width:56px;font-size:20px}'+
 '.a11y-panel .foot{display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:8px}.a11y-panel .foot a{color:#1F4E8C}'+
 'html.a-contrast{filter:contrast(1.35)}html.a-gray{filter:grayscale(1)}html.a-contrast.a-gray{filter:grayscale(1) contrast(1.35)}'+
 'html.a-links a{text-decoration:underline!important;outline:2px solid #F2C200;outline-offset:2px}'+
 'html.a-still *,html.a-still *::before,html.a-still *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'+
 'html.a-font{--fh:Arial,"Helvetica Neue",sans-serif!important;--fb:Arial,"Helvetica Neue",sans-serif!important}'+
 '@media(max-width:700px){.a11y-btn{width:46px;height:46px}.a11y-btn svg{width:26px;height:26px}}';
 document.head.appendChild(css);

 var btn=document.createElement('button');btn.className='a11y-btn';btn.type='button';btn.setAttribute('aria-label','תפריט נגישות');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','a11y-panel');
 btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M19 7.5c-2.2.6-4.5.9-7 .9s-4.8-.3-7-.9l-.5 1.9c1.9.5 3.8.8 5.6.9V13l-2.3 7.6 1.9.6L12 15l2.3 6.1 1.9-.6-2.3-7.6v-2.7c1.8-.1 3.7-.4 5.6-.9z"/></svg>';
 var p=document.createElement('div');p.className='a11y-panel';p.id='a11y-panel';p.setAttribute('role','dialog');p.setAttribute('aria-label','תפריט נגישות');
 p.innerHTML='<h2>נגישות</h2><div class="g">'+
  '<div class="sz"><button type="button" data-sz="-1" aria-label="הקטנת טקסט">א-</button><span id="a11y-sz">גודל טקסט</span><button type="button" data-sz="1" aria-label="הגדלת טקסט">א+</button></div>'+
  '<button type="button" data-t="contrast">ניגודיות גבוהה</button><button type="button" data-t="gray">גווני אפור</button>'+
  '<button type="button" data-t="links">הדגשת קישורים</button><button type="button" data-t="still">עצירת אנימציות</button>'+
  '<button type="button" data-t="font">גופן קריא</button><button type="button" data-reset>איפוס</button>'+
  '</div><div class="foot"><a href="#">הצהרת נגישות</a><button type="button" data-close style="min-height:40px;padding:6px 14px">סגירה</button></div>';
 document.body.appendChild(p);document.body.appendChild(btn);
 var lbl=document.createElement('span');lbl.textContent='נגישות';
 function place(){var slot=document.querySelector('[data-a11y-slot]');var ok=slot&&slot.offsetParent!==null;
  if(ok&&btn.parentNode!==slot){slot.appendChild(btn);btn.appendChild(lbl);p.classList.add('slot')}
  else if(!ok&&btn.parentNode!==document.body){document.body.appendChild(btn);if(lbl.parentNode)lbl.remove();p.classList.remove('slot')}}
 place();window.addEventListener('resize',place);

 function apply(){
  ['contrast','gray','links','still','font'].forEach(function(k){root.classList.toggle('a-'+k,!!st[k]);var b=p.querySelector('[data-t='+k+']');if(b)b.setAttribute('aria-pressed',!!st[k])});
  var z=SIZES[st.size]===1?'':SIZES[st.size],tg=document.querySelectorAll('.st>*');if(!tg.length)tg=document.querySelectorAll('main,body>footer');tg.forEach(function(el){el.style.zoom=z});
  p.querySelector('#a11y-sz').textContent='גודל טקסט '+Math.round(SIZES[st.size]*100)+'%';
  save();window.dispatchEvent(new Event('resize'))}
 function open(o){p.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);if(o)p.querySelector('button').focus()}
 btn.addEventListener('click',function(){open(!p.classList.contains('open'))});
 p.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.t){st[b.dataset.t]=!st[b.dataset.t]}
  else if(b.dataset.sz){st.size=Math.max(0,Math.min(SIZES.length-1,st.size+(+b.dataset.sz)))}
  else if(b.hasAttribute('data-reset')){st={size:0,contrast:false,gray:false,links:false,still:false,font:false}}
  else if(b.hasAttribute('data-close')){open(false);btn.focus();return}
  apply()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&p.classList.contains('open')){open(false);btn.focus()}});
 apply();
})();
