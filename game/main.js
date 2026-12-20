// GLASSRUNNER main: chase flight, throttle/turn discipline, priced fork, landing grade
const shot=+(new URLSearchParams(location.search).get('shot')||1);
const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('c'),antialias:true});
renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,0.1,2000);
const world=buildWorld(scene);
const plane=buildPlane(0xd63c2f,0xf7f3e8);plane.position.set(-19,34,8);plane.scale.setScalar(1.32);plane.rotation.z=-0.40;plane.rotation.y=0.16;scene.add(plane);
const rival=buildPlane(0x1f6f8b,0xffd23f);rival.scale.setScalar(1.18);rival.position.set(66,76,-185);rival.rotation.z=0.30;rival.rotation.y=-0.12;scene.add(rival);
// mail sack dropping toward the village (living action)
const sack=new THREE.Mesh(new THREE.SphereGeometry(1.7,12,10),new THREE.MeshLambertMaterial({color:0xf5a623}));
sack.position.set(24,6,-120);scene.add(sack);
const chute=new THREE.Mesh(new THREE.ConeGeometry(4.4,2.2,14,1,true),new THREE.MeshLambertMaterial({color:0xffffff,side:THREE.DoubleSide}));
chute.position.set(24,11,-120);scene.add(chute);

const S={thr:0.64,spd:86,alt:4210,hdg:28,bank:-0.40,pitch:0.05,fuel:17.4,hull:82,mail:3,score:21860,choice:0,cam:0};
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;
 if(e.key==='1'||e.key==='2')choose(+e.key);
 if(e.key.toLowerCase()==='c')S.cam=(S.cam+1)%3;
 if(e.key===' '){S.mail=Math.max(0,S.mail-1);S.score+=550;}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
function choose(n){S.choice=n;
 if(n===1){S.alt+=420;S.score-=900;document.querySelector('#banner h1').textContent='THERMAL RIDDEN · +420 FT · 38S LATE';}
 else{S.spd=112;S.hull-=18;document.querySelector('#banner h1').textContent='GORGE DIVE · 112 KT · HULL −18%';}
 setFork(n);}
document.getElementById('opt1').onclick=()=>choose(1);
document.getElementById('opt2').onclick=()=>choose(2);
document.body.className='shot'+shot;
showPanel(shot);
if(shot===2){plane.position.set(-30,44,-60);plane.scale.setScalar(1.15);rival.position.set(70,58,-260);}
if(shot===3){plane.position.set(-38,-4,-52);plane.scale.setScalar(1.5);plane.rotation.y=0.85;rival.position.set(120,30,-320);}
if(shot===4){plane.position.set(30,-2,-190);plane.scale.setScalar(1.45);plane.rotation.y=0.05;rival.position.set(120,44,-340);}

let t=0;
function frame(){
 requestAnimationFrame(frame);t+=0.016;
 if(keys.w)S.thr=Math.min(1,S.thr+0.008);if(keys.s)S.thr=Math.max(0,S.thr-0.008);
 if(keys.a)S.bank=Math.max(-0.7,S.bank-0.02);if(keys.d)S.bank=Math.min(0.7,S.bank+0.02);
 if(keys.arrowup)S.pitch=Math.min(0.4,S.pitch+0.015);if(keys.arrowdown)S.pitch=Math.max(-0.4,S.pitch-0.015);
 // discipline: best climb near 64% throttle, stall under 58 KT, hot over 105 KT
 const target=52+S.thr*62-S.pitch*38;if(!location.search)S.spd+=(target-S.spd)*0.02;
 if(!location.search){S.alt+=((S.thr-0.45)*22+S.pitch*160)*0.016*10;S.hdg=(S.hdg-S.bank*0.55+360)%360;}
 S.fuel=Math.max(0,S.fuel-S.thr*0.0016);
 plane.rotation.z=S.bank+Math.sin(t*1.7)*0.03;plane.rotation.x=-S.pitch;
 plane.position.y=(shot===3?-4:shot===4?-2:shot===2?44:34)+Math.sin(t*1.3)*(shot>2?0.15:1.1);
 plane.userData.prop.rotation.z+=0.9+S.thr*1.6;
 plane.userData.scarf.rotation.y=0.35+Math.sin(t*9)*0.22;
 if(shot===1){rival.position.x=66+Math.sin(t*0.5)*8;rival.position.y=76+Math.sin(t*1.1)*2.4;}
 rival.rotation.z=0.22+Math.sin(t*0.8)*0.12;rival.userData.prop.rotation.z+=2.2;
 sack.position.y=6+Math.sin(t*0.9)*1.4;chute.position.y=sack.position.y+4.5;
 world.rings.forEach((r,i)=>{r.rotation.z=t*(i%2?0.25:-0.18);const s=1+Math.sin(t*2.4+i)*0.02;r.scale.set(s,s,1);});
 world.clouds.forEach((c,i)=>{c.position.x+=0.05+(i%5)*0.012;if(c.position.x>380)c.position.x=-380;});
 world.birds.forEach(b=>{b.userData.a+=0.011;const a=b.userData.a;
  b.position.set(6+Math.cos(a)*40,62+Math.sin(t*2+a*3)*4,-255+Math.sin(a)*40);b.rotation.y=-a;});
 world.thermal.rotation.y=t*0.55;world.thermal.position.y=Math.sin(t*1.4)*3;
 world.fogBank.position.x=Math.sin(t*0.12)*7;world.beam.rotation.y=t*0.7;
 world.beacon.scale.setScalar(1+Math.sin(t*4)*0.18);
 if(shot===1){ // 3/4 banked chase: big diagonal airframe, runway+ring ahead
  const back=S.cam===1?36:54;
  camera.position.set(plane.position.x+15-S.bank*10,plane.position.y+10,plane.position.z+back);
  camera.lookAt(6,36,-230);
 }else if(shot===2){camera.position.set(-70,120,60);camera.lookAt(10,0,-330);}
 else if(shot===3){camera.position.set(28,16,34);camera.lookAt(-52,2,-90);}
 else{camera.position.set(86,20,-96);camera.lookAt(18,2,-260);}
 document.getElementById('spd').innerHTML=`${Math.round(S.spd)}<small>KT</small>`;
 document.getElementById('alt').innerHTML=`${Math.round(S.alt).toLocaleString()}<small>FT</small>`;
 document.getElementById('thr').textContent=`${Math.round(S.thr*100)}%`;
 document.getElementById('hdg').textContent=`HDG ${String(Math.round(S.hdg)).padStart(3,'0')}°`;
 // one source of truth: gauges always equal the giant numerals
 const g=document.querySelectorAll('.gauge');
 g[0].dataset.v=Math.round(S.spd);g[2].dataset.v=Math.round(S.alt);
 g[4].dataset.v=String(Math.round(S.hdg)).padStart(3,'0')+'°';g[5].dataset.v=S.fuel.toFixed(1);
 renderer.render(scene,camera);
}
frame();
