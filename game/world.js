// World: dawn glacier gorge, ice runway, thermal rings, village, rival traffic
function buildWorld(scene){
 const sky=new THREE.Color(0xf7b267);scene.background=sky;scene.fog=new THREE.Fog(0xf0b47e,320,1300);
 const sun=new THREE.DirectionalLight(0xffe0b3,2.4);sun.position.set(-120,180,-300);scene.add(sun);
 scene.add(new THREE.HemisphereLight(0xbfd9ff,0x5a4632,0.9));
 // terrain: valley floor + mountain walls, vertex-coloured
 const geo=new THREE.PlaneGeometry(1400,1600,90,90);geo.rotateX(-Math.PI/2);
 const pos=geo.attributes.position,cols=[];
 const cSnow=new THREE.Color(0xf4f7fb),cRock=new THREE.Color(0x6b5a4e),cPine=new THREE.Color(0x256b45),cIce=new THREE.Color(0xbfe3f2),tmp=new THREE.Color();
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);const ax=Math.abs(x);
  let h=Math.pow(Math.max(0,ax-90)/260,2)*260+Math.sin(x*0.02+z*0.013)*8+Math.cos(z*0.017)*6;
  if(ax<70)h*=0.08; pos.setY(i,h-14);
  tmp.copy(ax<55?cIce:(h>120?cSnow:(h>45?cRock:cPine)));tmp.offsetHSL(0,0,(Math.sin(i*12.9898)*43758.5453%1)*0.03);
  cols.push(tmp.r,tmp.g,tmp.b);}
 geo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
 scene.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true})));
 // ice runway ahead with lit edge markers
 const rwy=new THREE.Mesh(new THREE.PlaneGeometry(34,420),new THREE.MeshLambertMaterial({color:0x7fc7e8}));
 rwy.rotation.x=-Math.PI/2;rwy.position.set(0,-10.5,-390);scene.add(rwy);
 const sunDisc=new THREE.Mesh(new THREE.CircleGeometry(46,32),new THREE.MeshBasicMaterial({color:0xffe9b8}));
 sunDisc.position.set(-90,120,-760);scene.add(sunDisc);
 const stripeMat=new THREE.MeshBasicMaterial({color:0xffffff});
 for(let i=0;i<12;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(2.2,16),stripeMat);s.rotation.x=-Math.PI/2;s.position.set(0,-10.6,-290-i*26);scene.add(s);}
 const lampGeo=new THREE.SphereGeometry(1.5,10,10),lampMat=new THREE.MeshBasicMaterial({color:0xffd23f});
 for(let i=0;i<14;i++)for(const sx of[-15,15]){const l=new THREE.Mesh(lampGeo,lampMat);l.position.set(sx,-9,-285-i*24);scene.add(l);}
 // thermal rings ahead (the decision target)
 const rings=[];
 const ringMat=new THREE.MeshBasicMaterial({color:0xffd23f});
 [[0,26,-210,30],[14,44,-360,34],[-10,60,-520,38]].forEach(([x,y,z,r],i)=>{
  const ring=new THREE.Mesh(new THREE.TorusGeometry(r,1.6,10,48),i?new THREE.MeshBasicMaterial({color:0x35d0ff}):ringMat);
  ring.position.set(x,y,z);scene.add(ring);rings.push(ring);
  const glow=new THREE.Mesh(new THREE.TorusGeometry(r+3,0.7,8,48),new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:0.55}));
  glow.position.copy(ring.position);scene.add(glow);rings.push(glow);});
 // pine forest on the slopes
 const treeGeo=new THREE.ConeGeometry(3.2,11,7),treeMat=new THREE.MeshLambertMaterial({color:0x1f4d33});
 const trees=new THREE.InstancedMesh(treeGeo,treeMat,700),m=new THREE.Matrix4();
 for(let i=0;i<700;i++){const side=i%2?1:-1,x=side*(70+Math.random()*260),z=120-Math.random()*900;
  const h=Math.pow(Math.max(0,Math.abs(x)-90)/260,2)*260;m.makeTranslation(x,h-10,z);trees.setMatrixAt(i,m);}
 scene.add(trees);
 // village houses with lit windows beside the runway
 const houseMat=new THREE.MeshLambertMaterial({color:0x8a4b32}),roofMat=new THREE.MeshLambertMaterial({color:0xf4f7fb}),winMat=new THREE.MeshBasicMaterial({color:0xffd23f});
 for(let i=0;i<16;i++){const g=new THREE.Group(),sx=i%2?1:-1;
  const base=new THREE.Mesh(new THREE.BoxGeometry(12,8,10),houseMat);base.position.y=4;g.add(base);
  const roof=new THREE.Mesh(new THREE.ConeGeometry(9,5,4),roofMat);roof.position.y=10.5;roof.rotation.y=Math.PI/4;g.add(roof);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(5,3),winMat);win.position.set(0,4,5.1);g.add(win);
  g.position.set(sx*(42+Math.random()*30),-13,-300-i*22);scene.add(g);}
 // drifting dawn clouds
 const clouds=[],cloudMat=new THREE.MeshLambertMaterial({color:0xfff8ee,transparent:true,opacity:0.9});
 for(let i=0;i<26;i++){const g=new THREE.Group();
  for(let j=0;j<4;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(10+Math.random()*14,12,10),cloudMat);s.position.set(j*14-20,Math.random()*5,Math.random()*8);s.scale.y=0.45;g.add(s);}
  g.position.set(-320+Math.random()*640,95+Math.random()*70,-80-Math.random()*700);scene.add(g);clouds.push(g);}
 // birds riding the thermal
 const birds=[],birdMat=new THREE.MeshBasicMaterial({color:0x22344d});
 for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.ConeGeometry(1.1,4.5,5),birdMat);
  b.rotation.z=Math.PI/2;b.userData.a=i/14*Math.PI*2;scene.add(b);birds.push(b);}
 return {rings,clouds,birds};
}
