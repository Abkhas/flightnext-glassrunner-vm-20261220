// Aircraft: built ski-mail plane with spinning prop, pilot, mail pod, nav lights
function buildPlane(bodyColor,wingColor){
 const g=new THREE.Group();
 const body=new THREE.MeshLambertMaterial({color:bodyColor}),wing=new THREE.MeshLambertMaterial({color:wingColor}),
 dark=new THREE.MeshLambertMaterial({color:0x22344d}),glass=new THREE.MeshPhongMaterial({color:0x9fd8ff,shininess:90,transparent:true,opacity:0.85});
 const fus=new THREE.Mesh(new THREE.CylinderGeometry(2.6,1.5,17,14),body);fus.rotation.x=Math.PI/2;g.add(fus);
 const nose=new THREE.Mesh(new THREE.SphereGeometry(2.6,14,12),dark);nose.position.z=-8.4;g.add(nose);
 const canopy=new THREE.Mesh(new THREE.SphereGeometry(2.2,14,12),glass);canopy.scale.set(0.85,0.75,1.7);canopy.position.set(0,2.1,-1.5);g.add(canopy);
 const pilot=new THREE.Mesh(new THREE.SphereGeometry(1.35,14,12),new THREE.MeshLambertMaterial({color:0xe8b08a}));
 pilot.position.set(0,2.9,-1.2);g.add(pilot);
 const helmet=new THREE.Mesh(new THREE.SphereGeometry(1.42,14,10,0,Math.PI*2,0,Math.PI*0.55),
  new THREE.MeshLambertMaterial({color:0x7a3b2e}));helmet.position.copy(pilot.position);g.add(helmet);
 const goggles=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.62,0.5),
  new THREE.MeshBasicMaterial({color:0x22344d}));goggles.position.set(0,3.15,-2.35);g.add(goggles);
 for(const sx of[-0.55,0.55]){const lens=new THREE.Mesh(new THREE.CircleGeometry(0.34,12),
  new THREE.MeshBasicMaterial({color:0x9fd8ff}));lens.position.set(sx,3.15,-2.62);lens.rotation.y=Math.PI;g.add(lens);}
 const jacket=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.45,1.9,12),
  new THREE.MeshLambertMaterial({color:0x2e5e4e}));jacket.position.set(0,1.5,-1.1);g.add(jacket);
 const scarf=new THREE.Mesh(new THREE.BoxGeometry(0.85,0.4,5.2),new THREE.MeshLambertMaterial({color:0xd63c2f}));
 scarf.position.set(1.0,2.5,2.2);scarf.rotation.y=0.35;g.add(scarf);g.userData.scarf=scarf;
 const mainWing=new THREE.Mesh(new THREE.BoxGeometry(30,0.55,4.6),wing);mainWing.position.set(0,2.9,-2.2);g.add(mainWing);
 for(const sx of[-15,15]){const tip=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.7,4.2),body);tip.position.set(sx,3.4,-2.2);g.add(tip);
  const light=new THREE.Mesh(new THREE.SphereGeometry(0.65,10,10),new THREE.MeshBasicMaterial({color:sx<0?0xff3b30:0x2ee66b}));
  light.position.set(sx,3.6,-4.2);g.add(light);}
 for(let i=-6;i<=6;i++){if(!i)continue;const rib=new THREE.Mesh(new THREE.BoxGeometry(0.32,0.62,4.7),body);
  rib.position.set(i*2.3,2.92,-2.2);g.add(rib);}
 const bellyStripe=new THREE.Mesh(new THREE.CylinderGeometry(2.64,1.54,15,14,1,true,Math.PI*1.15,Math.PI*0.7),
  new THREE.MeshLambertMaterial({color:0xffd23f,side:THREE.DoubleSide}));
 bellyStripe.rotation.x=Math.PI/2;g.add(bellyStripe);
 const tail=new THREE.Mesh(new THREE.BoxGeometry(11,0.45,3),wing);tail.position.set(0,1.2,8);g.add(tail);
 const fin=new THREE.Mesh(new THREE.BoxGeometry(0.45,5.2,3.6),body);fin.position.set(0,3.2,8);g.add(fin);
 const stripe=new THREE.Mesh(new THREE.BoxGeometry(0.55,1.4,3.7),new THREE.MeshLambertMaterial({color:0xffd23f}));stripe.position.set(0,4.4,8);g.add(stripe);
 // skis + struts
 for(const sx of[-3.4,3.4]){const ski=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.35,13),dark);ski.position.set(sx,-4.4,-1);g.add(ski);
  for(const sz of[-4,2]){const strut=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,4.6,6),dark);
   strut.position.set(sx*0.8,-2.2,sz);strut.rotation.z=sx>0?0.35:-0.35;g.add(strut);}}
 // mail pod under the belly
 const pod=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,7,12),new THREE.MeshLambertMaterial({color:0xf5a623}));
 pod.rotation.x=Math.PI/2;pod.position.set(0,-3.1,-0.5);g.add(pod);
 // spinning prop + blur disc
 const prop=new THREE.Group();
 for(let i=0;i<3;i++){const blade=new THREE.Mesh(new THREE.BoxGeometry(0.85,9.5,0.28),dark);
  blade.position.y=0;const holder=new THREE.Group();blade.position.y=4.2;holder.add(blade);holder.rotation.z=i*Math.PI*2/3;prop.add(holder);}
 const disc=new THREE.Mesh(new THREE.CircleGeometry(8.6,32),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.13,side:THREE.DoubleSide}));
 prop.add(disc);prop.position.z=-10.6;g.add(prop);g.userData.prop=prop;
 return g;
}
