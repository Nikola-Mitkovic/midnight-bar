'use strict';
const ballColours=['#fff1cc','#eeb127','#184992','#ba2a1e','#663588','#e4721c','#097453','#852033','#17161a'];
const ballColour = n => ballColours[n>8?n-8:n];

// Orthographic miniatures. The printed surface turns with the ball, but
// the light from the billiard lamp and the contact shadow stay on the table.
function poolBalls() {
  const size=72, r=size/2, radius=Pool.radius;
  const states=new WeakMap();
  const normals=[];
  const materials=ballColours.map(hex=>{
    const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16));
    return {rgb,paint:new Uint32Array(size*size)};
  });
  const texel=new Uint8ClampedArray(4);
  const packed=new Uint32Array(texel.buffer);
  const square=x=>x*x;
  const glow=(x,y,w,h)=>Math.exp(-square(x/w)-square(y/h));
  for(let i=0;i<size*size;i++){
    const x=(i%size+.5-r)/r,y=(Math.floor(i/size)+.5-r)/r;
    const d=x*x+y*y;
    if(d>=1)continue;
    const z=Math.sqrt(1-d);
    const light=.48*z-.32*x-.6*y;
    const shade=.48+.29*z+.43*light+.14*glow(x-.44,y-.65,.65,.19);
    const rim=.24*Math.exp(-square((z-.23)/.15));
    const glint=glow(x+.38,y+.60,.24,.115)*.88 + glow(x+.62,y+.37,.058,.099)*.86;
    const shine=glint+.2*glow(x+.28,y+.63,.6,.36)+.12*glow(x-.62,y-.51,.27,.08);
    const grain=Math.sin(56*y+13*x+5*z)*2 + Math.sin(20*x-17*z)*2;
    for(const {rgb,paint} of materials) {
      for(let j=0;j<3;j++) {
        const reflected=[238,193,126][j]*rim;
        const diffuse=paint===materials[0].paint ? Math.min(.98,shade) : shade;
        texel[j]=(rgb[j]+grain)*diffuse+reflected+shine*245;
      }
      texel[3]=255*Math.min(1,(1-d)*r/2);
      paint[i]=packed[0];
    }
    normals.push({i,x,y,z});
  }

  function tile() {
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=size;
    return canvas.getContext('2d');
  }
  // Printed numbers are sampled on the two opposite caps of a sphere.
  const labels=Array.from({length:16},(_,n)=>{
    const c=tile();
    c.fillStyle='#17110c';
    c.font='bold '+(n<10?52:44)+'px Arial';
    c.textAlign='center';
    c.fillText(n,r, n<10?54:51);
    if(n===6||n===9)c.fillRect(26,57,20,2.5);
    return c.getImageData(0,0,size,size).data;
  });
  const ink=materials[8].paint,ivory=materials[0].paint;
  const shadow=tile();
  const contact=shadow.createRadialGradient(r,r,0,r,r,r);
  contact.addColorStop(0,'#031109e6');
  contact.addColorStop(.53,'#010703b0');
  contact.addColorStop(.75,'#050a0640');
  contact.addColorStop(1,'#01100400');
  shadow.fillStyle=contact;
  shadow.fillRect(0,0,size,size);

  // All sprites share a staging buffer. putImageData copies it into each tile.
  const image=shadow.createImageData(size,size);
  const pixels=new Uint32Array(image.data.buffer);
  function paint(c,n,[w,x,y,z]) {
    const base=materials[n>8?n-8:n].paint;
    // Inverse rotation takes each visible normal into the ball's own frame.
    const a=1-2*(y*y+z*z), b=2*(x*y+w*z), f=2*(x*z-w*y);
    const g=2*(x*y-w*z), h=1-2*(x*x+z*z), k=2*(y*z+w*x);
    for (const p of normals) {
      const i=p.i;
      const u=a*p.x+b*p.y+f*p.z, v=g*p.x+h*p.y+k*p.z;
      const d=u*u+v*v;
      if(!n) {
        // Small red sight dots make the cue ball's rotation legible.
        pixels[i]=d<.009 || Math.abs(u)>.995 || Math.abs(v)>.995 ? materials[3].paint[i] : ivory[i];
      } else if(d<.32){
        const reverse=(b*k-f*h)*p.x+(f*g-a*k)*p.y+(a*h-b*g)*p.z<0;
        const tx=Math.floor(r+(reverse?-u:u)*size*.88),ty=Math.floor(r+v*size*.88);
        const alpha=labels[n][(ty*size+tx)*4+3];
        pixels[i]=alpha>125 ? ink[i] : ivory[i];
      } else pixels[i]=n>8 && Math.abs(v)>.55 ? ivory[i] : base[i];
    }
    c.putImageData(image,0,0);
  }

  const identity=[1,0,0,0];
  const resting=labels.map((_,n)=>{
    const c=tile();paint(c,n,identity);return c.canvas;
  });
  function rolling(b,vertical,speed) {
    const old=states.get(b);
    if(!old || old.vertical!==vertical) {
      states.set(b,{x:b.x,y:b.y,q:identity,vertical,c:tile()});
      return resting[b.n];
    }
    const dx=vertical?b.y-old.y:b.x-old.x, dy=vertical?old.x-b.x:b.y-old.y;
    old.x=b.x;old.y=b.y;
    if(speed<2) {
      old.q=identity;
      return resting[b.n];
    }
    const distance=Math.hypot(dx,dy);
    // Rotate around the axis perpendicular to travel. At break speed the
    // ball skids briefly before gripping the baize and rolling freely.
    const half=distance/(2*radius*Math.max(1,speed/780));
    const sin=Math.sin(half)/(distance||1), cos=Math.cos(half);
    const i=-dy*sin,j=dx*sin;
    const [qw,qx,qy,qz]=old.q;
    let w=cos*qw-i*qx-j*qy;
    let x=cos*qx+i*qw+j*qz;
    let y=cos*qy+j*qw-i*qz;
    let z=cos*qz+i*qy-j*qx;
    // Ease the numerals back into reading position on the final slow roll.
    if(speed>75 && w<0) {w=-w;x=-x;y=-y;z=-z}
    old.q=[w,x,y,z];
    const t=Math.min(1,speed/75);
    const weight=t*t*(3-2*t);
    w=1+(w-1)*weight;x*=weight;y*=weight;z*=weight;
    const mag=Math.hypot(w,x,y,z)||1;
    paint(old.c,b.n,[w/mag,x/mag,y/mag,z/mag]);
    return old.c.canvas;
  }

  return function drawBall(ctx,b,vertical) {
    const sink=b.down?b.sink:0;
    const pocket=Pool.pockets[b.pocket];
    const speed=Math.hypot(b.vx,b.vy);
    const sprite=sink ? states.get(b)?.last : rolling(b,vertical,speed);
    if(!sink)states.get(b).last=sprite;
    ctx.save();
    const slide=1-(1-sink)**3;
    ctx.translate(b.x+(sink?(pocket[0]-b.x)*slide:0),b.y+(sink?(pocket[1]-b.y)*slide:0));
    if(vertical)ctx.rotate(Math.PI/2);
    if(sink) {
      const scale=1-.7*sink*sink;
      ctx.scale(scale,scale);
      ctx.globalAlpha=1-sink*sink;
    } else {
      ctx.drawImage(shadow.canvas,-radius*1.35,-radius*1.2,radius*3,radius*2.85);
    }
    ctx.drawImage(sprite||resting[b.n],-radius,-radius,radius*2,radius*2);
    ctx.restore();
  };
}
