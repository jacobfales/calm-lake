/* Course mode for book.html. #shame = chapter page, #shame/2 = lesson 2 of that chapter.
   Splits each chapter into lessons (one per .part heading) without changing the book text. */
(function(){
  var LEARN=window.LEARN||[],CH={},ORDER=[];
  LEARN.forEach(function(g){g.chapters.forEach(function(c){c.group=g.name;CH[c.id]=c;ORDER.push(c.id)})});
  var EMO=/^((?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)\s*/u;
  var ICON={x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>'};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function load(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
  function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function done(id){return load('sr-les-'+id,[])}
  function markDone(id,n){var d=done(id);if(d.indexOf(n)<0){d.push(n);save('sr-les-'+id,d)}try{localStorage.setItem('sr-read-'+id,'1')}catch(e){}}

  /* wrap each chapter's content into .lesson blocks */
  var L={};
  [].forEach.call(document.querySelectorAll('details.sec'),function(d){
    var sb=d.querySelector('.sb');if(!sb)return;var kids=[].slice.call(sb.childNodes),pre=[],cur=null,list=[];
    kids.forEach(function(n){
      if(n.nodeType===1&&n.classList.contains('part')){cur=document.createElement('div');cur.className='lesson';sb.appendChild(cur);cur.appendChild(n);
        if(!list.length)pre.forEach(function(p){cur.appendChild(p)});list.push(cur);return}
      if(n.nodeType===1&&(n.classList.contains('pager')||n.classList.contains('closeb')))return;
      if(cur)cur.appendChild(n);else pre.push(n);
    });
    list.forEach(function(les,i){var e=document.createElement('div');e.className='leye';les.insertBefore(e,les.firstChild);e.dataset.i=i});
    L[d.id]=list;
  });

  var course=document.createElement('div');course.id='course';
  var top=document.createElement('div');top.id='ptop';
  var bot=document.createElement('div');bot.id='pbot';
  document.body.insertBefore(course,document.body.firstChild);document.body.appendChild(top);document.body.appendChild(bot);
  var accent=function(d){return getComputedStyle(d).getPropertyValue('--c')};

  function title(t){var m=t.match(EMO);return m?{e:m[1],t:t.slice(m[0].length)}:{e:'',t:t}}

  function showCourse(id){
    var c=CH[id],d=document.getElementById(id),les=c.lessons,dn=done(id),last=load('sr-last',{});
    var nDone=les.filter(function(_,i){return dn.indexOf(i)>=0}).length,mins=les.reduce(function(a,l){return a+l.min},0);
    var resume=last.c===id?last.n:les.findIndex(function(_,i){return dn.indexOf(i)<0});
    var all=nDone===les.length;if(resume<0||resume==null)resume=0;
    var go=all?'Read it again':nDone||last.c===id?'Continue · Lesson '+(resume+1):'Start';
    var nx=CH[ORDER[ORDER.indexOf(id)+1]];
    course.style.setProperty('--tc',c.tile);course.style.setProperty('--c',accent(d));
    course.innerHTML='<a class="cback" href="index.html#learn">'+ICON.l.replace('<svg','<svg width="18" height="18"')+'Learn</a>'+
     '<div class="cwrap"><div class="cside"><div class="chero"><span class="cemo">'+c.emoji+'</span>'+(all?'<span class="cdone">✓ Done</span>':'')+'</div>'+
     '<div class="ceye">Chapter '+esc(c.num)+' · '+esc(c.group)+'</div><h1 class="ctitle">'+esc(c.title)+'</h1><p class="cdesc">'+esc(c.desc)+'</p>'+
     '<div class="cfacts"><span>'+les.length+' lessons</span><span>'+mins+' min</span>'+(nDone?'<span>'+nDone+' done</span>':'')+'</div>'+
     (nDone?'<div class="cbar"><i style="width:'+(nDone/les.length*100)+'%"></i></div>':'')+
     '<a class="cgo" href="#'+id+'/'+(all?1:resume+1)+'">'+ICON.play+esc(go)+'</a></div>'+
     '<div><div class="clab">Lessons</div><ol class="clist">'+les.map(function(l,i){var t=title(l.t),ok=dn.indexOf(i)>=0;
       return '<li><a href="#'+id+'/'+(i+1)+'" class="'+(ok?'done':'')+(i===resume&&!all?' here':'')+'"><span class="lth">'+(t.e||i+1)+'</span><span class="lt">'+esc(t.t)+'<small>'+(i===resume&&!all&&nDone?'Up next · ':'')+l.min+' min</small></span><span class="lst" aria-label="'+(ok?'Done':'Not done')+'">✓</span></a></li>'}).join('')+'</ol>'+
     (nx?'<a class="cnext" href="#'+nx.id+'" style="--ntc:'+nx.tile+'"><span class="ne">'+nx.emoji+'</span><span><small>Next chapter</small><b>'+esc(nx.short)+'</b></span><span class="ar">›</span></a>':'')+
     '</div></div>';
    document.title=c.short+' · Learn';
  }

  var cur=null;
  function showLesson(id,n,spot){
    var c=CH[id],d=document.getElementById(id),list=L[id];if(!list||!list[n])return showCourse(id);
    [].forEach.call(document.querySelectorAll('details.sec.cur'),function(x){x.classList.remove('cur')});
    d.classList.add('cur');if(!d.open)d.open=true;
    list.forEach(function(x,i){x.classList.toggle('on',i===n)});
    list[n].querySelector('.leye').textContent='Lesson '+(n+1)+' of '+list.length+' · '+c.lessons[n].min+' min';
    var a=accent(d);top.style.setProperty('--c',a);
    top.innerHTML='<div class="in"><a class="px" href="#'+id+'" aria-label="Close lesson">'+ICON.x+'</a><div class="segs" aria-hidden="true">'+list.map(function(_,i){return '<i'+(i<=n?' class="on"':'')+'></i>'}).join('')+'</div><span class="pcount">'+(n+1)+' / '+list.length+'</span></div>';
    var last=n===list.length-1;
    bot.innerHTML='<div class="in"><button class="pb back" type="button" aria-label="Previous lesson"'+(n?'':' disabled')+'>'+ICON.l+'</button><button class="pb next" type="button">'+(last?'Finish chapter ✓':'Next'+ICON.r)+'</button></div>';
    bot.querySelector('.back').onclick=function(){if(n)go('#'+id+'/'+n)};
    bot.querySelector('.next').onclick=function(){markDone(id,n);if(last){save('sr-last',{});go('#'+id)}else{save('sr-last',{c:id,n:n+1});go('#'+id+'/'+(n+2))}};
    save('sr-last',{c:id,n:n});cur={id:id,n:n};
    document.title=c.short+' · Lesson '+(n+1);
    if(spot){var el=document.getElementById(spot);if(el)requestAnimationFrame(function(){el.scrollIntoView({block:'start'});scrollBy(0,-90)});else scrollTo(0,0)}else scrollTo(0,0);
  }

  function go(h){if(location.hash===h)route();else location.hash=h}
  function route(){
    var h=decodeURIComponent(location.hash.slice(1)),m=h.match(/^([\w-]+)\/(\d+)$/),cls='';cur=null;
    if(m&&CH[m[1]]){cls='cm cm-lesson';showLesson(m[1],+m[2]-1)}
    else if(CH[h]){cls='cm cm-course';showCourse(h);scrollTo(0,0)}
    else if(!h||h==='contents'){location.replace('index.html#learn');return}
    else if(h==='pick'||(document.getElementById(h)&&document.getElementById(h).closest('#pick'))){cls='cm cm-cards';var pk=document.getElementById('pick');pk.open=true;
      course.style.setProperty('--c','#f39276');course.innerHTML='<a class="cback" href="index.html#learn">'+ICON.l.replace('<svg','<svg width="18" height="18"')+'Learn</a>';
      document.title='Cue cards · Learn';var t=h!=='pick'&&document.getElementById(h);var sc=function(){if(t)t.scrollIntoView({block:'start'});else scrollTo(0,0)};sc();setTimeout(sc,80)}
    else{var el=document.getElementById(h),sec=el&&el.closest&&el.closest('details.sec'),les=el&&el.closest&&el.closest('.lesson');
      if(sec&&les&&CH[sec.id]){cls='cm cm-lesson';showLesson(sec.id,L[sec.id].indexOf(les),h)}}
    document.body.className=document.body.className.replace(/\bcm(-\w+)?\b/g,'').trim()+(cls?' '+cls:'');
  }
  /* catch in-book links before the old script does, so they open as lessons */
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute('href');
    var id=h.slice(1).split('/')[0];if(CH[id]||(document.getElementById(id)&&document.getElementById(id).closest('.lesson'))||h==='#contents'||h==='#pick'){e.preventDefault();e.stopPropagation();go(h)}},true);
  addEventListener('hashchange',route);
  addEventListener('keydown',function(e){if(!cur||e.metaKey||e.ctrlKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;
    if(e.key==='ArrowRight'){e.preventDefault();bot.querySelector('.next').click()}
    else if(e.key==='ArrowLeft'&&cur.n){e.preventDefault();go('#'+cur.id+'/'+cur.n)}
    else if(e.key==='Escape'){go('#'+cur.id)}});
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  route();
})();
