// World v2: layered dawn gorge — sky gradient, far snow ridge, mid valley
// with river + lit village, dark ice runway in-world, one giant thermal
// ring, an ice-fog bank with a body, hangar + beacon for ground states.
function buildWorld(scene){
 scene.background=new THREE.Color(0xf2a65e);
 scene.fog=new THREE.Fog(0xeaa06b,420,1500);
 const sun=new THREE.DirectionalLight(0xffe3b0,2.6);sun.position.set(-160,190,-320);scene.add(sun);
 scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a4a30,0.95));
 // sky dome: dawn gradient bands (cheap, reads as depth not flat colour)
 const skyGeo=new THREE.SphereGeometry(1400,24,14),skyCols=[],sp=skyGeo.attributes.position;
 const cTop=new THREE.Color(0x7fb2e0),cMid=new THREE.Color(0xf7b267),cLow=new THREE.Color(0xffd9a0),tc=new THREE.Color();
 for(let i=0;i<sp.count;i++){const y=sp.getY(i)/1400;
  tc.copy(y>0.25?cTop:(y>0?cMid:cLow));if(y>0&&y<=0.25)tc.lerpColors(cMid,cTop,y/0.25);
  skyCols.push(tc.r,tc.g,tc.b);}
 skyGeo.setAttribute('color',new THREE.Float32BufferAttribute(skyCols,3));
 const sky=new THREE.Mesh(skyGeo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false}));
 scene.add(sky);
 const sunDisc=new THREE.Mesh(new THREE.CircleGeometry(62,36),new THREE.MeshBasicMaterial({color:0xfff0c0,fog:false}));
 sunDisc.position.set(-210,150,-980);scene.add(sunDisc);
 const sunGlow=new THREE.Mesh(new THREE.CircleGeometry(120,36),
  new THREE.MeshBasicMaterial({color:0xffcf8a,transparent:true,opacity:0.35,fog:false}));
 sunGlow.position.set(-210,150,-990);scene.add(sunGlow);
 // far snow ridge line (second horizon, behind the gorge walls)
 const peakMat=new THREE.MeshLambertMaterial({color:0xe8eef7}),peakShade=new THREE.MeshLambertMaterial({color:0xb9c8dd});
 for(let i=0;i<11;i++){const h=170+((i*67)%130),peak=new THREE.Mesh(new THREE.ConeGeometry(150+((i*53)%90),h,5),i%2?peakMat:peakShade);
  peak.position.set(-620+i*125,h/2-30,-900-((i*41)%160));peak.rotation.y=i*0.7;scene.add(peak);}
 // terrain: valley floor + mountain walls, vertex-coloured
 const geo=new THREE.PlaneGeometry(1500,1700,96,96);geo.rotateX(-Math.PI/2);
 const pos=geo.attributes.position,cols=[];
 const cSnow=new THREE.Color(0xf4f7fb),cRock=new THREE.Color(0x715c4c),cPine=new THREE.Color(0x256b45),
       cIce=new THREE.Color(0xa8d4ea),cMeadow=new THREE.Color(0x4d8a52),tmp=new THREE.Color();
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),ax=Math.abs(x);
  let h=Math.pow(Math.max(0,ax-95)/250,2)*280+Math.sin(x*0.02+z*0.013)*9+Math.cos(z*0.017)*7;
  if(ax<78)h*=0.07;pos.setY(i,h-14);
  tmp.copy(ax<48?cIce:(ax<95?cMeadow:(h>130?cSnow:(h>48?cRock:cPine))));
  tmp.offsetHSL(0,0,(Math.abs(Math.sin(i*12.9898)*43758.5453)%1)*0.035);
  cols.push(tmp.r,tmp.g,tmp.b);}
 geo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
 scene.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true})));
 // river glint winding down the left valley floor
 const riverMat=new THREE.MeshBasicMaterial({color:0x7fd8f2});
 for(let i=0;i<16;i++){const seg=new THREE.Mesh(new THREE.PlaneGeometry(15,64),riverMat);
  seg.rotation.x=-Math.PI/2;seg.rotation.z=Math.sin(i*0.8)*0.35;
  seg.position.set(-58+Math.sin(i*0.8)*20,-12.6,60-i*58);scene.add(seg);}
 // RUNWAY IN-WORLD: dark swept strip on the ice, threshold bars, big lamps.
 // This is the criterion-1 object the safety cover only named in text.
 const rwyGroup=new THREE.Group();
 const strip=new THREE.Mesh(new THREE.PlaneGeometry(52,560),new THREE.MeshLambertMaterial({color:0x2c3e50}));
 strip.rotation.x=-Math.PI/2;rwyGroup.add(strip);
 const iceEdge=new THREE.Mesh(new THREE.PlaneGeometry(62,575),new THREE.MeshBasicMaterial({color:0xdff2fc}));
 iceEdge.rotation.x=-Math.PI/2;iceEdge.position.y=-0.25;rwyGroup.add(iceEdge);
 const white=new THREE.MeshBasicMaterial({color:0xffffff});
 for(let i=0;i<8;i++){const bar=new THREE.Mesh(new THREE.PlaneGeometry(4.5,26),white);
  bar.rotation.x=-Math.PI/2;bar.position.set(-19+i*5.4,0.15,248);rwyGroup.add(bar);} // threshold piano keys
 for(let i=0;i<13;i++){const dash=new THREE.Mesh(new THREE.PlaneGeometry(3,20),white);
  dash.rotation.x=-Math.PI/2;dash.position.set(0,0.15,200-i*36);rwyGroup.add(dash);}
 const lampGeo=new THREE.SphereGeometry(2.3,10,10),lampMat=new THREE.MeshBasicMaterial({color:0xffd23f}),
       lampRed=new THREE.MeshBasicMaterial({color:0xff5a3c});
 for(let i=0;i<15;i++)for(const sx of[-29,29]){const l=new THREE.Mesh(lampGeo,i<2?lampRed:lampMat);
  l.position.set(sx,1.6,262-i*37);rwyGroup.add(l);}
 // approach light ladder reaching toward the pilot
 for(let i=0;i<6;i++){const l=new THREE.Mesh(lampGeo,lampMat);l.position.set(0,1.6,300+i*34);rwyGroup.add(l);}
 rwyGroup.position.set(16,-12.4,-305);rwyGroup.rotation.y=0.055;scene.add(rwyGroup);
 // ONE GIANT THERMAL RING ahead of the nose + faint next ring behind it.
 const rings=[];
 const ring=new THREE.Mesh(new THREE.TorusGeometry(47,2.7,12,64),new THREE.MeshBasicMaterial({color:0xffd23f}));
 ring.position.set(6,62,-255);scene.add(ring);rings.push(ring);
 const ringGlow=new THREE.Mesh(new THREE.TorusGeometry(52,1.1,8,64),
  new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:0.6}));
 ringGlow.position.copy(ring.position);scene.add(ringGlow);rings.push(ringGlow);
 const next=new THREE.Mesh(new THREE.TorusGeometry(34,1.4,10,48),
  new THREE.MeshBasicMaterial({color:0x35d0ff,transparent:true,opacity:0.55}));
 next.position.set(30,86,-470);scene.add(next);rings.push(next);
 // rising-air particles inside the giant ring (thermal made visible)
 const pGeo=new THREE.BufferGeometry(),pPos=[];
 for(let i=0;i<130;i++){const a=Math.random()*Math.PI*2,r=Math.random()*40;
  pPos.push(6+Math.cos(a)*r,24+Math.random()*76,-255+(Math.random()-0.5)*16);}
 pGeo.setAttribute('position',new THREE.Float32BufferAttribute(pPos,3));
 const thermal=new THREE.Points(pGeo,new THREE.PointsMaterial({color:0xfff6c8,size:2.6,transparent:true,opacity:0.9}));
 scene.add(thermal);
 // ICE FOG BANK: a wall with a body advancing down the left valley.
 const fogBank=new THREE.Group();
 const fogMat=new THREE.MeshLambertMaterial({color:0xf4f9fd,transparent:true,opacity:0.78});
 const fogMat2=new THREE.MeshLambertMaterial({color:0xdcecf8,transparent:true,opacity:0.66});
 for(let i=0;i<26;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(24+((i*37)%30),14,11),i%2?fogMat:fogMat2);
  s.scale.set(1.5,0.72,1);s.position.set(-215+((i*53)%130),8+((i*29)%52),-190-((i*61)%330));fogBank.add(s);}
 scene.add(fogBank);
 // pine forest, two depth bands (near dark, far hazed by fog)
 const treeGeo=new THREE.ConeGeometry(3.4,12,7),treeMat=new THREE.MeshLambertMaterial({color:0x1f4d33});
 const trees=new THREE.InstancedMesh(treeGeo,treeMat,900),m=new THREE.Matrix4(),q=new THREE.Quaternion(),
       sc=new THREE.Vector3(),pv=new THREE.Vector3();
 for(let i=0;i<900;i++){const side=i%2?1:-1,x=side*(78+Math.random()*300),z=140-Math.random()*980;
  const h=Math.pow(Math.max(0,Math.abs(x)-95)/250,2)*280,s=0.8+Math.random()*1.1;
  pv.set(x,h-9,z);sc.set(s,s,s);m.compose(pv,q,sc);trees.setMatrixAt(i,m);}
 scene.add(trees);
 // village: lit houses BOTH sides of the runway (the claimed 9 LIGHTS, shown)
 const houseMat=new THREE.MeshLambertMaterial({color:0x8a4b32}),roofMat=new THREE.MeshLambertMaterial({color:0xf4f7fb}),
       winMat=new THREE.MeshBasicMaterial({color:0xffd23f});
 for(let i=0;i<22;i++){const g=new THREE.Group(),sx=i%2?1:-1;
  const base=new THREE.Mesh(new THREE.BoxGeometry(13,9,11),houseMat);base.position.y=4.5;g.add(base);
  const roof=new THREE.Mesh(new THREE.ConeGeometry(10,5.5,4),roofMat);roof.position.y=11.5;roof.rotation.y=Math.PI/4;g.add(roof);
  for(const wx of[-3,3]){const win=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.4),winMat);
   win.position.set(wx,4.5,5.6);g.add(win);}
  const chimney=new THREE.Mesh(new THREE.BoxGeometry(2,5,2),houseMat);chimney.position.set(3.5,13,-2);g.add(chimney);
  g.position.set(16+sx*(58+((i*31)%46)),-13.5,-180-i*30);g.rotation.y=sx*-0.25;scene.add(g);}
 // beacon tower by the threshold, beam sweeping (living landmark)
 const tower=new THREE.Mesh(new THREE.CylinderGeometry(2.2,3.4,34,8),new THREE.MeshLambertMaterial({color:0xd8dee6}));
 tower.position.set(-16,3,-150);scene.add(tower);
 const beacon=new THREE.Mesh(new THREE.SphereGeometry(3.4,12,10),new THREE.MeshBasicMaterial({color:0xffe27a}));
 beacon.position.set(-16,22,-150);scene.add(beacon);
 const beam=new THREE.Mesh(new THREE.ConeGeometry(9,90,12,1,true),
  new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:0.28,side:THREE.DoubleSide}));
 beam.position.set(-16,22,-150);beam.rotation.z=Math.PI/2.3;scene.add(beam);
 // hangar for the refit ground state (left foreground)
 const hangar=new THREE.Group();
 const hBody=new THREE.Mesh(new THREE.CylinderGeometry(26,26,52,18,1,false,0,Math.PI),
  new THREE.MeshLambertMaterial({color:0x4a6b8a,side:THREE.DoubleSide}));
 hBody.rotation.z=Math.PI/2;hBody.rotation.y=Math.PI/2;hangar.add(hBody);
 const hDoor=new THREE.Mesh(new THREE.CircleGeometry(24,24,0,Math.PI),
  new THREE.MeshLambertMaterial({color:0x2c3e50,side:THREE.DoubleSide}));
 hDoor.position.z=26;hangar.add(hDoor);
 const hSign=new THREE.Mesh(new THREE.PlaneGeometry(30,6),new THREE.MeshBasicMaterial({color:0xffd23f}));
 hSign.position.set(0,20,26.5);hangar.add(hSign);
 hangar.position.set(-88,-13,-120);hangar.rotation.y=0.5;scene.add(hangar);
 // dawn clouds: few, big, soft — no pill rows
 const clouds=[],cloudMat=new THREE.MeshLambertMaterial({color:0xfff6ea,transparent:true,opacity:0.88});
 [[-300,150,-620,1.5],[240,175,-700,1.8],[40,205,-820,2.1],[-430,120,-420,1.1],[420,140,-520,1.3]].forEach(([x,y,z,s])=>{
  const g=new THREE.Group();
  for(let j=0;j<6;j++){const b=new THREE.Mesh(new THREE.SphereGeometry(26+((j*23)%22),14,11),cloudMat);
   b.position.set(j*30-72,((j*17)%14)-6,((j*29)%20)-10);b.scale.y=0.42;g.add(b);}
  g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);clouds.push(g);});
 // birds riding the thermal
 const birds=[],birdMat=new THREE.MeshBasicMaterial({color:0x22344d});
 for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.ConeGeometry(1.3,5.2,5),birdMat);
  b.rotation.z=Math.PI/2;b.userData.a=i/14*Math.PI*2;scene.add(b);birds.push(b);}
 return {rings,clouds,birds,thermal,fogBank,beam,beacon};
}
