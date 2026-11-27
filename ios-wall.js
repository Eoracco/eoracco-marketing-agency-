/* EORACCO Live Wall — a band of ticking Live Activity cards for the iOS section of apps.html.
   Every <div class="ios-wall-band"> that appears inside #page gets the wall, inside a shadow root so the
   card styles and the site styles cannot touch each other. The page re-renders on a language change;
   a wall whose host has left the document stops its own clock. */
(function () {
var CSS = ':host{display:block;position:absolute;inset:0;overflow:hidden;contain:strict;\n'+
'  color-scheme:dark;\n'+
'  --bg:#000; --card:rgba(9,9,14,.82); --line:rgba(255,255,255,.06); --ink:#fff; --dim:rgba(255,255,255,.5);\n'+
'  --amber:#FBBF24; --red:#FF453A; --mint:#3DDC97; --blue:#5B8CFF; --violet:#A7A1FF; --pink:#FF6FA5;\n'+
'  --round:ui-rounded,"SF Pro Rounded","SF Pro Display",-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",system-ui,sans-serif;\n'+
'}\n'+
'*{box-sizing:border-box;margin:0;padding:0}\n'+
'.zoom{color:var(--ink);font:500 12px/1.2 var(--round);letter-spacing:0;text-align:left;-webkit-font-smoothing:antialiased}\n'+
'button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}\n'+
':focus-visible{outline:2px solid var(--amber);outline-offset:3px}\n'+
'\n'+
'\n'+
'.zoom{position:absolute;inset:0;transform-origin:50% 50%}\n'+
'.wall{position:absolute;left:50%;top:-60px;display:flex;gap:14px;align-items:flex-start;transform:translateX(-50%) scale(var(--s,1));transform-origin:50% 0}\n'+
'.col{flex:none;width:212px}\n'+
'.col.s{width:96px}\n'+
'.track{display:grid;gap:14px;animation:up var(--t,60s) linear infinite}\n'+
'@keyframes up{to{transform:translateY(calc(-50% - 7px))}}\n'+
'/* the wall waits close and soft, then pulls back the first time it scrolls into view */\n'+
'.zoom{transform:scale(1.7)}\n'+
'.col{filter:blur(calc(3px + var(--d)*5px));opacity:calc(.85 - var(--d)*.2)}\n'+
'.go .zoom{animation:pull 2.4s cubic-bezier(.16,1,.3,1) both}\n'+
'.go .col{animation:focus 2s cubic-bezier(.3,0,.2,1) both;animation-delay:calc(var(--d)*.14s)}\n'+
'@keyframes pull{from{transform:scale(1.7)}to{transform:scale(1)}}\n'+
'@keyframes focus{to{filter:blur(0);opacity:1}}\n'+
'.zoom.go{transform:none}\n'+
'.paused .track,.paused *{animation-play-state:paused!important}\n'+
'\n'+
'/* ── cards ── */\n'+
'.w{display:grid;gap:9px;padding:14px 16px 15px;border-radius:26px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);transition:transform .25s cubic-bezier(.3,1.4,.5,1),box-shadow .25s}\n'+
'.w:hover{transform:scale(1.045);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16),0 18px 40px -16px rgba(0,0,0,.9)}\n'+
'.row{display:flex;align-items:center;justify-content:space-between;gap:8px}\n'+
'.k{display:flex;align-items:center;gap:5px;font-size:9.5px;color:var(--dim);white-space:nowrap}\n'+
'.big{font-size:23px;font-weight:600;letter-spacing:-.01em;font-variant-numeric:tabular-nums;white-space:nowrap}\n'+
'.mid{font-size:14px;font-weight:600;white-space:nowrap}\n'+
'.sub{font-size:10px;color:var(--dim);white-space:nowrap}\n'+
'.chip{flex:none;white-space:nowrap;padding:4px 9px;border-radius:99px;font-size:9px;font-weight:600;background:rgba(255,255,255,.1)}\n'+
'.red{color:var(--red)}.amber{color:var(--amber)}.mint{color:var(--mint)}.blue{color:var(--blue)}.violet{color:var(--violet)}.pink{color:var(--pink)}\n'+
'.live{width:6px;height:6px;border-radius:50%;background:var(--red);animation:blink 1.2s ease-in-out infinite}\n'+
'@keyframes blink{50%{opacity:.25}}\n'+
'.eq{display:flex;align-items:flex-end;gap:2px;height:26px}\n'+
'.eq i{flex:1;height:100%;border-radius:2px;background:currentColor;transform-origin:bottom;animation:eq 1s ease-in-out infinite alternate}\n'+
'@keyframes eq{from{transform:scaleY(.18)}to{transform:scaleY(1)}}\n'+
'.eq.wave{align-items:center}.eq.wave i{transform-origin:center}\n'+
'.bar{height:4px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden}\n'+
'.bar i{display:block;height:100%;border-radius:4px;background:currentColor;width:var(--p,40%);transition:width .9s cubic-bezier(.16,1,.3,1)}\n'+
'.ring{flex:none;width:34px;height:34px;border-radius:50%;background:conic-gradient(currentColor calc(var(--p,0)*1%),rgba(255,255,255,.14) 0);-webkit-mask:radial-gradient(circle,transparent 11px,#000 11.5px);mask:radial-gradient(circle,transparent 11px,#000 11.5px)}\n'+
'.steps{display:flex;align-items:center}\n'+
'.steps i{flex:none;width:9px;height:9px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.3);transition:.4s}\n'+
'.steps i.on{background:currentColor;box-shadow:none}\n'+
'.steps u{flex:1;height:2px;background:rgba(255,255,255,.16);position:relative}\n'+
'.steps u:after{content:"";position:absolute;inset:0;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .5s}\n'+
'.steps u.on:after{transform:scaleX(1)}\n'+
'.frames{display:flex;align-items:flex-end;gap:5px}\n'+
'.frames i{border-radius:3px;box-shadow:inset 0 0 0 1.5px currentColor}\n'+
'.frames i:nth-child(1){width:10px;height:17px}\n'+
'.frames i:nth-child(2){width:19px;height:11px}\n'+
'.blob{flex:none;width:30px;height:30px;background:var(--violet);animation:blob 5s ease-in-out infinite}\n'+
'@keyframes blob{0%,100%{border-radius:50%;transform:rotate(0)}33%{border-radius:26%;transform:rotate(90deg)}66%{border-radius:50% 50% 50% 10%;transform:rotate(200deg)}}\n'+
'.orb{flex:none;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,var(--pink) 45%,#7a2148);animation:bob 2.4s ease-in-out infinite}\n'+
'.orb.b{background:radial-gradient(circle at 35% 30%,#fff,var(--blue) 45%,#1f2f7a);animation-delay:-1.2s}\n'+
'@keyframes bob{50%{transform:translateY(-3px)}}\n'+
'.swap{position:relative;height:17px;overflow:hidden}\n'+
'.swap b{display:block;height:17px;font-size:14px;font-weight:600;transition:transform .6s cubic-bezier(.7,0,.2,1)}\n'+
'.swap.flip b{transform:translateY(-100%)}\n'+
'\n'+
'/* ── pills ── */\n'+
'.p{display:flex;align-items:center;justify-content:space-between;gap:6px;height:40px;padding:0 13px;border-radius:20px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);font-size:11px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}\n'+
'.p svg{flex:none;width:11px;height:11px;fill:currentColor}\n'+
'\n'+
'@media (prefers-reduced-motion:reduce){.track{animation:none}.zoom{transform:none}.col{filter:none;opacity:1}.go .zoom,.go .col{animation:none}}\n'+
'';

function mount(host){
  if(host.dataset.on)return;host.dataset.on='1';
  var root=host.attachShadow({mode:'open'});
  root.innerHTML='<style>'+CSS+'</style><div class="zoom" id="zoom"><div class="wall" id="wall"></div></div>';
  var wall=root.getElementById('wall'),zoom=root.getElementById('zoom'),visible=false,timer,played=false;
  function R(a,b){return a+Math.random()*(b-a)}
  function eq(n,cls,color){
    var s='<div class="eq '+(cls||'')+' '+color+'">';
    for(var i=0;i<n;i++)s+='<i style="animation-duration:'+R(.45,1.1).toFixed(2)+'s;animation-delay:-'+R(0,1).toFixed(2)+'s"></i>';
    return s+'</div>';
  }
  function mmss(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  var ICON={
    heart:'<svg viewBox="0 0 12 12"><path d="M6 10.6C2.2 8 .8 6.2.8 4.3A2.6 2.6 0 0 1 6 3.1a2.6 2.6 0 0 1 5.2 1.2c0 1.9-1.4 3.7-5.2 6.3z"/></svg>',
    bolt:'<svg viewBox="0 0 12 12"><path d="M7 .5 2 7h3l-.8 4.5L10 5H6.6z"/></svg>',
    star:'<svg viewBox="0 0 12 12"><path d="m6 .8 1.6 3.4 3.7.4-2.8 2.5.8 3.7L6 8.9l-3.3 1.9.8-3.7L.7 4.6l3.7-.4z"/></svg>',
    up:'<svg viewBox="0 0 12 12"><path d="M6 1 10.5 6H7.4v5H4.6V6H1.5z"/></svg>',
    clock:'<svg viewBox="0 0 12 12"><path d="M6 .8a5.2 5.2 0 1 0 0 10.4A5.2 5.2 0 0 0 6 .8zm.7 2.2v2.8l2 1.2-.7 1.1L5.3 6.5V3z"/></svg>',
    eye:'<svg viewBox="0 0 12 12"><path d="M6 2.4c2.6 0 4.6 1.7 5.6 3.6-1 1.9-3 3.6-5.6 3.6S1.4 7.9.4 6c1-1.9 3-3.6 5.6-3.6zm0 1.7a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8z"/></svg>',
    chat:'<svg viewBox="0 0 12 12"><path d="M1 2.6C1 1.7 1.7 1 2.6 1h6.8c.9 0 1.6.7 1.6 1.6v4.3c0 .9-.7 1.6-1.6 1.6H5.6L2.8 11V8.5h-.2C1.7 8.5 1 7.800 1 6.900z"/></svg>',
    dot:'<svg viewBox="0 0 12 12"><circle cx="6" cy="6" r="4.2"/></svg>',
    arrow:'<svg viewBox="0 0 12 12"><path d="M3 2h7v7H8V5.400L3.200 10.200 1.800 8.800 6.600 4H3z"/></svg>'
  };

  /* Wide cards. Each takes a seed 0..1 so repeats do not all show the same number. */
  var CARDS=[
    function(s){var t=Math.round(18+s*140);return '<div class="w"><div class="row"><span class="k"><i class="live"></i>TwoTake · Recording</span><span class="k">4K 60</span></div>'+
      '<div class="row"><b class="big red" data-up="'+t+'">'+mmss(t)+'</b><span class="chip violet">9:16 + 16:9</span></div>'+eq(26,'','red')+'</div>'},
    function(s){var n=Math.round(1+s*4);return '<div class="w"><div class="row"><span class="k">SpeakFix · Listening</span><span class="chip mint"><span data-count="'+n+'" data-step=".12" data-max="9">'+n+'</span> fixes</span></div>'+
      eq(34,'wave','mint')+'<div class="sub">Say it once. See what to change.</div></div>'},
    function(s){var a=Math.round(1+s*3),b=Math.round(R(0,3)),t=Math.round(30+s*60);return '<div class="w"><div class="row"><span class="k">Pompolo · Round '+(2+Math.round(s*5))+'</span><span class="k" data-down="'+t+'" data-reset="90">'+mmss(t)+'</span></div>'+
      '<div class="row"><span class="orb b"></span><b class="big"><span data-count="'+a+'" data-step=".05" data-max="9">'+a+'</span> – <span data-count="'+b+'" data-step=".05" data-max="9">'+b+'</span></b><span class="orb"></span></div>'+
      '<div class="bar pink" style="--p:'+Math.round(t/90*100)+'%" data-bar="down"><i></i></div></div>'},
    function(s){var v=Math.round(90+s*120);return '<div class="w"><div class="row"><span class="k">Campaign · Spend today</span><span class="k">of $250</span></div>'+
      '<div class="row"><b class="big amber">$<span data-count="'+v+'" data-step=".5" data-max="250" data-bar="up">'+v+'</span></b>'+eq(14,'','amber')+'</div>'+
      '<div class="bar amber" style="--p:'+Math.round(v/250*100)+'%"><i></i></div></div>'},
    function(s){var p=Math.round(s*90);return '<div class="w violet" style="--p:'+p+'"><div class="row"><span class="k">Export · 9:16 and 16:9</span><span class="k">2 files</span></div>'+
      '<div class="row"><span style="display:flex;align-items:center;gap:10px;color:#fff"><span class="ring violet"></span><span><span class="mid" style="display:block">Rendering</span><span class="sub">launch-cut.mp4</span></span></span>'+
      '<b class="big" style="color:#fff"><span data-pct="'+p+'">'+p+'</span>%</b></div></div>'},
    function(s){var on=Math.round(s*4);var h='<div class="steps blue" data-steps="5" data-on="'+on+'">';
      for(var i=0;i<5;i++)h+=(i?'<u'+(i<=on?' class="on"':'')+'></u>':'')+'<i'+(i<=on?' class="on"':'')+'></i>';
      return '<div class="w"><div class="row"><span class="k">Publishing · 5 platforms</span><span class="k"><span data-stepn>'+(on+1)+'</span> of 5</span></div><div class="mid" data-steplabel>'+['TikTok','Reels','Shorts','Threads','X'][on]+'</div>'+h+'</div></div>'},
    function(s){var on=Math.round(s*2);var L=['Uploaded','Processing','Ready for review'];var h='<div class="steps mint" data-steps="3" data-on="'+on+'" data-labels="app">';
      for(var i=0;i<3;i++)h+=(i?'<u'+(i<=on?' class="on"':'')+'></u>':'')+'<i'+(i<=on?' class="on"':'')+'></i>';
      return '<div class="w"><div class="row"><span class="k">App Store · Build 1.4</span><span class="k">iOS</span></div><div class="mid" data-steplabel>'+L[on]+'</div>'+h+'</div></div>'},
    function(s){var t=Math.round(300+s*1200);return '<div class="w amber" style="--p:'+Math.round(100-t/1500*100)+'"><div class="row"><span style="display:flex;align-items:center;gap:9px;color:#fff"><span class="ring amber"></span><span class="mid">Deep work</span></span>'+
      '<b class="big amber" data-down="'+t+'" data-reset="1500" data-ring="1500">'+mmss(t)+'</b></div><div class="row" style="justify-content:flex-start"><span class="chip amber">Pause</span><span class="chip">+5 min</span></div></div>'},
    function(s){var v=Math.round(60+s*140);return '<div class="w"><div class="row"><span class="k"><i class="live" style="background:var(--blue)"></i>On the site right now</span><b class="mid blue" data-flux="'+v+'">'+v+'</b></div>'+eq(38,'','blue')+
      '<div class="row"><span class="sub">Now</span><span class="sub">15 min</span><span class="sub">30 min</span></div></div>'},
    function(s){var n=Math.round(2+s*7);return '<div class="w"><div class="row"><span class="k">Clips · Queue</span><span class="k">by 2 PM</span></div><div class="mid"><span data-countdown="'+n+'" data-reset="9">'+n+'</span> clips left</div>'+
      '<div class="bar violet" style="--p:'+Math.round(100-n/9*100)+'%" data-bar="queue"><i></i></div></div>'},
    function(s){var t=Math.round(20+s*150);return '<div class="w"><div class="row"><span style="display:flex;align-items:center;gap:11px"><span class="blob"></span><span><span class="sub" style="display:block">Motion · Preview</span><span class="mid violet">Icon Morph</span></span></span>'+
      '<span class="k" data-down="'+t+'" data-reset="180">'+mmss(t)+'</span></div></div>'},
    function(s){return '<div class="w"><div class="row"><span class="k">Caption · Two languages</span><span class="chip">EN ⇄ 中文</span></div>'+
      '<div class="swap'+(s>.5?' flip':'')+'" data-swap><b>Launch day is Friday.</b><b>周五正式上线。</b></div><div class="sub">Written once, posted in both.</div></div>'}
  ];
  var PILLS=[
    function(s){var v=Math.round(90+s*80);return ['red','heart','<span data-count="'+v+'" data-step=".5" data-max="999">'+v+'</span>']},
    function(s){var v=Math.round(40+s*55);return ['mint','bolt','<span data-count="'+v+'" data-step=".08" data-max="100">'+v+'</span>%']},
    function(s){var t=Math.round(60+s*400);return ['amber','clock','<span data-down="'+t+'" data-reset="600">'+mmss(t)+'</span>']},
    function(s){var v=(4.6+s*.3).toFixed(1);return ['amber','star',v]},
    function(s){var v=Math.round(20+s*70);return ['blue','up','<span data-pct="'+v+'">'+v+'</span>%']},
    function(s){var v=Math.round(300+s*900);return ['violet','eye','<span data-count="'+v+'" data-step="2.5" data-max="9999">'+v+'</span>']},
    function(s){var v=Math.round(3+s*30);return ['pink','chat','<span data-count="'+v+'" data-step=".15" data-max="99">'+v+'</span>']},
    function(s){var t=Math.round(5+s*50);return ['red','dot','<span data-up="'+t+'">'+mmss(t)+'</span>']},
    function(s){var v=(1.8+s*2.4).toFixed(1);return ['mint','arrow',v+'x']}
  ];
  function pill(k,s){var a=PILLS[k%PILLS.length](s);return '<div class="p"><span class="'+a[0]+'" style="display:flex">'+ICON[a[1]]+'</span><span>'+a[2]+'</span></div>'}

  /* The same card comes back in a different colour each time: every instance gets the six accents in a rotated order. */
  var PAL=['#FBBF24','#FF453A','#3DDC97','#5B8CFF','#A7A1FF','#FF6FA5'],NAMES=['--amber','--red','--mint','--blue','--violet','--pink'];
  function tint(html,k){
    if(!k)return html;
    var vars=NAMES.map(function(n,i){return n+':'+PAL[(i+k)%6]}).join(';')+';';
    var end=html.indexOf('>'),tag=html.slice(0,end);
    tag=tag.indexOf('style="')>=0?tag.replace('style="','style="'+vars):tag+' style="'+vars+'"';
    return tag+html.slice(end);
  }
  function shuffled(n){var a=[],i,j,t;for(i=0;i<n;i++)a.push(i);for(i=n-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t}return a}
  function deal(deck,n,avoid){
    if(!deck.length)Array.prototype.push.apply(deck,shuffled(n));          // every kind is used once before any comes back
    for(var i=0;i<deck.length;i++)if(avoid.indexOf(deck[i])<0)return deck.splice(i,1)[0];
    return deck.shift();
  }

  function build(){
    var bw=host.clientWidth,bh=host.clientHeight,sc=bw<640?.62:bw<1000?.8:1;wall.style.setProperty('--s',sc);   // smaller cards on phones so several columns fit
    var W=(bw+260)/sc,H=(bh+140)/sc;
    var nWide=Math.ceil(H/108)+1,nPill=Math.ceil(H/54)+1,html='',x=0,i=0,cols=[];
    var pattern=['s','w','w','w'];
    while(x<W){cols.push(pattern[i%pattern.length]);x+=(cols[cols.length-1]==='s'?96:212)+14;i++}
    var mid=(cols.length-1)/2,cardDeck=[],pillDeck=[],prevWide=null,prevPill=null,seenC={},seenP={};
    cols.forEach(function(kind,c){
      var wide=kind==='w',n=wide?nWide:nPill,deck=wide?cardDeck:pillDeck,total=wide?CARDS.length:PILLS.length,near=wide?prevWide:prevPill,seen=wide?seenC:seenP,mine=[],items='';
      for(var k=0;k<n;k++){
        var avoid=mine.slice(-3);                                       // not the same as the three above it
        if(near)avoid=avoid.concat(near.slice(Math.max(0,k-1),k+2));     // nor the ones beside it
        if(k>=n-2)avoid=avoid.concat(mine.slice(0,2));                   // nor the top of this column, where the loop joins
        var id=deal(deck,total,avoid);mine.push(id);
        if(seen[id]===undefined)seen[id]=Math.floor(Math.random()*6);else seen[id]++;      // next colour set for this kind
        var one=wide?CARDS[id](Math.random()):pill(id,Math.random());
        items+=tint(one,seen[id]%6).replace('<div ','<div data-kind="'+id+'" data-tint="'+seen[id]%6+'" ');
      }
      if(wide)prevWide=mine;else prevPill=mine;
      var d=Math.min(Math.abs(c-mid)/1.5,3).toFixed(2);
      html+='<div class="col '+(wide?'':'s')+'" style="--d:'+d+'"><div class="track" style="--t:'+Math.round(wide?R(85,140):R(70,110))+'s;animation-delay:-'+Math.round(R(0,60))+'s">'+items+items+'</div></div>';
    });
    wall.innerHTML=html;
    collect();
  }


  /* one clock for the whole wall */
  var live={};
  function collect(){
    ['up','down','count','pct','flux','countdown'].forEach(function(k){live[k]=Array.prototype.slice.call(wall.querySelectorAll('[data-'+k+']'))});
    live.steps=Array.prototype.slice.call(wall.querySelectorAll('[data-steps]'));
    live.swap=Array.prototype.slice.call(wall.querySelectorAll('[data-swap]'));
  }
  var APP=['Uploaded','Processing','Ready for review'],SOC=['TikTok','Reels','Shorts','Threads','X'],tick=0;
  function card(el){return el.closest('.w')}
  timer=setInterval(function(){
    if(!host.isConnected){clearInterval(timer);io.disconnect();ro.disconnect();return}
    if(!visible)return;
    tick++;
    live.up.forEach(function(el){var v=+el.dataset.up+1;el.dataset.up=v;el.textContent=mmss(v)});
    live.down.forEach(function(el){
      var v=+el.dataset.down-1;if(v<0)v=+el.dataset.reset;el.dataset.down=v;el.textContent=mmss(v);
      var c=card(el);if(!c)return;
      if(el.dataset.ring)c.style.setProperty('--p',100-v/+el.dataset.ring*100);
      var b=c.querySelector('[data-bar="down"]');if(b)b.style.setProperty('--p',v/+el.dataset.reset*100+'%');
    });
    live.count.forEach(function(el){
      var step=+el.dataset.step;if(step<1&&Math.random()>step)return;
      var v=+el.dataset.count+(step<1?1:Math.round(R(0,step*2)));if(v>+el.dataset.max)v=Math.round(+el.dataset.max*.3);
      el.dataset.count=v;el.textContent=v;
      if(el.dataset.bar){var c=card(el),b=c&&c.querySelector('.bar');if(b)b.style.setProperty('--p',v/+el.dataset.max*100+'%')}
    });
    live.pct.forEach(function(el){
      var v=+el.dataset.pct+Math.round(R(0,3));if(v>100)v=0;el.dataset.pct=v;el.textContent=v;
      var c=card(el);if(c)c.style.setProperty('--p',v);
    });
    live.flux.forEach(function(el){var v=Math.max(12,+el.dataset.flux+Math.round(R(-4,4.6)));el.dataset.flux=v;el.textContent=v});
    if(tick%4===0)live.countdown.forEach(function(el){
      var v=+el.dataset.countdown-1;if(v<0)v=+el.dataset.reset;el.dataset.countdown=v;el.textContent=v;
      var c=card(el),b=c&&c.querySelector('[data-bar="queue"]');if(b)b.style.setProperty('--p',100-v/+el.dataset.reset*100+'%');
    });
    if(tick%3===0)live.steps.forEach(function(el){
      var n=+el.dataset.steps,on=(+el.dataset.on+1)%n;el.dataset.on=on;
      Array.prototype.forEach.call(el.children,function(ch,idx){var stepIdx=Math.ceil(idx/2);ch.classList.toggle('on',stepIdx<=on)});
      var c=card(el),lab=c.querySelector('[data-steplabel]'),num=c.querySelector('[data-stepn]');
      if(lab)lab.textContent=(el.dataset.labels==='app'?APP:SOC)[on];
      if(num)num.textContent=on+1;
    });
    if(tick%3===0)live.swap.forEach(function(el){el.classList.toggle('flip')});
  },1000);


  var io=new IntersectionObserver(function(es){
    visible=es[0].isIntersecting;zoom.classList.toggle('paused',!visible);
    if(visible&&!played&&es[0].intersectionRatio>=.3){played=true;zoom.classList.add('go')}
  },{threshold:[0,.3]});
  io.observe(host);
  var lastW=0,rT,ro=new ResizeObserver(function(){
    var w=host.clientWidth;if(Math.abs(w-lastW)<24)return;lastW=w;clearTimeout(rT);rT=setTimeout(build,200);
  });
  lastW=host.clientWidth;build();ro.observe(host);
}

function scan(){Array.prototype.forEach.call(document.querySelectorAll('.ios-wall-band:not([data-on])'),mount)}
var page=document.getElementById('page');
if(page&&window.IntersectionObserver&&window.ResizeObserver&&page.attachShadow){
  new MutationObserver(scan).observe(page,{childList:true,subtree:true});
  scan();
}
})();
