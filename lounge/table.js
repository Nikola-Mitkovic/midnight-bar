'use strict';
const ballColours=['#fff4d6','#ecae22','#184d99','#bb3124','#633a84','#e57820','#177351','#762537','#19191a'];
const ballColour = n => ballColours[n>8?n-8:n];

function poolTable(canvas) {
  const ctx=canvas.getContext('2d');
  const felt=document.createElement('canvas');
  const radius=Pool.radius;
  const border=56;
  const portrait=matchMedia('(max-width:600px) and (orientation:portrait)');
  function gradient(c,x,y,x2,y2,colours) {
    const g=c.createLinearGradient(x,y,x2,y2);
    colours.forEach((colour,i)=>g.addColorStop(i/(colours.length-1),colour));
    return g;
  }
  function circle(c,x,y,r,colour) {
    c.beginPath();
    c.arc(x,y,r,0,Math.PI*2);
    c.fillStyle=colour;
    c.fill();
  }
  function surface() {
    const vertical=portrait.matches;
    canvas.width=felt.width=vertical?1224:2224;
    canvas.height=felt.height=vertical?2224:1224;
    const c=felt.getContext('2d');
    c.scale(2,2);
    if(vertical){c.translate(0,1112);c.rotate(-Math.PI/2)}
    c.translate(border,border);
    const brass=['#70431e','#c79652','#ffe1a2','#ac7639','#593217'];
    c.save();
    c.beginPath(); c.roundRect(-55,-55,1110,610,39); c.clip();
    c.fillStyle=gradient(c,0,-55,0,555,['#b17144','#552718','#29130f','#70321c','#371813']);
    c.fillRect(-56,-56,1112,612);
    for(let i=0;i<1600;i++){
      const y=Math.random()*612-56;
      c.strokeStyle=i%2?'#f6ac640e':'#18090022';
      c.lineWidth=Math.random()*2;
      c.beginPath(); c.moveTo(-56,y);
      c.bezierCurveTo(150,y+Math.sin(i)*12,820,y-8,1056,y+6);c.stroke();
    }
    for(const inset of [50,46,23]){
      c.strokeStyle=gradient(c,0,0,1000,500,brass);
      c.lineWidth=inset===50?3:1;
      c.beginPath();c.roundRect(-inset,-inset,1000+2*inset,500+2*inset,27);c.stroke();
    }
    for(let i=1;i<8;i++){
      if(i===4)continue;
      for(const y of [-35,535]){
        c.save();c.translate(125*i,y);c.rotate(Math.PI/4);
        c.fillStyle='#efdab0';c.fillRect(-3,-3,6,6);c.restore();
      }
    }
    for(const x of [-35,1035])for(const y of [125,250,375])circle(c,x,y,3.5,'#efdab0');
    c.fillStyle=gradient(c,0,-17,0,517,['#0c3628','#508566','#123b29','#376647']);
    c.fillRect(-18,-18,1036,536);
    const light=c.createRadialGradient(480,175,20,500,245,595);
    light.addColorStop(0,'#287c59');light.addColorStop(.65,'#176245');light.addColorStop(1,'#0b412f');
    c.fillStyle=light;c.fillRect(0,0,1000,500);
    const grain=c.getImageData(0,0,felt.width,felt.height);
    for(let i=0;i<grain.data.length;i+=4){
      const delta=(Math.random()-.5)*15;
      for(let j=0;j<3;j++)grain.data[i+j]+=delta;
    }
    c.putImageData(grain,0,0);
    c.strokeStyle='#ccedbd59';c.lineWidth=1.4;
    c.strokeRect(0,0,1000,500);
    for(const x of [250,750])circle(c,x,250,3,'#eedfa77a');
    c.save();c.translate(500,250);
    if(vertical)c.rotate(Math.PI/2);
    c.fillStyle='#efd9a246';c.textAlign='center';c.font='italic 28px Georgia';
    c.fillText('Midnight',0,-4);c.font='12px Georgia';c.fillText('◆   L O U N G E   ◆',0,19);
    c.restore();
    for(const [x,y] of Pool.pockets){
      c.save();c.translate(x,y);
      c.fillStyle=gradient(c,-40,-38,40,35,brass);
      c.beginPath();c.roundRect(x===0?-56:x===1000?-36:-44,y<=0?-52:-34,x===500?88:92,86,19);c.fill();
      circle(c,0,0,35,'#39191a');circle(c,0,0,31,'#885443');
      const hole=c.createRadialGradient(0,-6,9,0,0,30);
      hole.addColorStop(0,'#070605');hole.addColorStop(.84,'#160f0c');hole.addColorStop(1,'#503027');
      circle(c,0,0,29,hole);
      for(const side of [-1,1])circle(c,side*34,y<=0?-32:32,2.4,'#54331d');
      c.restore();
    }
    c.restore();
  }
  function drawBall(b) {
    ctx.save();ctx.translate(b.x,b.y);
    if(portrait.matches)ctx.rotate(Math.PI/2);
    ctx.shadowColor='#05130ee6';ctx.shadowBlur=9;ctx.shadowOffsetY=6;
    circle(ctx,0,0,radius,b.n>8?'#fff0ca':ballColour(b.n));
    ctx.shadowColor='transparent';
    ctx.clip();
    if(b.n>8){
      ctx.fillStyle=ballColour(b.n);ctx.fillRect(-15,-8,30,16);
    }
    if(b.n){
      circle(ctx,0,0,7.7,'#fff5d9');
      ctx.fillStyle='#171310';ctx.font='bold 12px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(b.n,0,.8);
    }
    const shade=ctx.createRadialGradient(-4,-6,1,0,0,15);
    shade.addColorStop(0,'#ffffff35');shade.addColorStop(.53,'#ffffff00');shade.addColorStop(1,'#0903029e');
    circle(ctx,0,0,radius,shade);circle(ctx,-6,-8,2.4,'#ffffffbd');
    ctx.restore();
  }
  function drawCue(balls,angle,guide,pull) {
    const cue=balls[0],dx=Math.cos(angle),dy=Math.sin(angle);
    ctx.save();ctx.translate(cue.x,cue.y);ctx.rotate(angle);
    if(guide){
      const edge=(x,v,max)=>v===0?Infinity:((v>0?max-radius:radius)-x)/v;
      let length=Math.min(edge(cue.x,dx,1000),edge(cue.y,dy,500));
      let hit=null;
      for(const b of balls){
        if(!b.n||b.down)continue;
        const x=b.x-cue.x,y=b.y-cue.y;
        const along=x*dx+y*dy,side=y*dx-x*dy;
        if(along<=0||Math.abs(side)>=radius*2)continue;
        const dist=along-Math.sqrt(4*radius*radius-side*side);
        if(dist<length){length=dist;hit={along,side}}
      }
      ctx.strokeStyle='#fff7d8be';ctx.lineWidth=2;ctx.setLineDash([7,7]);
      ctx.beginPath();ctx.moveTo(radius,0);ctx.lineTo(length,0);ctx.stroke();ctx.setLineDash([]);
      if(hit){
        ctx.beginPath();ctx.arc(length,0,radius,0,Math.PI*2);ctx.stroke();
        ctx.beginPath();ctx.moveTo(hit.along,hit.side);
        ctx.lineTo(hit.along+2*(hit.along-length),hit.side*3);ctx.stroke();
      }
    }
    ctx.translate(-radius-pull,0);
    ctx.shadowColor='#09130caa';ctx.shadowOffsetY=6;ctx.shadowBlur=6;
    ctx.fillStyle=gradient(ctx,0,-6,0,6,['#794725','#ffe4a0','#c98a4a','#734321']);
    ctx.beginPath();ctx.moveTo(0,-3);ctx.lineTo(-470,-8);ctx.lineTo(-470,8);ctx.lineTo(0,3);ctx.fill();
    ctx.shadowColor='transparent';ctx.fillStyle='#faf0cb';ctx.fillRect(-14,-3,11,6);
    ctx.fillStyle='#55859a';ctx.fillRect(-3,-3,3,6);
    ctx.fillStyle='#481d18';ctx.fillRect(-469,-7,248,14);
    ctx.fillStyle='#d6a75d';for(const x of [-225,-232,-415])ctx.fillRect(x,-7,3,14);
    ctx.restore();
  }
  function draw(balls,angle,guide,pull,placing) {
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(felt,0,0);
    ctx.save();ctx.scale(2,2);
    if(portrait.matches){ctx.translate(0,1112);ctx.rotate(-Math.PI/2)}
    ctx.translate(border,border);
    if(pull!==null){
      ctx.save();ctx.beginPath();ctx.rect(-48,-48,1096,596);ctx.clip();
      drawCue(balls,angle,guide,pull);ctx.restore();
    }
    if(placing)circle(ctx,balls[0].x,balls[0].y,22,'#fff8a299');
    for(const b of balls)if(!b.down)drawBall(b);
    ctx.restore();
  }
  function position(event){
    const rect=canvas.getBoundingClientRect();
    const u=(event.clientX-rect.left)/rect.width,v=(event.clientY-rect.top)/rect.height;
    return portrait.matches ? [(1-v)*1112-border,u*612-border] : [u*1112-border,v*612-border];
  }
  surface();
  return {draw,position,portrait,surface};
}
