(function(){
  var IMG={incahuasi:'assets/img/incahuasi.webp',chef:'assets/img/chef.webp',glaciar:'assets/img/glaciar.webp',habitacion:'assets/img/habitacion.webp',piscina:'assets/img/piscina.webp',puma:'assets/img/puma.webp',reposeras:'assets/img/reposeras.webp',resort:'assets/img/resort.webp',salar:'assets/img/salar.webp'};
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  /* ---------- Datos ---------- */
  var ROOMS=[
    {name:'Suite',desc:'Amplios espacios, vistas privilegiadas y detalles cuidadosamente seleccionados para quienes buscan una experiencia superior de confort y privacidad.',imgs:['habitacion','piscina','reposeras','salar']},
    {name:'Standard Doble',desc:'Un ambiente acogedor y elegante diseñado para parejas que desean disfrutar de la belleza del Salar de Uyuni con todas las comodidades esenciales.',imgs:['reposeras','habitacion','resort','salar']},
    {name:'Standard Twin',desc:'Ideal para amigos o viajeros que prefieren camas separadas sin renunciar al confort y al estilo.',imgs:['resort','habitacion','piscina','glaciar']}
  ];
  var ALT={habitacion:'Habitación con vista a las montañas',piscina:'Piscina entre palmeras',reposeras:'Reposeras frente a las montañas',salar:'Salar de Uyuni',resort:'Construcción de madera junto a la piscina',glaciar:'Paisaje de roca y glaciar'};
  var ARROW_L='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', ARROW_R='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

  [].forEach.call(document.querySelectorAll('[data-img]'),function(i){i.src=IMG[i.getAttribute('data-img')]});
  /* ---------- Habitaciones: panel dorado + crema, foto al centro sobre el corte y nombre grande encima ---------- */
  (function(){
    var stage=$('#rsStage'), txt=$('#rsTxt'), N=ROOMS.length, cur=0, busy=false;
    var pad=function(n){return ('0'+n).slice(-2)};
    ROOMS.forEach(function(r,i){
      var sl=document.createElement('div'); sl.className='rs-s'+(i===0?' on':''); sl.setAttribute('aria-hidden',i===0?'false':'true');
      sl.innerHTML='<div class="rs-frame"><img alt="'+r.name+': '+ALT[r.imgs[0]]+'" src="'+IMG[r.imgs[0]]+'"><img class="b" alt="" aria-hidden="true"></div>';
      stage.appendChild(sl);
      var t=document.createElement('div'); t.className='rs-t'+(i===0?' on':''); t.setAttribute('aria-hidden',i===0?'false':'true');
      var m=function(h,d){return '<div class="m"><div class="mi" style="--d:'+d+'s">'+h+'</div></div>'};
      var words=r.name.split(' ');
      var nm=words.map(function(w,j){return m('<span>'+w+'</span>',.08+j*.1)}).join('');
      t.innerHTML='<h2 class="h1 rs-name">'+nm+'</h2><div class="rs-lt" aria-hidden="true"><div class="h1 rs-name">'+nm+'</div></div>'+
        '<div class="rs-info">'+
          m('<p class="eyebrow nolines">Habitación '+pad(i+1)+'</p>',.25)+
          m('<p class="body">'+r.desc+'</p>',.33)+
          m('<p class="incl">Incluye</p><ul class="pills"><li>Comida</li><li>Bebidas no alcohólicas</li></ul>',.41)+
          m('<a class="btn-line" href="#reserva">Reservar</a>',.49)+
        '</div>';
      txt.appendChild(t);
      /* fotos que pasan solas: fundido entre dos capas */
      var k=0, A=$$('img',sl), top=0;
      sl._ph=function(n,instant){ k=(n+r.imgs.length)%r.imgs.length;
        if(instant){ A[0].src=IMG[r.imgs[k]]; A[0].alt=r.name+': '+ALT[r.imgs[k]]; A[0].classList.add('v'); A[1].classList.remove('v'); top=0; return }
        var nx=A[1-top]; nx.src=IMG[r.imgs[k]]; nx.alt=r.name+': '+ALT[r.imgs[k]]; nx.removeAttribute('aria-hidden');
        A[top].setAttribute('aria-hidden','true'); nx.classList.add('v'); A[top].classList.remove('v'); top=1-top };
      sl._next=function(){ sl._ph(k+1) };
      A[0].classList.add('v');
    });
    var S=$$('.rs-s',stage), T=$$('.rs-t',txt);
    var PH_MS=4500, tm=null;
    function tick(){ clearTimeout(tm); if(RM||!$('#rs').classList.contains('open')||document.hidden)return; tm=setTimeout(function(){ S[cur]._next(); tick() },PH_MS) }
    function startPh(){ S[cur]._ph(0,true); tick() }
    window.rsStart=function(){ if($('#rs').classList.contains('open'))startPh(); else clearTimeout(tm) };
    document.addEventListener('visibilitychange',tick);
    function ui(){ $('#rsCount').textContent=pad(cur+1)+' / '+pad(N); $('#rsBar').style.transform='scaleX('+((cur+1)/N)+')' }
    function go(n){
      n=(n+N)%N; if(busy||n===cur)return; busy=true;
      var o=S[cur], nw=S[n], dur=RM?0:1300, oldT=T[cur];
      nw._ph(0,true);
      nw.classList.add('enter'); nw.offsetWidth; nw.classList.add('go');
      oldT.classList.remove('on'); oldT.classList.add('out'); oldT.setAttribute('aria-hidden','true');
      setTimeout(function(){ T[n].classList.add('on'); T[n].setAttribute('aria-hidden','false') }, RM?0:450);
      setTimeout(function(){ o.classList.remove('on'); o.setAttribute('aria-hidden','true'); nw.classList.remove('enter','go'); nw.classList.add('on'); nw.setAttribute('aria-hidden','false');
        oldT.classList.add('rst'); oldT.classList.remove('out'); oldT.offsetWidth; oldT.classList.remove('rst'); busy=false }, dur);
      cur=n; ui(); tick();
    }
    $('#rsPrev').onclick=function(){go(cur-1)}; $('#rsNext').onclick=function(){go(cur+1)};
    document.addEventListener('keydown',function(e){ if(!$('#rs').classList.contains('open'))return; if(e.key==='ArrowRight')go(cur+1); if(e.key==='ArrowLeft')go(cur-1); if(e.key==='Escape')closeRooms() });
    var x0=null; $('#rs').addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    $('#rs').addEventListener('touchend',function(e){ if(x0==null)return; var dx=e.changedTouches[0].clientX-x0; if(Math.abs(dx)>50)go(cur+(dx<0?1:-1)); x0=null },{passive:true});
    /* la parte del nombre que pasa sobre la foto se ve en crema */
    function clip(){ var R=$('#rs').getBoundingClientRect(), f=$('.rs-s.on .rs-frame')||$('.rs-frame'); if(!f||!R.width)return; var F=f.getBoundingClientRect(), st=$('#rs').style;
      st.setProperty('--ft',(F.top-R.top)+'px'); st.setProperty('--fl',(F.left-R.left)+'px'); st.setProperty('--fr',(R.right-F.right)+'px'); st.setProperty('--fb',(R.bottom-F.bottom)+'px') }
    window.addEventListener('resize',clip); window.rsClip=clip;
    var _rs=window.rsStart; window.rsStart=function(){ _rs(); requestAnimationFrame(clip) };
    /* ----- Lista de habitaciones (fila arrastrable) ----- */
    var track=$('#rlTrack'), rsEl=$('#rs'), lastCard=null;
    ROOMS.forEach(function(r,i){
      var c=document.createElement('a'); c.className='rl-card'; c.href='#habitaciones'; c.setAttribute('aria-label','Ver '+r.name);
      c.innerHTML='<p class="rl-n">'+pad(i+1)+'</p><div class="rl-im"><img alt="'+r.name+': '+ALT[r.imgs[0]]+'" src="'+IMG[r.imgs[0]]+'"><span class="more" aria-hidden="true"><span class="lb">Ver más</span><svg viewBox="0 0 16 16"><path d="M8 2v12M2 8h12"/></svg></span></div><p class="rl-t">'+r.name+'</p>';
      c.addEventListener('click',function(e){ e.preventDefault(); if(track._dragged)return; openRooms(i,c) });
      track.appendChild(c);
    });
    /* arrastrar con el mouse */
    var dn=false, sx=0, sl0=0;
    track.addEventListener('pointerdown',function(e){ if(e.pointerType!=='mouse')return; dn=true; track._dragged=false; sx=e.clientX; sl0=track.scrollLeft; track.classList.add('drag') });
    window.addEventListener('pointermove',function(e){ if(!dn)return; var dx=e.clientX-sx; if(Math.abs(dx)>4)track._dragged=true; track.scrollLeft=sl0-dx });
    window.addEventListener('pointerup',function(){ if(!dn)return; dn=false; track.classList.remove('drag'); setTimeout(function(){track._dragged=false},0) });
    function setRoom(n){ S.forEach(function(x,j){ x.classList.toggle('on',j===n); x.classList.remove('enter','go'); x.setAttribute('aria-hidden',j===n?'false':'true') });
      T.forEach(function(x,j){ x.classList.remove('out'); x.classList.add('rst'); x.classList.toggle('on',j===n); x.setAttribute('aria-hidden',j===n?'false':'true'); x.offsetWidth; x.classList.remove('rst') });
      cur=n; ui() }
    function openRooms(i,card){
      lastCard=card; setRoom(i); T[i].classList.remove('on');
      var R=$('.rl-im',card).getBoundingClientRect(), W=innerWidth, H=innerHeight;
      rsEl.style.transition='none'; rsEl.style.clipPath='inset('+R.top+'px '+(W-R.right)+'px '+(H-R.bottom)+'px '+R.left+'px)';
      rsEl.classList.add('open'); rsEl.setAttribute('aria-hidden','false'); lock(true); document.documentElement.classList.add('rs-lock');
      rsEl.offsetWidth; rsEl.style.transition='clip-path '+(RM?0:1100)+'ms cubic-bezier(.76,0,.24,1)'; rsEl.style.clipPath='inset(0px 0px 0px 0px)';
      setTimeout(function(){ T[i].classList.add('on'); clip(); startPh(); $('#rsClose').focus({preventScroll:true}) }, RM?0:650);
    }
    function closeRooms(){
      if(!rsEl.classList.contains('open'))return;
      var card=track.children[cur]||lastCard, R=$('.rl-im',card).getBoundingClientRect(), W=innerWidth, H=innerHeight;
      T[cur].classList.remove('on'); T[cur].classList.add('out'); clearTimeout(tm);
      rsEl.style.transition='clip-path '+(RM?0:900)+'ms cubic-bezier(.76,0,.24,1)';
      rsEl.style.clipPath='inset('+R.top+'px '+(W-R.right)+'px '+(H-R.bottom)+'px '+R.left+'px)';
      setTimeout(function(){ rsEl.classList.remove('open'); rsEl.setAttribute('aria-hidden','true'); rsEl.style.clipPath=''; rsEl.style.transition=''; lock(false); document.documentElement.classList.remove('rs-lock'); T[cur].classList.remove('out'); if(card)card.focus({preventScroll:true}) }, RM?0:900);
    }
    window.rsClose=closeRooms;
    /* al bajar con el scroll, las tarjetas se deslizan solas hasta quedar centradas */
    var rlSec=$('.rl'), shift=0, rqf=0;
    function measure(){ var c=$$('.rl-card',track); if(!c.length)return; track.style.setProperty('--rx','0px');
      var a=c[0].getBoundingClientRect(), z=c[c.length-1].getBoundingClientRect(), mid=(a.left+z.right)/2;
      shift=Math.min(0, innerWidth/2-mid); upd() }
    function upd(){ rqf=0; if($('#p-habitaciones').hidden)return; var r=rlSec.getBoundingClientRect(), H=innerHeight;
      var p=Math.max(0,Math.min(1,(H*.95-r.top)/(H*.75))); p=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
      track.style.setProperty('--rx',(shift*p).toFixed(1)+'px') }
    addEventListener('scroll',function(){ if(!rqf)rqf=requestAnimationFrame(upd) },{passive:true});
    addEventListener('resize',measure);
    var _rs2=window.rsStart; window.rsStart=function(){ _rs2(); requestAnimationFrame(measure) };
    $('#rsClose').onclick=closeRooms;
    ui(); clip();
  })();

  /* ---------- Galería y prensa (marquee) ---------- */
  var G=[['reposeras','l'],['piscina','p'],['resort','l'],['habitacion','l']];
  var gh=''; for(var c=0;c<2;c++)G.forEach(function(g){gh+='<figure class="'+g[1]+'"><img src="'+IMG[g[0]]+'" alt="'+(c?'':ALT[g[0]])+'" '+(c?'aria-hidden="true"':'')+'></figure>'});
  // el contenido se duplica para que el desplazamiento sea continuo; se repite una vez más para cubrir pantallas anchas
  $('#gal').innerHTML=gh+gh;
  // Logotipos de prensa: marcadores de posición tipográficos (no son los logotipos oficiales)
  var P=['<span class="mark ft">Financial<br>Times</span>','<span class="mark time">TIME</span>','<span class="mark cnt"><small>Condé Nast</small>Traveler</span>'];
  var ph=''; for(var k=0;k<4;k++)ph+=P.join('');
  $('#press').innerHTML=ph;

  /* ---------- Sin palabras solitarias: une las dos últimas palabras de cada párrafo ---------- */
  $$('.body,.lead,.press-list .ti').forEach(function(p){
    var w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT), n, last=null; while(n=w.nextNode()) if(n.nodeValue.trim()) last=n;
    if(last) last.nodeValue=last.nodeValue.replace(/\s+(\S+\s*)$/,'\u00a0$1');
  });

  /* ---------- Router por hash ---------- */
  var MAP={home:{p:'home'},nosotros:{p:'nosotros'},propiedad:{p:'propiedad'},habitaciones:{p:'habitaciones'},comida:{p:'comida'},
    arte:{p:'arte'},experiencias:{p:'experiencias'},'concept-store':{p:'concept'},prensa:{p:'prensa'},reserva:{p:'nosotros',a:'s-form'},ubicacion:{p:'home',a:'s-ubic'}};
  var DARK={home:1,nosotros:1,arte:1}, site=$('#site'), cur=null, first=true;
  function route(){
    if(typeof xpReset==='function'&&xp)xpReset();
    var h=(location.hash||'').replace('#',''), r=MAP[h]||MAP.home, key=MAP[h]?h:'home';
    $$('.page').forEach(function(p){p.hidden=(p.id!=='p-'+r.p)});
    site.classList.toggle('dark',!!DARK[r.p]);
    /* si la página ya tiene un formulario, el pie no repite el botón de reserva */
    var pgEl=document.getElementById('p-'+r.p); $('.foot').classList.toggle('no-cta',!!(pgEl&&pgEl.querySelector('form')));
    $$('.nav a').forEach(function(a){ if(a.dataset.r===key)a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current')});
    closeMenu();
    var wasFirst=first, go=function(){ buildDots(); fillGate(); if(r.x!=null){scrollToY(0,true); setTimeout(function(){openXP(r.x)},wasFirst?600:200); return} if(r.a){var el=document.getElementById(r.a); if(el){scrollToEl(el,wasFirst);return}} scrollToY(0,true); onScroll()};
    requestAnimationFrame(function(){requestAnimationFrame(go)}); first=false; cur=key; onScroll(); if(window.rsClose&&key!=='habitaciones')rsClose(); if(window.rsStart)rsStart();
  }
  window.addEventListener('hashchange',route);

  /* ---------- Header ---------- */
  var btn=$('#menuBtn');
  function setLbl(t){var m=$('.mb',btn); if(m.textContent===t)return; m.style.opacity=0; m.style.transform='translateY(-6px)'; setTimeout(function(){m.textContent=t; m.style.transform='translateY(6px)'; m.offsetWidth; m.style.opacity=1; m.style.transform='none'},200)}
  function closeMenu(){site.classList.remove('open');btn.setAttribute('aria-expanded','false');setLbl('Menú')}
  btn.onclick=function(){var o=site.classList.toggle('open');btn.setAttribute('aria-expanded',o);setLbl(o?'Cerrar':'Menú')};
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
  document.addEventListener('click',function(e){if(site.classList.contains('open')&&!site.contains(e.target))closeMenu()});
  function onScroll(){var y=window.scrollY||document.documentElement.scrollTop; site.classList.toggle('scrolled',y>40); site.classList.remove('clear'); if(typeof heroUpdate==='function'&&fills){heroUpdate();fillUpdate();pxUpdate();dotsUpdate()}}
  window.addEventListener('scroll',onScroll,{passive:true});
  $$('[data-go]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var el=document.getElementById(a.dataset.go);if(el)scrollToEl(el)})});

  /* ---------- Avisos para controles sin destino (maqueta) ---------- */
  var toast=$('#toast'),tt;
  $$('[data-soon]').forEach(function(b){b.addEventListener('click',function(){
    toast.textContent=b.dataset.soon||'Este enlace aún no está conectado en la maqueta.'; toast.classList.add('on'); clearTimeout(tt); tt=setTimeout(function(){toast.classList.remove('on')},2600)})});

  /* ---------- Formularios ---------- */
  $('#formContacto').addEventListener('submit',function(e){e.preventDefault();
    $('#noteContacto').textContent='Gracias. Esta es una maqueta: el formulario todavía no envía los datos.'});
  var fm=$('#formMesa');
  function wa(){
    var v=function(id){return ($('#'+id).value||'').trim()};
    var t='Hola, quisiera reservar una mesa en Panorama Tunupa.'+(v('m-fecha')?'\nFecha: '+v('m-fecha'):'')+(v('m-pers')?'\nPersonas: '+v('m-pers'):'')+(v('m-nom')?'\nNombre: '+v('m-nom'):'')+(v('m-mail')?'\ne-mail: '+v('m-mail'):'');
    var u='https://wa.me/?text='+encodeURIComponent(t);
    $('#waLink').href=u;
  }
  fm.addEventListener('input',wa); fm.addEventListener('submit',function(e){e.preventDefault()}); wa();

  var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function cl(v){return v<0?0:v>1?1:v}
  /* ---------- H2: se llenan palabra por palabra ---------- */
  function wrapWords(node){
    [].slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var parts=n.textContent.split(/(\s+)/), fr=document.createDocumentFragment();
        parts.forEach(function(t){
          if(!t)return;
          if(/^\s+$/.test(t)){fr.appendChild(document.createTextNode(t));return}
          var sp=document.createElement('span'); sp.className='w'; sp.textContent=t; fr.appendChild(sp);
        });
        node.replaceChild(fr,n);
      } else if(n.nodeType===1) wrapWords(n);
    });
  }
  var fills=$$('main h2, main .fill-me').filter(function(h){return (!h.closest('.hero')||h.classList.contains('fill-me'))&&!h.closest('.xp')&&!h.closest('.rs')}).map(function(el){
    el.classList.add('fill'); wrapWords(el);
    return {el:el,ws:$$('.w',el)};
  });
  // al entrar a una página, los títulos visibles se llenan solos aunque no haya scroll
  var gate=1, gRaf=0;
  function fillGate(){
    if(RM)return; cancelAnimationFrame(gRaf); gate=0; var t0=null;
    (function step(t){ if(t0===null)t0=t; gate=cl((t-t0)/2600); gate=gate*gate*(3-2*gate); fillUpdate(); if(gate<1)gRaf=requestAnimationFrame(step) })(performance.now());
  }
  function fillUpdate(){
    if(RM)return; var H=innerHeight;
    fills.forEach(function(f){
      if(f.el.offsetParent===null)return;
      var r=f.el.getBoundingClientRect();
      // 0 cuando el bloque entra por abajo (85% de la pantalla), 1 cuando su final llega al 45%
      var k=f.el.classList.contains('fill-me')?.7:1;   // k<1: se necesita más scroll, así que se ve más lento
      var p=Math.min(gate,cl((H*.85-r.top)/((r.height+H*.4)*k))), n=f.ws.length;
      f.ws.forEach(function(w,i){var o=.14+.86*cl(p*(n+4)-i); w.style.setProperty('--o',o.toFixed(3))});
    });
  }
  window.addEventListener('resize',fillUpdate);

  /* ---------- Scroll suave con inercia (Lenis) ---------- */
  var lenis=null;
  if(false&&!RM&&window.Lenis){
    lenis=new Lenis({lerp:.075,wheelMultiplier:.9,smoothWheel:true});
    (function loop(t){lenis.raf(t);requestAnimationFrame(loop)})(performance.now());
  }
  function scrollToY(y,instant){ if(lenis)lenis.scrollTo(y,{immediate:!!instant,duration:1.6}); else window.scrollTo({top:y,behavior:instant?'auto':'smooth'}) }
  function scrollToEl(el,instant){ scrollToY(el.getBoundingClientRect().top+(window.scrollY||0),instant) }

  /* ---------- Hero: entrada y parallax ---------- */
  var hero=$('#hero');
  function heroUpdate(){
    if(RM||!hero||hero.offsetParent===null)return;
    var y=window.scrollY||0, H=hero.offsetHeight, p=cl(y/H);
    hero.style.setProperty('--hy',(y*.45).toFixed(1)+'px');
    hero.style.setProperty('--ht',(-y*.25).toFixed(1)+'px');
    hero.style.setProperty('--ho',(1-p*1.6).toFixed(3));
    hero.style.setProperty('--hb',(p*4).toFixed(2)+'px');
  }
  requestAnimationFrame(function(){requestAnimationFrame(function(){hero.classList.add('on')})});

  /* ---------- Apariciones de texto e imágenes ---------- */
  var TXT='.pr-o,.pr-date,.pr-title,.press-list li,.cs-grid .n,.cs-grid .h3,.body,.btn,.btn-dark,.btn-gold,.eyebrow,h1.h3,h3.h3,.h3:not(h2),.map,.pills,.fld,.form-actions,.lead,.incl,.sched,.wa-link,.room .info,.prop-grid .n,.prop-grid .t,.food-hero .gl,.foot .top>*,.foot .bottom>*,.thumbs,.marquee';
  var PICS='.pr-im,.split .pic,.svc .pic,.pd .ins,.pd .band-img,.duo,.cpic,.gal .main,.prop-grid .im,.art-grid .a,.cs-grid .im';
  var rvs=[];
  $$(TXT).forEach(function(el){
    if(el.classList.contains('fill')||el.classList.contains('fill-me')||el.closest('.xp')||el.closest('.rs')||el.closest('.hero.hv')||el.closest('.nav')||el.closest('.rv')||el.closest('.room .info')&&!el.matches('.room .info'))return;
    el.classList.add('rv'); rvs.push(el);
  });
  $$(PICS).forEach(function(el){ el.classList.add('rv-img'); rvs.push(el) });
  if(!RM&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      var batch=es.filter(function(e){return e.isIntersecting}).map(function(e){return e.target});
      batch.sort(function(a,b){return a.getBoundingClientRect().top-b.getBoundingClientRect().top});
      batch.forEach(function(el,i){ el.style.setProperty('--d',(i*.12).toFixed(2)+'s'); el.classList.add('in'); io.unobserve(el) });
    },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    rvs.forEach(function(el){io.observe(el)});
    /* al llegar al final de la página se muestran los elementos del pie que quedan debajo de la franja de activación */
    var revealEnd=function(){ if(innerHeight+scrollY>=document.documentElement.scrollHeight-4){ rvs.forEach(function(el){ if(!el.classList.contains('in')){ el.style.setProperty('--d','0s'); el.classList.add('in'); io.unobserve(el) } }) } };
    addEventListener('scroll',revealEnd,{passive:true}); revealEnd();
  } else rvs.forEach(function(el){el.classList.add('in')});

  /* ---------- Parallax de imágenes ---------- */
  var pxs=$$('.split .pic img,.svc .pic img,.pd .band-img img,.ov>img.bg,.hero.about>img,.duo .big img,.cpic .big img,.pr-im img,.gal .main img').map(function(el){el.classList.add('px');return el});
  function pxUpdate(){
    if(RM)return; var H=innerHeight;
    pxs.forEach(function(el){
      if(el.offsetParent===null)return;
      var box=(el.parentNode.getBoundingClientRect && el.classList.contains('bg'))?el.parentNode.getBoundingClientRect():el.parentNode.getBoundingClientRect();
      if(box.bottom<-100||box.top>H+100)return;
      var d=((box.top+box.height/2)-H/2)/(H/2+box.height/2);   // -1 arriba … 1 abajo
      el.style.setProperty('--py',(d*box.height*.05).toFixed(1)+'px');
    });
  }

  /* ---------- Alimentos: barrido de izquierda a derecha ---------- */
  var wipes=$$('#p-comida .duo .big img,#p-comida .duo .small img');
  wipes.forEach(function(el,i){ el.classList.add('wipe'); el.style.setProperty('--wd',(i*.25).toFixed(2)+'s') });
  if(RM||!('IntersectionObserver' in window)) wipes.forEach(function(el){el.classList.add('wipe-in')});
  else { /* se observa el contenedor (las imágenes con clip-path inset(100%) no reportan tamaño real) */
    var wio=new IntersectionObserver(function(es){ es.forEach(function(e){ wipes.forEach(function(el){ if(e.target.contains(el)) el.classList.toggle('wipe-in',e.isIntersecting) }) }) },{threshold:0,rootMargin:'0px 0px -10% 0px'});
    $$('#p-comida .duo').forEach(function(d){wio.observe(d)}) }

  /* ---------- Puntos de navegación por sección ---------- */
  var dots=document.createElement('nav'); dots.className='dots'; dots.setAttribute('aria-label','Secciones'); document.body.appendChild(dots);
  var secs=[];
  function buildDots(){
    var pg=$('.page:not([hidden])'); if(!pg)return;
    secs=[].slice.call(pg.children).filter(function(el){return /^(SECTION|DIV|ARTICLE)$/.test(el.tagName)&&el.offsetHeight>160});
    dots.innerHTML=secs.map(function(el,i){var h=el.querySelector('h1,h2,h3');return '<button type="button" aria-label="Ir a '+(h?h.textContent.trim().replace(/"/g,''):'sección '+(i+1))+'"></button>'}).join('');
    $$('button',dots).forEach(function(b,i){b.onclick=function(){scrollToEl(secs[i])}});
    dots.hidden=secs.length<2;
  }
  function dotsUpdate(){
    var mid=innerHeight/2, k=0, bs=$$('button',dots);
    secs.forEach(function(el,i){var r=el.getBoundingClientRect(); if(r.top<=mid)k=i});
    bs.forEach(function(b,i){b.classList.toggle('on',i===k)});
    var s=secs[k]; dots.classList.toggle('light',!!s&&(s.classList.contains('hero')||s.classList.contains('ov')&&innerWidth>=900));
  }

  /* ---------- Video del hero ---------- */
  (function(){
    var v=$('#hxVideo'); if(!v)return;
    v.muted=true; v.defaultMuted=true; v.playsInline=true; v.loop=true;
    function play(){var pl=v.play(); if(pl&&pl.catch)pl.catch(function(){})}
    v.addEventListener('canplay',function(){ if(!RM)play() });
    if(!RM){ play(); ['pointerdown','touchstart','wheel','keydown'].forEach(function(ev){window.addEventListener(ev,function(){if(v.paused)play()},{once:true,passive:true})}) }
  })();

  window.addEventListener('resize',function(){pxUpdate();dotsUpdate()});

  /* ---------- Propiedad: panel que se expande desde la tarjeta ---------- */
  var XP=['s-rest','s-spa','s-jard','s-concept'].map(function(id){
    var sec=document.getElementById(id), big=$('.band-img img',sec), ins=$('.ins img',sec);
    return {title:$('h2',sec).textContent.trim(), html:$$('.body',sec).map(function(p){return '<p>'+p.innerHTML+'</p>'}).join(''),
      img:big.getAttribute('data-img'), alt:big.alt, pos:big.style.objectPosition||'50% 50%', ins:ins.getAttribute('data-img'), insAlt:ins.alt};
  });
  var xp=$('#xp'), xpMedia=$('.xp-media',xp), xpImg=$('#xpImg'), xpIdx=-1, xpBusy=false, xpLast=null;
  var cards=$$('.prop-grid a[data-xp]');
  var EASE='cubic-bezier(.76,0,.24,1)';
  function cardRect(i){ var r=$('.im',cards[i]).getBoundingClientRect(), W=innerWidth, H=innerHeight;
    return 'inset('+r.top.toFixed(1)+'px '+(W-r.right).toFixed(1)+'px '+(H-r.bottom).toFixed(1)+'px '+r.left.toFixed(1)+'px)'; }
  function fillXP(i){
    var d=XP[i]; xpIdx=i;
    xpImg.src=IMG[d.img]; xpImg.alt=d.alt; xpImg.style.objectPosition=d.pos;
    $('#xpIns').src=IMG[d.ins]; $('#xpIns').alt=d.insAlt;
    var t=d.title.replace(/&/g,'&amp;'); $('#xpTitle').innerHTML=t.indexOf(' &amp; ')>-1?t.replace(' &amp; ','<br>&amp; '):t.replace(' ','<br>'); $('#xpTxt').innerHTML=d.html;
    $('#xpCount').textContent=('0'+(i+1))+' / 0'+XP.length;
  }
  function animate(el,from,to,dur,prop){ el.style.transition='none'; el.style.setProperty(prop,from); el.offsetWidth; el.style.transition=''; 
    el.style.transitionProperty='clip-path'; el.style.transitionDuration=dur+'ms'; el.style.transitionTimingFunction=EASE; el.style.setProperty(prop,to); }
  var xpLocked=false;
  function lock(on){ xpLocked=!!on }
  document.addEventListener('wheel',function(e){ if(xpLocked)e.preventDefault() },{passive:false});
  document.addEventListener('touchmove',function(e){ if(xpLocked)e.preventDefault() },{passive:false});
  function openXP(i){
    if(xpBusy||RM&&false)return; xpBusy=true; xpLast=document.activeElement;
    fillXP(i); xp.classList.add('open'); xp.setAttribute('aria-hidden','false'); lock(true);
    $('.prop-grid').classList.add('dim');
    var dur=RM?0:1150;
    xpMedia.style.transition='none'; xpMedia.style.clipPath=cardRect(i); xpImg.style.transition='none'; xpImg.style.transform='scale(1.25)';
    xpMedia.offsetWidth;
    xpMedia.style.transition='clip-path '+dur+'ms '+EASE; xpMedia.style.clipPath='inset(0px 0px 0px 0px)';
    xpImg.style.transition='transform '+(dur+500)+'ms cubic-bezier(.22,1,.36,1)'; xpImg.style.transform='scale(1)';
    xpMedia.style.setProperty('--xg','1');
    setTimeout(function(){ xp.classList.add('show'); $('#xpClose').focus({preventScroll:true}); xpBusy=false },RM?0:dur*.7);
  }
  function closeXP(){
    if(xpBusy||!xp.classList.contains('open'))return; xpBusy=true;
    xp.classList.remove('show');
    var dur=RM?0:1000;
    // si la tarjeta quedó fuera de pantalla, se acomoda detrás del panel para que la imagen vuelva a su lugar visible
    var cr=$('.im',cards[xpIdx]).getBoundingClientRect();
    if(cr.top<70||cr.bottom>innerHeight){ var ty=(window.scrollY||0)+cr.top-(innerHeight-cr.height)/2; if(lenis){lenis.start();lenis.scrollTo(ty,{immediate:true});lenis.stop()} else window.scrollTo(0,ty) }
    setTimeout(function(){
      xpMedia.style.transition='clip-path '+dur+'ms '+EASE; xpMedia.style.clipPath=cardRect(xpIdx);
      xpImg.style.transition='transform '+dur+'ms '+EASE; xpImg.style.transform='scale(1.25)';
      $('.prop-grid').classList.remove('dim');
      setTimeout(function(){ xp.classList.remove('open'); xp.setAttribute('aria-hidden','true'); lock(false); xpBusy=false;
        if(cards[xpIdx])cards[xpIdx].focus({preventScroll:true}); if(location.hash==='#concept-store'){try{history.replaceState(null,'','#propiedad')}catch(err){}} },dur);
    },RM?0:350);
  }
  function stepXP(k){
    if(xpBusy)return; xpBusy=true; var n=(xpIdx+k+XP.length)%XP.length;
    xp.classList.remove('show');
    setTimeout(function(){
      // la nueva imagen entra como una cortina desde el lado de la flecha
      var old=xpImg.cloneNode(); old.removeAttribute('id'); old.style.transition='none'; xpMedia.insertBefore(old,xpImg);
      fillXP(n);
      xpImg.style.transition='none'; xpImg.style.clipPath=k>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'; xpImg.style.transform='scale(1.12)'; xpImg.offsetWidth;
      xpImg.style.transition='clip-path 1000ms '+EASE+', transform 1400ms cubic-bezier(.22,1,.36,1)'; xpImg.style.clipPath='inset(0 0 0 0)'; xpImg.style.transform='scale(1)';
      setTimeout(function(){ old.remove(); xpImg.style.clipPath=''; xp.classList.add('show'); xpBusy=false },1000);
    },300);
  }
  function xpReset(){ if(!xp.classList.contains('open'))return; xp.classList.remove('open','show'); xp.setAttribute('aria-hidden','true'); $('.prop-grid').classList.remove('dim'); lock(false); xpBusy=false }
  cards.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault(); openXP(+a.dataset.xp)})});
  $('#xpClose').onclick=closeXP; $('#xpPrev').onclick=function(){stepXP(-1)}; $('#xpNext').onclick=function(){stepXP(1)};
  document.addEventListener('keydown',function(e){ if(!xp.classList.contains('open'))return;
    if(e.key==='Escape')closeXP(); else if(e.key==='ArrowRight')stepXP(1); else if(e.key==='ArrowLeft')stepXP(-1);
    else if(e.key==='Tab'){var f=$$('button',xp); if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()} else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}} });

  /* ---------- Mapa: tarjeta por zona (fija junto a la zona) con botón "Ver en el mapa" ---------- */
  (function(){
    var map=$('.ov .map'); if(!map)return;
    var tip=$('#mapTip'), mtImg=$('#mtImg'), go=$('#mtGo');
    var gmap=$('#gmap'), mClose=$('#mClose');
    var Z={
      volcan:{img:'glaciar',k:'Volcán',m:'Altiplano',n:'Tunupa',t:'Guardián ancestral del Altiplano, a los pies del hotel.',map:'https://maps.google.com/maps?q=Volc%C3%A1n+Tunupa,+Bolivia&z=11&output=embed'},
      salar:{img:'salar',k:'Salar',m:'A pocos minutos',n:'Salar de Uyuni',t:'La llanura blanca más grande del mundo.',map:'https://maps.google.com/maps?q=Salar+de+Uyuni,+Bolivia&z=9&output=embed'},
      panorama:{img:'resort',k:'Hotel',m:'Jirira',n:'Panorama Tunupa',t:'A los pies del volcán Tunupa, frente al salar.',map:gmap.dataset.src}
    };
    var cur=null, hits=$$('[data-z]',map), fills={}, tmr=null;
    $$('.mz-fill',map).forEach(function(f){fills[f.dataset.z]=f});
    var pin=$('.mz-pin',map);
    function place(e){
      var r=map.getBoundingClientRect(), cx=(e.touches?e.touches[0].clientX:e.clientX)-r.left, cy=(e.touches?e.touches[0].clientY:e.clientY)-r.top;
      var tw=tip.offsetWidth, th=tip.offsetHeight, x=cx+28, y=cy-th*.55;
      if(x+tw>r.width+60)x=cx-tw-28;
      y=Math.max(-th+90,Math.min(y,r.height-90));
      tip.style.left=x.toFixed(0)+'px'; tip.style.top=y.toFixed(0)+'px';
    }
    function show(z,e){
      var d=Z[z]; if(!d||map.classList.contains('showmap'))return;
      clearTimeout(tmr);
      if(cur!==z){
        $('#mtK').textContent=d.k; $('#mtM').textContent=d.m; $('#mtN').textContent=d.n; $('#mtT').textContent=d.t;
        mtImg.src=IMG[d.img]; mtImg.alt=d.n;
        tip.classList.remove('show'); void tip.offsetWidth; if(e)place(e);
      }
      cur=z; tip.classList.add('show'); tip.setAttribute('aria-hidden','false');
      Object.keys(fills).forEach(function(k){fills[k].classList.toggle('on',k===z)});
      pin.classList.toggle('hov',z==='panorama');
    }
    function hide(){ cur=null; tip.classList.remove('show'); tip.setAttribute('aria-hidden','true'); pin.classList.remove('hov'); Object.keys(fills).forEach(function(k){fills[k].classList.remove('on')}) }
    function later(){ clearTimeout(tmr); tmr=setTimeout(hide,320) }
    function openMap(z){ var d=Z[z||'panorama']; if(gmap.getAttribute('src')!==d.map)gmap.src=d.map; hide(); map.classList.add('showmap') }
    function closeMap(){ map.classList.remove('showmap') }
    go.addEventListener('click',function(e){ e.stopPropagation(); openMap(cur) });
    mClose.addEventListener('click',function(e){e.stopPropagation();closeMap()});
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeMap(); hide() } });
    var sw=null;
    tip.addEventListener('mouseenter',function(){ clearTimeout(tmr); clearTimeout(sw) });
    tip.addEventListener('mouseleave',later);
    hits.forEach(function(h){
      var z=h.dataset.z;
      h.addEventListener('mouseenter',function(e){ clearTimeout(sw); var ev={clientX:e.clientX,clientY:e.clientY};
        /* si ya hay una tarjeta abierta, espera un poco: así se puede cruzar otra zona camino al botón */
        if(cur&&cur!==z){ sw=setTimeout(function(){ show(z,ev) },260) } else show(z,e) });
      h.addEventListener('mouseleave',function(){ clearTimeout(sw) });
      h.addEventListener('mouseleave',later);
      h.addEventListener('click',function(e){ e.preventDefault(); if(z==='panorama'&&!matchMedia('(hover:none)').matches){ openMap('panorama'); return } show(z,e) });
    });
    document.addEventListener('click',function(e){ if(cur&&!tip.contains(e.target)&&!e.target.closest('[data-z]'))hide() });
  })();

  route();
})();
