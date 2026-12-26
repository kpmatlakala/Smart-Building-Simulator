import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { Vector3 } from "three";
import { Octree } from "three/addons/math/Octree.js";
import { parseEnvironment } from "../src/features/simulator/config.ts";
import { createSolids } from "../src/features/simulator/solids.ts";
import { CharacterController, cameraDistance } from "../src/features/simulator/physics.ts";
import { ROOMS,roomAt } from "../src/features/environment/rooms.ts";
import { CHARACTERS } from "../src/features/characters/registry.ts";
import { interactionsFor,nearestInteraction } from "../src/features/interactions/registry.ts";
import { route } from "./navigation.ts";
const config=parseEnvironment(JSON.parse(readFileSync(new URL("../public/simulator/tdsa.json",import.meta.url),"utf8")));
const octree=new Octree().fromGraphNode(createSolids(config).root);
test("source floor-plan room bounds identify all thirteen anchors",()=>{
  assert.equal(ROOMS.length,13);
  for(const room of ROOMS)assert.equal(roomAt(room.anchor[0],room.anchor[2])?.id,room.id,room.label);
});
test("every room has a capsule-width route from the main entrance",()=>{
  for(const room of ROOMS)assert.ok(route(config,[config.spawn[0],config.spawn[2]],[(room.walkPoint??room.anchor)[0],(room.walkPoint??room.anchor)[2]]).length,room.label);
});
test("TDSA spawn grounds safely; capsule physically enters the main doorway",()=>{
  const player=new CharacterController(octree,config);
  for(let i=0;i<120;i++)player.step(0,0,false,1/120);
  assert.ok(Math.abs(player.feet.y+.06)<.003);
  for(let i=0;i<450;i++)player.step(0,-1,false,1/120);
  assert.ok(player.feet.z<4.3 && player.feet.z>3.0);
  assert.ok(player.feet.y>=-.002,"capsule crossed from forecourt to indoor floor");
});
test("acceleration and deceleration are bounded and the virtual ceiling blocks camera rays",()=>{
  const player=new CharacterController(octree,config);player.step(0,-1,false,1/120);
  assert.ok(Math.abs(player.velocity.z)<.2);
  for(let i=0;i<120;i++)player.step(0,-1,false,1/120);
  assert.ok(Math.abs(player.velocity.z)>1.7);
  for(let i=0;i<40;i++)player.step(0,0,false,1/120);
  assert.ok(Math.abs(player.velocity.z)<.001);
  const length=cameraDistance(octree,new Vector3(.4,1.25,6),new Vector3(0,1,0),4);
  assert.ok(length<1.58 && length>.5);
});
test("fictional training devices have stable IDs and nearest visible eligible interaction wins",()=>{
  const items=interactionsFor(config);
  assert.deepEqual(items.slice(0,2).map(item=>item.id),["MCP-01","SD-02"]);
  assert.equal(nearestInteraction(items,item=>item.id==="MCP-01"?.8:10,()=>true)?.id,"MCP-01");
  assert.equal(nearestInteraction(items,()=>.8,()=>false),undefined);
});
test("male/female review assets and original fallbacks are independent choices",()=>{
  assert.ok(CHARACTERS.find(item=>item.id==="male")?.url?.endsWith(".glb"));
  assert.ok(CHARACTERS.find(item=>item.id==="female")?.url?.endsWith(".glb"));
  assert.equal(CHARACTERS.find(item=>item.id==="engineer")?.url,null);
});

test("capsule traverses every collision-clear room route without teleporting",()=>{
  for(const room of ROOMS){
    const player=new CharacterController(octree,config);for(let i=0;i<120;i++)player.step(0,0,false,1/120);
    const point=room.walkPoint??room.anchor;
    for(const [x,z] of route(config,[player.feet.x,player.feet.z],[point[0],point[2]]).slice(1)){
      let reached=false;
      for(let i=0;i<12000;i++){
        const dx=x-player.feet.x,dz=z-player.feet.z,distance=Math.hypot(dx,dz);
        if(distance<.025){reached=true;break;}
        const input=Math.min(1,distance*4);player.step(dx/distance*input,dz/distance*input,false,1/120);
      }
      assert.ok(reached,room.label+" capsule blocked near "+player.feet.toArray()+" towards "+[x,z]);
    }
    assert.equal(roomAt(player.feet.x,player.feet.z)?.id,room.id);
  }
});
