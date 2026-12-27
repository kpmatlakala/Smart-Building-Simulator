import fs from "node:fs";
import crypto from "node:crypto";
import { Matrix4,Vector3,Quaternion,Box3 } from "three";

const source="public/TDSA_FloorPlan_v0.3/TDSA_Study_01.glb",buffer=fs.readFileSync(source);
const model=JSON.parse(buffer.subarray(20,20+buffer.readUInt32LE(12)).toString("utf8"));
const blocks=[];
for(const node of model.nodes){
  if(node.mesh===undefined)continue;
  const mesh=model.meshes[node.mesh],accessor=model.accessors[mesh.primitives[0].attributes.POSITION];
  const matrix=new Matrix4().compose(new Vector3(...(node.translation??[0,0,0])),new Quaternion(...(node.rotation??[0,0,0,1])),new Vector3(...(node.scale??[1,1,1])));
  const box=new Box3(new Vector3(...accessor.min),new Vector3(...accessor.max)).applyMatrix4(matrix);
  const name=node.name;
  if(name==="Coffee table")box.translate(new Vector3(-1,0,-.25));
  if(!/^(Wall|Parapet|Glazing|Sill|Rail|Mullion|Jamb|Open leaf|Column|Capital|Arch|Floor socket|Table|Leg|Seat|Back|Chair leg|Display|Pad|Monitor|Sofa|Cushion|Arm|Coffee table|Bench|Console|Fence|Picket|Patio post|Patio frame)/.test(name))continue;
  const size=box.getSize(new Vector3()).toArray(),position=box.getCenter(new Vector3()).toArray();
  if(size.some(n=>n<=.00001))continue;
  blocks.push({id:name,size:size.map(n=>+n.toFixed(5)),position:position.map(n=>+n.toFixed(5)),color:0xa1aaa0});
}
function box(id,x0,x1,y0,y1,z0,z1,color){blocks.push({id,size:[x1-x0,y1-y0,z1-z0],position:[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],color});}
box("runtime-ground",-7.6,7.6,-.21,-.06,-9.8,12.5,0xa4ae92);
box("runtime-floor-main",-6.75,6.75,-.15,0,-2.655,8.385,0xd4bea0);
box("runtime-floor-rear",-6.75,.15,-.15,0,-8.55,-2.655,0xd4bea0);
box("runtime-floor-patio",.15,3.9,-.15,.012,-6.045,-2.655,0xc0c0ad);
box("runtime-floor-bay",-5.3,-2.4,-.15,0,8.3,8.85,0xd4bea0);
box("runtime-ceiling-main",-6.75,6.75,2.825,2.875,-2.655,8.385,0xf0eee3);
box("runtime-ceiling-rear",-6.75,.15,2.825,2.875,-8.55,-2.655,0xf0eee3);
box("runtime-ceiling-bay",-5.3,-2.4,2.825,2.875,8.3,8.85,0xf0eee3);
box("runtime-boundary-west",-7.6,-7.45,-.06,.8,-9.8,12.5,0x4d6956);
box("runtime-boundary-east",7.45,7.6,-.06,.8,-9.8,12.5,0x4d6956);
box("runtime-boundary-front",-7.6,7.6,-.06,.8,12.35,12.5,0x4d6956);
box("runtime-boundary-rear",-7.6,7.6,-.06,.8,-9.8,-9.65,0x4d6956);
const config={
 id:"tdsa-study-01-walkable-v1",title:"TDSA premises · Study 01",source:"tdsa",
 sourceSHA256:crypto.createHash("sha256").update(buffer).digest("hex"),
 model:"/TDSA_FloorPlan_v0.3/TDSA_Study_01.glb",
 runtimeCorrections:[{node:"Coffee table",translation:[-1,0,-.25],reason:"Clear the reception entry pinch point without changing walls or doorways."}],
 spawn:[.38,-.04,9.25],bounds:{x:7.7,z:12.6,minY:-3},
 camera:{distance:2.25,pitch:.16,yaw:0},
 movement:{acceleration:16,deceleration:24,walkSpeed:1.8,runSpeed:3.5},
 station:{id:"bms-orientation-01",position:[-1.8,0,3.5],range:1.8},
 blocks
};
fs.mkdirSync("public/simulator",{recursive:true});
fs.writeFileSync("public/simulator/tdsa.json",JSON.stringify(config,null,2)+"\n");
console.log(JSON.stringify({source,blocks:blocks.length,hash:config.sourceSHA256,sourceMeshes:model.meshes.length}));
