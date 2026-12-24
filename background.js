(function(){
  const c=document.getElementById('bg'),x=c.getContext('2d');
  let w,h,stars=[],confetti=[];
  const R=Math.random;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hues=[42,190,285,330,12];
  function size(){
    const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);
    stars=Array.from({length:Math.floor(w*h/5500)},()=>({x:R()*w,y:R()*h*.75,r:.4+R()*1.5,s:R()*6,f:.5+R()*2}));
    confetti=Array.from({length:Math.min(42,Math.max(20,Math.floor(w/28)))},()=>newPiece(true));
  }
  function newPiece(initial){return{x:R()*w,y:initial?R()*h:-20,s:3+R()*6,vy:.7+R()*1.4,vx:(R()-.5)*.8,a:R()*6,va:(R()-.5)*.12,f:R()*6,ff:.04+R()*.06,h:hues[Math.floor(R()*hues.length)]};}
  function drawPiece(p){
    x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(.3+Math.abs(Math.sin(p.f)),1);
    x.fillStyle=`hsl(${p.h},100%,${p.h===42?'72%':'70%'})`;x.fillRect(-p.s/2,-p.s*.32,p.s,p.s*.64);x.restore();
  }
  function draw(t){
    x.clearRect(0,0,w,h);
    for(const s of stars){
      const a=reduced ? 0.6 : 0.25+0.65*Math.abs(Math.sin(t/1000*s.f+s.s));
      x.fillStyle=`rgba(255,250,235,${a})`;x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill();
    }
    for(const p of confetti){
      if(!reduced){p.y+=p.vy;p.x+=p.vx+Math.sin(t/900+p.f)*.6;p.a+=p.va;p.f+=p.ff;}
      if(p.y>h+20)Object.assign(p,newPiece(false));
      drawPiece(p);
    }
    if(!reduced)requestAnimationFrame(draw);
  }
  addEventListener('resize',()=>{size();if(reduced)draw(0);});size();requestAnimationFrame(draw);
})();
