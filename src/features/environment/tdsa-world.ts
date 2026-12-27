import { BoxGeometry, Color, Group, Vector3, Mesh, MeshBasicMaterial, MeshStandardMaterial } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { Octree } from "three/addons/math/Octree.js";
import type { EnvironmentConfig } from "../simulator/config";
import { loadModel, disposeObject } from "../characters/assets";
import { interactionsFor } from "../interactions/registry";
import { ROOMS } from "./rooms";

function label(text:string,width=1.1,height=.28) {
  const canvas=document.createElement("canvas");canvas.width=512;canvas.height=128;
  const ctx=canvas.getContext("2d")!;ctx.fillStyle="#8b0000";ctx.fillRect(0,0,512,128);
  ctx.fillStyle="#ffffff";ctx.font="bold 30px Arial";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(text,256,64,490);
  // Loaded dynamically with the world, never during SSR.
  return import("three").then(({CanvasTexture,PlaneGeometry,SRGBColorSpace,DoubleSide})=>{
    const texture=new CanvasTexture(canvas);texture.colorSpace=SRGBColorSpace;
    return new Mesh(new PlaneGeometry(width,height),new MeshBasicMaterial({map:texture,side:DoubleSide}));
  });
}
export async function loadTdsaWorld(config:EnvironmentConfig,signal:AbortSignal,progress:(n:number)=>void){
  const model=await loadModel(config.model!,signal,progress);
  const root=new Group(),collision=new Group();
  // Collision bounds were derived from each source node, not the space anchors.
  for(const block of config.blocks) {
    const mesh=new Mesh(new BoxGeometry(...block.size),new MeshBasicMaterial());
    mesh.position.set(...block.position);collision.add(mesh);
    if(block.id.startsWith("runtime-ground")||block.id.startsWith("runtime-ceiling")||block.id.startsWith("runtime-boundary")){
      const visual=new Mesh(mesh.geometry.clone(),new MeshStandardMaterial({color:block.color,roughness:1}));
      visual.position.copy(mesh.position);visual.receiveShadow=true;root.add(visual);
    }
  }
  // One documented furnishing correction clears the source reception pinch point.
  model.scene.traverse(item=>{const correction=config.runtimeCorrections?.find(correction=>correction.node.replaceAll(" ","_")===item.name.replaceAll(" ","_"));if(correction)item.position.add(new Vector3(...correction.translation));});
  const groups=new Map<import("three").Material,import("three").BufferGeometry[]>();
  model.scene.updateMatrixWorld(true);
  model.scene.traverse(item=>{
    if(!(item instanceof Mesh))return;
    const material=Array.isArray(item.material)?item.material[0]:item.material;
    // The study mixes indexed and non-indexed primitives. Standardize only
    // untextured source attributes before batching; retain normals/materials.
    const geometry=(item.geometry.index?item.geometry.toNonIndexed():item.geometry.clone()).applyMatrix4(item.matrixWorld);
    for(const name of Object.keys(geometry.attributes))if(name!=="position"&&name!=="normal")geometry.deleteAttribute(name);
    if(!geometry.hasAttribute("normal"))geometry.computeVertexNormals();
    const parts=groups.get(material)??[];parts.push(geometry);groups.set(material,parts);
  });
  for(const [material,geometries] of groups){
    const merged=mergeGeometries(geometries,false);
    if(!merged)throw new Error("Building geometry could not be batched.");
    const cloned=material.clone();
    if(cloned instanceof MeshStandardMaterial){
      cloned.side=0;cloned.roughness=.78;
      if(cloned.name==="glass"){cloned.transparent=true;cloned.opacity=.35;cloned.depthWrite=false;cloned.side=2;}
    }
    const mesh=new Mesh(merged,cloned);mesh.receiveShadow=true;mesh.castShadow=cloned.name!=="glass";root.add(mesh);
    geometries.forEach(geometry=>geometry.dispose());
  }
  disposeObject(model.scene);
  for(const room of ROOMS){
    const sign=await label(room.label.toUpperCase(),1.1,.25);
    const x=room.anchor[0],z=room.anchor[2];sign.position.set(x,2.1,z-.5);root.add(sign);
  }
  for(const item of interactionsFor(config)){
    const marker=new Mesh(new BoxGeometry(item.kind==="fire"?.22:.75,.35,.16),new MeshStandardMaterial({color:new Color(item.id==="MCP-01"?0xc8102e:0x414141),emissive:0x133e36,emissiveIntensity:.2}));
    marker.position.set(item.point[0],item.point[1],item.point[2]);root.add(marker);
    const stand=new Mesh(new BoxGeometry(.035,item.point[1]-.18,.035),new MeshStandardMaterial({color:0x526a6b}));
    stand.position.set(item.point[0],(item.point[1]-.18)/2,item.point[2]);root.add(stand);
    const sign=await label(item.id+" / SIMULATED",.9,.2);sign.position.copy(marker.position);sign.position.y+=.32;sign.position.z+=.09;root.add(sign);
  }
  root.updateMatrixWorld(true);collision.updateMatrixWorld(true);
  const octree=new Octree().fromGraphNode(collision);disposeObject(collision);
  if(signal.aborted){disposeObject(root);signal.throwIfAborted();}
  return {root,octree};
}
