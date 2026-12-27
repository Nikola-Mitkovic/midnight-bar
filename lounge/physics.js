'use strict';
// In table units the playing surface is 1000 by 500, with a 28.5 diameter ball.
const Pool = (() => {
  const width = 1000, height = 500, radius = 14.25;
  const pockets = [[0,0],[500,-5],[1000,0],[0,500],[500,505],[1000,500]];
  const step = 1/360;
  const diameter = radius*2;
  function pocketAt(x,y) {
    if (y>29 && y<height-29) return -1;
    for (let i=0; i<pockets.length; i++) {
      const [px,py]=pockets[i];
      if ((x-px)**2+(y-py)**2 < (px===500 ? 27 : 29)**2) return i;
    }
    return -1;
  }
  function ball(n,x,y) {
    return {n,x,y,vx:0,vy:0,down:false};
  }
  function rack() {
    const balls = [ball(0,250,250)];
    // Reserve opposite rear corners for a solid and a stripe; eight at the centre.
    const order = [1,2,3,4,5,6,7,9,10,11,12,13,14,15];
    for (let i=order.length-1; i>0; i--) {
      const j=Math.floor(Math.random()*(i+1));
      [order[i],order[j]]=[order[j],order[i]];
    }
    const opposite=order.findIndex(n => (n<8)!==(order[13]<8));
    [order[9],order[opposite]]=[order[opposite],order[9]];
    order.splice(4,0,8);
    for (let row=0; row<5; row++) {
      for (let col=0; col<=row; col++) {
        const pitch = diameter+.025;
        balls.push(ball(order[balls.length-1],750+row*pitch*Math.sqrt(.75),250+(col-row/2)*pitch));
      }
    }
    return balls;
  }
  function free(balls,x,y) {
    return x>=radius && x<=width-radius && y>=radius && y<=height-radius &&
      pocketAt(x,y)<0 && balls.every(b => !b.n || b.down || (x-b.x)**2+(y-b.y)**2 >= diameter**2);
  }
  function replaceCue(balls) {
    for (let distance=0; distance<240; distance+=diameter) {
      for (let x=250; x<width-radius; x+=diameter) {
        if (free(balls,x,250+distance)) {
          Object.assign(balls[0],ball(0,x,250+distance));
          return;
        }
      }
    }
  }
  function strike(balls,angle,power) {
    const speed = 175 + 18*power;
    balls[0].vx = speed*Math.cos(angle);
    balls[0].vy = speed*Math.sin(angle);
    return {first:null,rail:false,pots:[]};
  }
  function collide(a,b,shot) {
    const dx=b.x-a.x, dy=b.y-a.y;
    const square=dx*dx+dy*dy;
    if (square>=diameter**2) return;
    const d=Math.sqrt(square);
    const nx=d ? dx/d : 1, ny=d ? dy/d : 0;
    const overlap=(diameter-d)/2;
    a.x-=nx*overlap; a.y-=ny*overlap;
    b.x+=nx*overlap; b.y+=ny*overlap;
    // Equal masses exchange normal velocity, retaining tangential velocity.
    const closing=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;
    if (closing<=0) return;
    if (!a.n && shot.first===null) shot.first=b.n;
    const impulse=closing*.985;
    a.vx-=impulse*nx; a.vy-=impulse*ny;
    b.vx+=impulse*nx; b.vy+=impulse*ny;
  }
  function cushion(b,shot) {
    if (pocketAt(b.x,b.y)>=0) {
      b.down=true;
      b.vx=b.vy=0;
      shot.pots.push(b.n);
      return;
    }
    const x=Math.max(radius,Math.min(width-radius,b.x));
    const y=Math.max(radius,Math.min(height-radius,b.y));
    if ((x-b.x)*b.vx<0) {
      b.vx*=-.81;
      if (shot.first!==null) shot.rail=true;
    }
    if ((y-b.y)*b.vy<0) {
      b.vy*=-.81;
      if (shot.first!==null) shot.rail=true;
    }
    b.x=x; b.y=y;
  }
  function tick(balls,shot) {
    for (const b of balls) {
      if (b.down) continue;
      b.x+=b.vx*step; b.y+=b.vy*step;
      cushion(b,shot);
    }
    // Repeat constraints so a tight rack transfers momentum without sinking into itself.
    for (let pass=0; pass<3; pass++) {
      for (let i=0;i<balls.length;i++) {
        const a=balls[i];
        if (a.down) continue;
        for (let j=i+1;j<balls.length;j++) {
          if (!balls[j].down) collide(a,balls[j],shot);
        }
        cushion(a,shot);
      }
    }
    let active=false;
    for (const b of balls) {
      if (b.down) continue;
      const speed=Math.hypot(b.vx,b.vy);
      const next=speed-(94+.21*speed)*step;
      if (next<2) b.vx=b.vy=0;
      else {
        b.vx*=next/speed; b.vy*=next/speed;
        active=true;
      }
    }
    return active;
  }
  return {width,height,radius,pockets,step,rack,free,replaceCue,strike,tick};
})();
