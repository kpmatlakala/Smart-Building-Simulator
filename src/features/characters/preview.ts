import { Color, DirectionalLight, HemisphereLight, PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { loadCharacter } from "./character";
import { disposeObject } from "./assets";
import type { CharacterId } from "./registry";

export function mountPreview(canvas:HTMLCanvasElement,id:CharacterId,fail:()=>void,ready:()=>void){
  const abort=new AbortController(),scene=new Scene();
  let renderer:WebGLRenderer|undefined,character:Awaited<ReturnType<typeof loadCharacter>>|undefined,frame=0,disposed=false,last=0;
  const camera=new PerspectiveCamera(34,1,.05,20);camera.position.set(0,1.05,3.4);camera.lookAt(0,.9,0);
  const observer=new ResizeObserver(()=>{
    if(!renderer)return;
    const {width,height}=canvas.getBoundingClientRect();renderer.setSize(width,height,false);camera.aspect=width/Math.max(height,1);camera.updateProjectionMatrix();
  });observer.observe(canvas);
  async function init(){
    try{
      renderer=new WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
      scene.background=new Color("#e8e8e8");scene.add(new HemisphereLight(0xffffff,0x4b645a,2.5));
      const light=new DirectionalLight(0xfff4de,2);light.position.set(2,4,3);scene.add(light);
      character=await loadCharacter(id,abort.signal);if(disposed){character.dispose();disposeObject(character.root);return;}
      scene.add(character.root);ready();
      const {width,height}=canvas.getBoundingClientRect();renderer.setSize(width,height,false);camera.aspect=width/Math.max(height,1);camera.updateProjectionMatrix();
      const tick=(now:number)=>{if(disposed||!character||!renderer)return;const dt=last?Math.min((now-last)/1000,.05):0;last=now;character.mixer.update(dt);character.root.rotation.y=Math.sin(now*.00018)*.22;renderer.render(scene,camera);frame=requestAnimationFrame(tick);};
      frame=requestAnimationFrame(tick);
    }catch{if(!disposed)fail();}
  }
  void init();
  return()=>{disposed=true;abort.abort();cancelAnimationFrame(frame);observer.disconnect();character?.dispose();disposeObject(scene);scene.clear();renderer?.dispose();};
}
