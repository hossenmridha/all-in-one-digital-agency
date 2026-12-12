/* ALL IN ONE DIGITAL AGENCY — shared front-end */
(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* year */
  $$('.yr').forEach(function(el){el.textContent=new Date().getFullYear()});

  /* header shadow */
  var head=$('.site-head');
  function onScroll(){ if(head) head.classList.toggle('scrolled', window.scrollY>8); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* mobile nav */
  var burger=$('#burger'), links=$('#navLinks');
  if(burger&&links){
    burger.addEventListener('click',function(){
      var o=links.classList.toggle('open');
      burger.setAttribute('aria-expanded',o?'true':'false');
      burger.textContent=o?'✕':'☰';
    });
    $$('#navLinks > .nav-item > a').forEach(function(a){
      a.addEventListener('click',function(){ links.classList.remove('open'); burger.textContent='☰'; });
    });
  }
  /* mobile services dropdown */
  var dropItem=$('.nav-item.has-drop');
  if(dropItem){
    var parentA=dropItem.querySelector(':scope > a');
    parentA.addEventListener('click',function(e){
      if(window.innerWidth<=1080){ e.preventDefault(); dropItem.classList.toggle('open'); }
    });
  }

  /* active nav (works with clean URLs and .html links) */
  function navTarget(href){
    var segs=String(href||'').split('?')[0].split('/').filter(Boolean);
    var last=segs.length?segs[segs.length-1]:'';
    return last.replace(/.html$/,'');
  }
  var psegs=location.pathname.split('/').filter(Boolean);
  var here=psegs.length?psegs[psegs.length-1].replace(/.html$/,''):'';
  $$('.nav-links > .nav-item').forEach(function(item){
    var a=item.querySelector('a'); if(!a) return;
    var on=navTarget(a.getAttribute('href'))===here;
    if(!on&&item.classList.contains('has-drop')){
      var dropHit=$$('.drop a',item).filter(function(x){return navTarget(x.getAttribute('href'))===here});
      if(dropHit.length) on=true;
    }
    if(on) a.classList.add('active');
  });

  /* marquee — JS-driven so it slides even when the OS disables CSS animations */
  var mq=$('#mqTrack');
  if(mq){
    var x=0, half=0, last=null;
    function measure(){ half=mq.scrollWidth/2; }
    measure();
    window.addEventListener('resize',measure);
    setTimeout(measure,600);
    if(document.fonts&&document.fonts.ready){ document.fonts.ready.then(measure); }
    function step(ts){
      if(last===null) last=ts;
      var dt=Math.min(ts-last,50); last=ts;
      x-=dt*0.09;
      if(half>0 && -x>=half) x+=half;
      mq.style.transform='translateX('+x+'px)';
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* reveal on scroll */
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-count]',e.target).forEach(runCount);
      if(e.target.hasAttribute('data-count')) runCount(e.target);
      io.unobserve(e.target);
    });
  },{threshold:.18});
  function runCount(el){
    if(el.dataset.done) return; el.dataset.done=1;
    var target=+el.getAttribute('data-count'), t0=null;
    function stepTs(ts){ if(!t0)t0=ts; var p=Math.min((ts-t0)/1200,1); el.textContent=Math.round(target*p); if(p<1)requestAnimationFrame(stepTs); }
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ el.textContent=target; return; }
    requestAnimationFrame(stepTs);
  }
  $$('.reveal').forEach(function(el){ io.observe(el); });
  setTimeout(function(){ $$('.reveal:not(.in)').forEach(function(el){ el.classList.add('in'); }); },1600);

  /* reviews slider */
  var track=$('#revTrack');
  if(track){
    var idx=0;
    function perView(){ return window.innerWidth>=860?2:1 }
    function maxIdx(){ return track.children.length-perView() }
    function show(){
      idx=Math.max(0,Math.min(idx,maxIdx()));
      track.style.transform='translateX(-'+(idx*(100/perView()))+'%)';
      var c=$('#revCount');
      if(c) c.textContent='Showing '+(idx+1)+'–'+Math.min(idx+perView(),track.children.length)+' of '+track.children.length+' reviews';
    }
    var nx=$('#revNext'), pv=$('#revPrev');
    if(nx) nx.addEventListener('click',function(){ idx=idx>=maxIdx()?0:idx+1; show(); });
    if(pv) pv.addEventListener('click',function(){ idx=idx<=0?maxIdx():idx-1; show(); });
    window.addEventListener('resize',show); show();
  }

  /* pricing toggle */
  var tgM=$('#tgMonthly'), tgQ=$('#tgQuarterly');
  function setBilling(q){
    if(!tgM||!tgQ) return;
    tgM.classList.toggle('on',!q); tgQ.classList.toggle('on',q);
    $$('[data-m]').forEach(function(el){
      var v=q?el.getAttribute('data-q'):el.getAttribute('data-m');
      el.textContent=v.replace(/\B(?=(\d{3})+(?!\d))/g,',');
    });
  }
  if(tgM&&tgQ){ tgM.addEventListener('click',function(){setBilling(false)}); tgQ.addEventListener('click',function(){setBilling(true)}); }

  /* growth check */
  var checkList=$('#checkList');
  if(checkList){
    var CHECKS=[
      {t:"My website loads in under 3 seconds",s:"Speed directly affects rankings and conversions."},
      {t:"We rank on page 1 for what we sell",s:"If buyers can't find you, they find competitors."},
      {t:"Our Google Business Profile is optimised",s:"Critical for local customers and map visibility."},
      {t:"GA4 tracking is set up and verified",s:"No measurement means no smart decisions."},
      {t:"The website turns visitors into enquiries",s:"Clear offers, proof and calls-to-action on every page."},
      {t:"We publish helpful content regularly",s:"Content compounds — it's how organic growth scales."},
      {t:"Our branding looks consistent everywhere",s:"Consistency builds trust before the first conversation."},
      {t:"We get a clear marketing report regularly",s:"You should always know what your budget produced."}
    ];
    var boxes=[];
    CHECKS.forEach(function(c){
      var lab=document.createElement('label'); lab.className='check-item';
      lab.innerHTML='<input type="checkbox"><span><b></b><span></span></span>';
      lab.querySelector('b').textContent=c.t;
      lab.querySelectorAll('span')[1].textContent=c.s;
      var box=lab.querySelector('input'); boxes.push(box);
      box.addEventListener('change',updateScore); checkList.appendChild(lab);
    });
    function updateScore(){
      var done=boxes.filter(function(b){return b.checked}).length;
      var score=Math.round(done/boxes.length*100);
      $('#scoreNum').textContent=score;
      $('#scoreBar').style.width=score+'%';
      var msg=$('#scoreMsg'), rec=$('#scoreRec');
      var missing=CHECKS.filter(function(c,i){return !boxes[i].checked});
      if(done===0){ msg.textContent='Tick the items on the left to see where your digital presence stands today.'; rec.textContent=''; return; }
      if(score===100){ msg.textContent='Excellent — your foundations are complete. The next level is optimisation and scale.'; rec.textContent='Recommended next step: a Growth or Scale plan to compound what is working.'; return; }
      msg.textContent=score<50?'Your foundations have real gaps — each one is quietly costing you customers. The good news: they are all fixable.':score<80?'A solid base with a few leaks. Closing the remaining gaps is where the fastest growth usually hides.':'Almost there — just a couple of gaps between you and a complete growth system.';
      rec.textContent='Fix first: '+missing[0].t+'.';
    }
    updateScore();
  }

  /* contact form — sends to /api/contact (Telegram notification), falls back to email app */
  var form=$('#cForm');
  if(form){
    $$('#svcChips .chip').forEach(function(ch){ ch.addEventListener('click',function(){ ch.classList.toggle('on'); }); });
    function briefText(){
      var svcs=[]; $$('#svcChips .chip.on').forEach(function(c){ svcs.push(c.textContent); });
      return 'Name: '+($('#fName').value||'—')+'\nBusiness/Website: '+($('#fBiz').value||'—')+'\nEmail: '+($('#fEmail').value||'—')+'\nServices needed: '+(svcs.join(', ')||'—')+'\n90-day goal: '+($('#fGoal').value||'—');
    }
    var submitting=false;
    function mailtoFallback(){
      var subject='Project Brief — '+($('#fBiz').value||$('#fName').value||'New Project');
      var body='Hi All In One Digital Agency,\n\nHere is my project brief:\n\n'+briefText()+'\n\nPlease reply with a free audit and next steps.';
      var url='mailto:info@allinonedigitalagency.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
      var fb=$('#mailFallback'), fl=$('#mailFallbackLink');
      if(fl) fl.href=url;
      if(fb) fb.hidden=false;
      $('#formNote').textContent='Could not send automatically — opening your email app with the brief pre-filled instead. Just press send there.';
      if(fl) fl.click();
    }
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(submitting) return;
      var btn=form.querySelector('button[type="submit"]');
      var svcs=[]; $$('#svcChips .chip.on').forEach(function(c){ svcs.push(c.textContent); });
      var payload={
        name:$('#fName').value, business:$('#fBiz').value, email:$('#fEmail').value,
        services:svcs.join(', '), goal:$('#fGoal').value,
        company:$('#fCompany')?$('#fCompany').value:'',
        source:document.title||'Contact form'
      };
      submitting=true;
      if(btn){ btn.disabled=true; btn.textContent='Sending…'; }
      var ctrl=window.AbortController?new AbortController():null;
      var to=setTimeout(function(){ if(ctrl) ctrl.abort(); },10000);
      fetch('api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:ctrl?ctrl.signal:undefined})
        .then(function(r){ return r.json().catch(function(){ return {}; }); })
        .then(function(res){
          clearTimeout(to);
          if(res&&res.ok){
            var safeName=String(payload.name||'').replace(/[<>&"]/g,'').slice(0,60);
            form.innerHTML='<div style="text-align:center;padding:34px 10px"><div style="font-size:54px;line-height:1">✅</div><h3 style="font-size:26px;color:#fff;margin:16px 0 10px">Message received!</h3><p style="color:var(--dark-muted);max-width:420px;margin:0 auto">Thank you, '+safeName+' — your brief is in. We reply within 1 business day.</p><a class="btn btn-wa" style="margin-top:24px" href="https://wa.me/8801850573034?text=Hello%20All%20In%20One%20Digital%20Agency" target="_blank" rel="noopener">Continue on WhatsApp <span class="arr">→</span></a></div>';
          } else {
            mailtoFallback();
          }
        })
        .catch(function(){ clearTimeout(to); mailtoFallback(); })
        .finally(function(){
          submitting=false;
          var newBtn=form.querySelector('button[type="submit"]');
          if(newBtn){ newBtn.disabled=false; newBtn.innerHTML='Send My Project Brief <span class="arr">→</span>'; }
        });
    });
    var copyBtn=$('#copyBrief');
    if(copyBtn) copyBtn.addEventListener('click',function(){
      var btn=copyBtn, txt=briefText();
      function done(){ btn.textContent='✓ Brief Copied — Paste It Anywhere'; setTimeout(function(){ btn.textContent='Copy My Brief Instead'; },2600); }
      if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done).catch(done); } else { done(); }
    });
  }
})();
