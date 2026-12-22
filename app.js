// 화면 그리기 (수정할 필요 없음)
(function(){
  var key=document.body.dataset.kit, g=(window.GUIDES||{})[key], t=document.getElementById('t'), L=document.getElementById('list');
  if(!g){t.textContent='조립도를 찾을 수 없어요';return;}
  document.title=g.title+' 조립도'; document.body.style.background=g.color; t.textContent=g.title;
  var sections=g.sections||[{title:'',open:true,items:g.items||[]}];
  function safeHref(f){ if(/^https:\/\//i.test(f)) return f; if(/^[a-z0-9\/._-]+$/i.test(f)&&f.indexOf('..')<0) return '/'+f.replace(/^\/+/,''); return null; }
  sections.forEach(function(sec){
    var box=document.createElement('details'); box.className='sec'; if(sec.open||sections.length===1) box.open=true;
    var sum=document.createElement('summary'); sum.textContent=(sec.title||'조립도')+' ('+(sec.items||[]).length+')'; sum.style.color=g.accent; box.appendChild(sum);
    (sec.items||[]).forEach(function(it){
      var href=safeHref(it.file||''); if(!href) return;
      var a=document.createElement('a'); a.className='card';
      if(/^\/pdf\/.+\.pdf$/i.test(href)){ a.href='/viewer.html?f='+encodeURIComponent(href.slice(1))+'&t='+encodeURIComponent(it.name||''); }
      else { a.href=href; a.target='_blank'; a.rel='noopener noreferrer'; }
      var src=it.img?safeHref(it.img):null;
      if(src){var im=document.createElement('img');im.className='thumb';im.src=src;im.alt='';im.loading='lazy';
        im.onerror=function(){this.style.visibility='hidden';};a.appendChild(im);}
      var left=document.createElement('span'); left.className='txt'; var nm=document.createElement('span'); nm.textContent=it.name||''; left.appendChild(nm);
      if(it.new){var n=document.createElement('em');n.className='new';n.textContent='NEW';left.appendChild(n);}
      if(it.note){var s=document.createElement('small');s.textContent=it.note;left.appendChild(s);}
      var right=document.createElement('span'); right.className='go'; right.style.background=g.accent; right.textContent=it.type||'열기';
      a.appendChild(left); a.appendChild(right); box.appendChild(a);
    });
    L.appendChild(box);
  });
})();
