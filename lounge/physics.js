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
  function rack(rotation = false) {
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
    if (rotation) {
      const one=order.indexOf(1);
      [order[0],order[one]]=[order[one],order[0]];
    }
    for (let row=0; row<5; row++) {
      for (let col=0; col<=row; col++) {
        const pitch = diameter+.025;
        balls.push(ball(order[balls.length-1],750+row*pitch*Math.sqrt(.75),250+(col-row/2)*pitch));
      }
    }
    return balls;
  }
  function free(balls,x,y,ignore=balls[0]) {
    return x>=radius && x<=width-radius && y>=radius && y<=height-radius &&
      pocketAt(x,y)<0 && balls.every(b => b===ignore || b.down || (x-b.x)**2+(y-b.y)**2 >= diameter**2);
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
  function respot(balls,n) {
    const b=balls.find(ball=>ball.n===n);
    // Start on the foot spot and look along the long string, then either side.
    for (let row=0; row<=4; row++) {
      const y=height/2 + (row%2 ? 1 : -1)*Math.ceil(row/2)*diameter;
      for (let i=0; i<=25; i++) {
        for (const x of [750+i*diameter,750-i*diameter]) {
          if (!free(balls,x,y,b)) continue;
          Object.assign(b,ball(n,x,y));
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
    const pocket=pocketAt(b.x,b.y);
    if (pocket>=0) {
      b.pocket=pocket;
      b.sink=0;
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
      if (b.down) {
        // Leave the ball out of collisions while it falls below the lip.
        if (b.sink<1) {
          b.sink=Math.min(1,b.sink+step/.22);
          if (b.sink<1) active=true;
        }
        continue;
      }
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
  // Cue height, offset from the head ball and power. These clean breaks
  // include banks, side pockets and both ends of the table.
  const breaks=[
    [250,3.75,97],[157,.95,82],[405,2.85,93],[250,-19.95,94],
    [312,-20.9,79],[374,26.25,79],[312,39.75,92],[126,-27,72],
    [250,-12.75,80],[188,-3.8,72],[405,44.25,83],[281,-19.5,80]
  ];
  function luckyRack(number) {
    const balls=rack();
    const sign=Math.random()<.5 ? -1 : 1;
    if (sign===-1) for (const b of balls) b.y=height-b.y;
    const start=Math.floor(Math.random()*breaks.length);
    for (let i=0; i<breaks.length; i++) {
      const [y,offset,power]=breaks[(start+i)%breaks.length];
      balls[0].y=sign===1 ? y : height-y;
      const angle=Math.atan2(sign*(250-y+offset),500);
      // Preview with the exact same fixed steps. Numbers have no effect on
      // collisions, so seat the draw in the winning position before display.
      const trial=balls.map(b=>({...b}));
      const shot=strike(trial,angle,power);
      while (tick(trial,shot) && shot.pots.length<2) {}
      if (shot.pots.length!==1 || !shot.pots[0]) continue;
      const winner=balls.find(b=>b.n===shot.pots[0]);
      const pick=balls.find(b=>b.n===number);
      [winner.n,pick.n]=[pick.n,winner.n];
      return {balls,angle,power};
    }
    // If changes to the solver ever invalidate the whole set of breaks,
    // use a straight-in side-pocket shot with the selected ball in the open.
    Object.assign(balls.find(b=>b.n===number),{x:500,y:120});
    Object.assign(balls[0],{x:500,y:345});
    return {balls,angle:-Math.PI/2,power:52};
  }
  return {width,height,radius,pockets,step,rack,luckyRack,free,replaceCue,respot,strike,tick};
})();
