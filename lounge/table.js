'use strict';

function poolTable(canvas) {
  const ctx=canvas.getContext('2d');
  const felt=document.createElement('canvas');
  const drawBall=poolBalls();
  const radius=Pool.radius;
  const border=72;
  const width=Pool.width+2*border, height=Pool.height+2*border;
  const portrait=matchMedia('(max-width:600px) and (orientation:portrait)');
  const brass=['#623818','#e3ae58','#ffedb1','#c49550','#603816'];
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

  function stroke(c,path,colour,size=1) {
    c.strokeStyle=colour;c.lineWidth=size;c.stroke(path);
  }
  function fill(c,path,colour) {
    c.fillStyle=colour;c.fill(path);
  }
  function layout(c,vertical) {
    c.scale(2,2);
    if(vertical){c.translate(0,width);c.rotate(-Math.PI/2)}
    c.translate(border,border);
  }

  // A single figured walnut plank, shaded across its bullnose and moulding.
  // Reuse the grain along the length of each rail rather than across the table.
  function walnut() {
    const plank=document.createElement('canvas');
    plank.width=width*2;plank.height=border*2;
    const c=plank.getContext('2d');
    const map=c.createImageData(plank.width,plank.height);
    for(let x=0;x<plank.width;x++) {
      const curl=2*Math.sin(x*.007)+.45*Math.sin(x*.033);
      for(let y=0;y<plank.height;y++) {
        const i=(x+y*plank.width)*4;
        const z=y+curl+4*Math.sin(.062*y+.012*x)+3*Math.sin(.02*y-.019*x);
        const rings=Math.sin(z*.68+Math.sin(z*1.2))+.45*Math.sin(z*2.7+x*.015);
        const figure=10*Math.sin(z*.23)+8*Math.sin(x*.038+z*.03)+6*Math.sin(z*.046+x*.012);
        const grain=figure+8*rings+Math.random()*9;
        map.data[i]=117+grain;map.data[i+1]=55+.65*grain;map.data[i+2]=27+.36*grain;map.data[i+3]=255;
      }
    }
    c.putImageData(map,0,0);
    c.scale(2,2);
    const finish=c.createLinearGradient(0,0,0,72);
    for(const [stop,colour] of [[0,'#160b09'],[.04,'#2b110a99'],[.075,'#ffcb7d6b'],[.12,'#41180c73'],[.18,'#1e0b06bb'],[.21,'#502008'],[.26,'#ffcb8a85'],[.31,'#e79e5245'],[.54,'#48210e00'],[.645,'#260d05a3'],[.71,'#1c0e0b'],[1,'#130c08']]) {
      finish.addColorStop(stop,colour);
    }
    c.fillStyle=finish;c.fillRect(0,0,width,72);
    return plank;
  }
  function rail(c,plank,length) {
    c.save();
    c.drawImage(plank,-border,-border,length+border*2,border);
    const gilding=gradient(c,0,0,length,0,brass);
    for(const y of [-65,-57,-27]){
      c.fillStyle='#2d150a';c.fillRect(-border,y-1,length+border*2,3);
      c.fillStyle=gilding;c.fillRect(-border,y,length+border*2,y===-57?1.7:.8);
    }
    const diamond=new Path2D('M-6 0 L0 -4.7 L6 0 L0 4.7 Z');
    for(let x=125;x<length;x+=125) {
      if(x===500) continue;
      c.save();c.translate(x,-42);
      stroke(c,diamond,'#311207',3);
      stroke(c,diamond,'#d0a662',1);
      fill(c,diamond,gradient(c,-2,-5,2,5,['#eee0b0','#fffce0','#b79967']));
      c.restore();
    }
    c.restore();
  }
  function cloth(c) {
    const light=c.createRadialGradient(430,170,30,500,235,610);
    light.addColorStop(0,'#278267');light.addColorStop(.6,'#13674c');light.addColorStop(1,'#043d31');
    c.fillStyle=light;c.fillRect(-21,-21,1042,542);
    for(const x of [250,750]){
      circle(c,x,250,4,'#072c2680');circle(c,x,250,2.7,'#eedfa792');
    }
    c.save();c.translate(500,250);
    if(portrait.matches)c.rotate(Math.PI/2);
    c.globalAlpha=.25;
    c.fillStyle='#f2d49a';c.textAlign='center';
    c.font='italic 29px Georgia';c.fillText('Midnight',0,-2);
    c.font='bold 10px Georgia';c.fillText('L O U N G E',0,16);
    for(const sign of [-1,1]) {
      c.save();c.scale(sign,1);
      c.fillRect(39,12,18,.9);
      fill(c,new Path2D('M60 12 L63 9 L66 12 L63 15Z'),'#f2d49a');
      c.restore();
    }
    c.restore();
  }
  // Recess the mouth under stitched leather. The open side meets the
  // cushion jaws, with no metal plate protruding onto the playing bed.
  function pocket(c,side) {
    const cap=new Path2D(side
      ? 'M-56 -71 H56 L47 -20 Q41 -12 28 -9 A30 30 0 0 1 -28 -9 Q-41 -12 -47 -20Z'
      : 'M50 -71 L34 -20 L-20 34 L-71 50 V-21 A50 50 0 0 1 -21 -71Z');
    const seam=new Path2D(side
      ? 'M-46 -62 H46 L40 -29 M-46 -62 L-40 -29'
      : 'M23 -25 L36 -62 H-18 A44 44 0 0 0 -62 -18 V36 L-25 23');
    const edge=new Path2D(side
      ? 'M-56 -71 L-47 -20 M56 -71 L47 -20'
      : 'M50 -71 L34 -20 M-71 50 L-20 34');
    const leather=gradient(c,-48,-69,4,-8,['#24120f','#754334','#41231a','#261411','#452619']);
    stroke(c,cap,'#190d08',3);
    fill(c,cap,leather);
    stroke(c,edge,'#221008',6);
    stroke(c,edge,gradient(c,0,-68,0,-16,brass),3.4);
    c.setLineDash([2.5,2]);stroke(c,seam,'#c1905b',1);c.setLineDash([]);
    c.save();
    c.translate(side?0:-4,side?-10:-4);
    const mouth=new Path2D();
    mouth.arc(0,0,side?32:33,0,Math.PI*2);
    const rim=c.createLinearGradient(0,-34,0,27);
    rim.addColorStop(0,'#bd8654');rim.addColorStop(.32,'#392015');rim.addColorStop(.8,'#18130e');rim.addColorStop(1,'#0c3528');
    fill(c,mouth,rim);
    const hole=c.createRadialGradient(0,-6,9,0,0,31);
    hole.addColorStop(0,'#040304');hole.addColorStop(.67,'#0d0909');hole.addColorStop(.88,'#231613');hole.addColorStop(1,'#070605');
    circle(c,0,0,side?29.5:30,hole);
    c.restore();
  }
  function cushion(c,length) {
    const start=39,end=length===500 ? 461 : 464;
    const path=new Path2D();
    path.moveTo(start-12,-22);path.lineTo(end+10,-22);
    path.lineTo(end+2,-3);path.quadraticCurveTo(end+1,0,end-2,0);
    path.lineTo(start+3,0);path.quadraticCurveTo(start,0,start-2,-3);path.closePath();
    c.save();
    c.shadowBlur=15;c.shadowOffsetY=5;c.shadowColor='#021914ba';
    fill(c,path,'#062e23');c.restore();
    stroke(c,path,'#0a291e',1.8);
    fill(c,path,gradient(c,0,-22,0,0,['#123a2c','#287859','#318163','#287253','#184e3d','#0b3c2e']));
    c.save();c.clip(path);
    c.fillStyle='#86c99d88';c.fillRect(0,-19,length,1.2);
    c.fillStyle='#92c79a69';c.fillRect(0,-6,length,1);
    for(const [x,dir] of [[start,1],[end,-1]]) {
      c.save();c.translate(x,0);c.scale(dir,1);
      fill(c,new Path2D('M-15 -22 L-6 -22 L5 1 H-4Z'),'#081e197a');
      c.restore();
    }
    c.restore();
  }
  function surface() {
    const vertical=portrait.matches;
    canvas.width=felt.width=2*(vertical?height:width);
    canvas.height=felt.height=2*(vertical?width:height);
    const c=felt.getContext('2d',{willReadFrequently:true});
    layout(c,vertical);
    const plank=walnut();
    c.save();
    const outline=new Path2D();
    outline.roundRect(-71,-71,width-2,height-2,50);
    c.clip(outline);
    c.fillStyle='#24110b';c.fillRect(-72,-72,width,height);
    // Keep the grain, pearl sights and cushion bevels parallel to each rail.
    function sides(paint) {
      for(const [x,y,a,len] of [[0,0,0,1000],[1000,0,1,500],[1000,500,2,1000],[0,500,3,500]]){
        c.save();c.translate(x,y);c.rotate(a*Math.PI/2);paint(len);c.restore();
      }
    }
    sides(len=>rail(c,plank,len));
    cloth(c);
    for(const y of [0,500])for(const x of [0,500,1000]){
      c.save();c.translate(x,y);c.scale(x===1000?-1:1,y?-1:1);
      pocket(c,x===500);c.restore();
    }
    sides(len=>{
      cushion(c,len);
      if(len===1000){c.translate(1000,0);c.scale(-1,1);cushion(c,len)}
    });
    stroke(c,outline,gradient(c,0,-71,0,571,['#eac486','#512f1d','#160c08']),3);
    c.restore();
    const grain=c.getImageData(0,0,felt.width,felt.height);
    for(let i=0;i<grain.data.length;i+=4){
      const delta=(Math.random()-.5)*13;
      for(let j=0;j<3;j++)grain.data[i+j]+=delta;
    }
    c.putImageData(grain,0,0);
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
    ctx.fillStyle=gradient(ctx,0,-8,0,8,['#120905','#72321d','#32130d','#100806']);
    ctx.beginPath();ctx.moveTo(-469,-8);ctx.lineTo(-184,-5);ctx.lineTo(-184,5);ctx.lineTo(-469,8);ctx.fill();
    ctx.fillStyle=gradient(ctx,0,-6,0,6,brass);
    for(const x of [-186,-192,-223,-229,-415])ctx.fillRect(x,-5,2.5,10);
    fill(ctx,new Path2D('M-185 -5 L-131 0 L-185 5 L-153 0Z'),'#4b200e');
    ctx.restore();
  }
  function draw(balls,angle,guide,pull,placing,target,follow) {
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(felt,0,0);
    ctx.save();layout(ctx,portrait.matches);
    if(pull!==null || follow){
      ctx.save();ctx.beginPath();ctx.roundRect(-68,-68,width-8,height-8,47);ctx.clip();
      if(follow) {
        ctx.globalAlpha=1-follow.t*follow.t;
        drawCue([follow],angle,false,36*follow.t**2-14*Math.sin(Math.PI*follow.t));
      } else drawCue(balls,angle,guide,pull);
      ctx.restore();
    }
    if(placing)circle(ctx,balls[0].x,balls[0].y,22,'#fff8a299');
    if(target) {
      const b=balls.find(ball=>ball.n===target);
      if(b && !b.down){
        const ring=new Path2D();
        ring.arc(b.x,b.y,radius+6,0,Math.PI*2);
        stroke(ctx,ring,'#31210773',4);
        stroke(ctx,ring,'#ffe49e',2);
      }
    }
    for(const b of balls)if(!b.down || b.sink<1)drawBall(ctx,b,portrait.matches);
    ctx.restore();
  }
  function position(event){
    const rect=canvas.getBoundingClientRect();
    const u=(event.clientX-rect.left)/rect.width,v=(event.clientY-rect.top)/rect.height;
    return portrait.matches ? [(1-v)*width-border,u*height-border] : [u*width-border,v*height-border];
  }
  surface();
  return {draw,position,portrait,surface};
}
