import { AnimationMixer, Box3, Group, Mesh, type AnimationAction } from "three";
import { createAvatar } from "../simulator/avatar";
import { CHARACTERS, type CharacterId } from "./registry";
import { disposeObject, loadModel } from "./assets";

export type Character = ReturnType<typeof createAvatar> & { provenance: string };
export async function loadCharacter(id: CharacterId, signal: AbortSignal, progress: (n:number)=>void = ()=>{}): Promise<Character> {
  const definition=CHARACTERS.find(item=>item.id===id)??CHARACTERS[0];
  if(!definition.url) return {...createAvatar(id),provenance:"Original mannequin"};
  const asset=await loadModel(definition.url,signal,progress);
  const model=asset.scene, root=new Group();
  model.updateMatrixWorld(true);
  const bounds=new Box3().setFromObject(model), size=bounds.max.y-bounds.min.y;
  if(size<=0){disposeObject(model);throw new Error("Invalid character dimensions.");}
  const scale=definition.height/size;
  model.scale.multiplyScalar(scale); model.position.y-=bounds.min.y*scale;
  model.traverse(item=>{if(item instanceof Mesh){item.castShadow=true;item.receiveShadow=true;}});
  root.add(model);
  const mixer=new AnimationMixer(model), actions=new Map<string,AnimationAction>();
  for(const name of ["Idle","Walking","Running"]){
    const clip=asset.animations.find(clip=>clip.name===name);
    if(!clip){disposeObject(root);throw new Error("Character is missing "+name+" animation.");}
    actions.set(name,mixer.clipAction(clip));
  }
  let current=actions.get("Idle")!; current.play();
  return {
    root,mixer,provenance:"Ready Player Me · non-commercial development review",
    animate(name:"Idle"|"Walking"|"Running",speedRatio=1) {
      const next=actions.get(name)!; next.timeScale=Math.max(.2,Math.min(1.6,speedRatio));
      if(next!==current){next.reset().play().crossFadeFrom(current,.22,false);current=next;}
    },
    dispose(){mixer.stopAllAction();mixer.uncacheRoot(model);},
  };
}
