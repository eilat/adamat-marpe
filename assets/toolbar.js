/* סרגל הצגה ללקוח: קונספט, פונט וצבעוניות. נטען בתחילת ה-body בשני הדפים. */
(function(){
 var FONTS=[
  {id:'frank',n:'פרנק רוהל + אסיסטנט',h:'"Frank Ruhl Libre",serif',b:'"Assistant",system-ui,sans-serif',w:700,w9:900,q:'family=Frank+Ruhl+Libre:wght@500;700;900&family=Assistant:wght@300;400;500;600;700'},
  {id:'suez',n:'סואץ + אסיסטנט',h:'"Suez One",serif',b:'"Assistant",system-ui,sans-serif',w:400,w9:400,q:'family=Suez+One&family=Assistant:wght@300;400;500;600;700'},
  {id:'bellefair',n:'בלפייר + היבו',h:'"Bellefair",serif',b:'"Heebo",system-ui,sans-serif',w:400,w9:400,q:'family=Bellefair&family=Heebo:wght@300;400;500;600;700'},
  {id:'rubik',n:'רוביק',h:'"Rubik",system-ui,sans-serif',b:'"Rubik",system-ui,sans-serif',w:600,w9:700,q:'family=Rubik:wght@300;400;500;600;700'},
  {id:'secular',n:'סקולר + וארלה',h:'"Secular One",sans-serif',b:'"Varela Round",system-ui,sans-serif',w:400,w9:400,q:'family=Secular+One&family=Varela+Round'},
  {id:'amatic',n:'אמטיק (כתב יד) + אלף',h:'"Amatic SC",cursive',b:'"Alef",system-ui,sans-serif',w:700,w9:700,q:'family=Amatic+SC:wght@400;700&family=Alef:wght@400;700'}
 ];
 /* body stays white in every palette */
 var COLORS=[
  {id:'orig',n:'מקור: זית וכחול',v:{ink:'#1F2A17',mut:'#5A6452',ol:'#3E5A1E',ol2:'#2F4716',leaf:'#9DC03C',line:'#E6E9E0',soft:'#F5F7F1',tint:'#EEF4E2',tint2:'#EAF1FA',acc:'#2F6EB5',bd:'#C9CFBF'}},
  {id:'sage',n:'חול ומרווה',v:{ink:'#2B2A24',mut:'#6B675C',ol:'#5E7356',ol2:'#4A5C43',leaf:'#A9B98F',line:'#ECE6DC',soft:'#F7F2EA',tint:'#EEE6D8',tint2:'#F1E7DD',acc:'#A9785A',bd:'#D6CCBD'}},
  {id:'forest',n:'יער ופשתן',v:{ink:'#1E2A22',mut:'#5C6459',ol:'#2F4A3A',ol2:'#223628',leaf:'#8CAB86',line:'#E9E4DA',soft:'#F5F0E8',tint:'#E6ECE2',tint2:'#F0E6DA',acc:'#9C7357',bd:'#D3CABB'}},
  {id:'olive',n:'זית ושמנת',v:{ink:'#26281C',mut:'#666553',ol:'#55602F',ol2:'#424B23',leaf:'#B4BA7E',line:'#EDE7DB',soft:'#F8F3EA',tint:'#F0E9D9',tint2:'#F4E6DC',acc:'#B9876B',bd:'#D9CFBE'}}
 ];
 var CONCEPTS=[{f:'index.html',n:'1 · דף גלילה'},{f:'index-b.html',n:'1ב · הלבן עולה'},{f:'masa.html',n:'2 · מסע בגינה'},{f:'sade.html',n:'3 · עמודת חול'}];
 var KEY='am-tb',st={f:'frank',c:'orig',hide:false};
 try{var s=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in s)st[k]=s[k]}catch(e){}
 var q=new URLSearchParams(location.search);if(q.get('font'))st.f=q.get('font');if(q.get('color'))st.c=q.get('color');
 var save=function(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
 var root=document.documentElement;
 var pth=location.pathname,here=/index-b\.html/.test(pth)?1:/masa\.html/.test(pth)?2:/sade\.html/.test(pth)?3:0;

 function applyFont(){var f=FONTS.find(function(x){return x.id===st.f})||FONTS[0];st.f=f.id;
  var l=document.getElementById('tb-font');if(!l){l=document.createElement('link');l.rel='stylesheet';l.id='tb-font';document.head.appendChild(l)}
  l.href='https://fonts.googleapis.com/css2?'+f.q+'&display=swap';
  root.style.setProperty('--fh',f.h);root.style.setProperty('--fb',f.b);root.style.setProperty('--fhw',f.w);root.style.setProperty('--fhw9',f.w9)}
 function applyColor(){var c=COLORS.find(function(x){return x.id===st.c})||COLORS[0];st.c=c.id;
  for(var k in c.v)root.style.setProperty('--'+k,c.v[k])}
 function link(f){var p=new URLSearchParams();p.set('font',st.f);p.set('color',st.c);return f+'?'+p}
 function sync(){try{history.replaceState(null,'',link(CONCEPTS[here].f)+location.hash)}catch(e){}save()}

 var css=document.createElement('style');
 css.textContent='.tb{background:#24261F;color:#F2EFE8;font:14px/1.3 system-ui,"Assistant",sans-serif;display:flex;align-items:center;gap:8px 14px;padding:7px max(4vw,12px);flex-wrap:wrap;position:relative;z-index:80}'+
 '.tb label{display:flex;align-items:center;gap:6px}.tb label span{opacity:.75}'+
 '.tb select{font:inherit;font-size:14px;background:#383B31;color:#fff;border:1px solid #55584C;border-radius:8px;padding:6px 8px;min-height:36px;max-width:100%}'+
 '.tb .x{margin-inline-start:auto;background:none;border:1px solid #55584C;color:#F2EFE8;border-radius:99px;padding:6px 12px;cursor:pointer;min-height:36px;font:inherit;font-size:13px}'+
 '.tb-show{position:fixed;top:10px;left:10px;z-index:90;background:#24261F;color:#fff;border:0;border-radius:99px;padding:8px 14px;font:13px system-ui,sans-serif;cursor:pointer;opacity:.85;display:none}'+
 'h1,h2,h3{font-weight:var(--fhw,700)}'+
 '@media(max-width:700px){.tb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:6px;padding:6px 8px}.tb label span{display:none}.tb select{width:100%;font-size:13px;padding:5px 4px}.tb .x{padding:5px 9px}}';
 document.head.appendChild(css);

 var bar=document.createElement('div');bar.className='tb proto';bar.setAttribute('role','region');bar.setAttribute('aria-label','אפשרויות תצוגה');
 function opts(list,sel,key){return list.map(function(x,i){var v=key?x[key]:i;return '<option value="'+v+'"'+(v==sel?' selected':'')+'>'+x.n+'</option>'}).join('')}
 bar.innerHTML='<label><span>קונספט</span><select id="tb-c" aria-label="קונספט">'+opts(CONCEPTS,here)+'</select></label>'+
  '<label><span>פונט</span><select id="tb-f" aria-label="פונט">'+opts(FONTS,st.f,'id')+'</select></label>'+
  '<label><span>צבעים</span><select id="tb-p" aria-label="צבעוניות">'+opts(COLORS,st.c,'id')+'</select></label>'+
  '<button class="x" type="button">הסתרה</button>';
 var show=document.createElement('button');show.className='tb-show';show.type='button';show.textContent='אפשרויות תצוגה';
 document.body.prepend(bar);document.body.appendChild(show);

 function setTB(){root.style.setProperty('--tb',(st.hide?0:bar.offsetHeight)+'px');window.dispatchEvent(new Event('resize'))}
 function vis(){bar.style.display=st.hide?'none':'';show.style.display=st.hide?'block':'none';setTB()}
 bar.querySelector('#tb-c').addEventListener('change',function(e){save();location.href=link(CONCEPTS[+e.target.value].f)});
 bar.querySelector('#tb-f').addEventListener('change',function(e){st.f=e.target.value;applyFont();sync();setTimeout(setTB,400)});
 bar.querySelector('#tb-p').addEventListener('change',function(e){st.c=e.target.value;applyColor();sync()});
 bar.querySelector('.x').addEventListener('click',function(){st.hide=true;save();vis()});
 show.addEventListener('click',function(){st.hide=false;save();vis()});
 applyFont();applyColor();vis();
 window.addEventListener('resize',function(){var h=(st.hide?0:bar.offsetHeight)+'px';if(root.style.getPropertyValue('--tb')!==h)root.style.setProperty('--tb',h)});
 if(document.fonts)document.fonts.ready.then(setTB);
})();
