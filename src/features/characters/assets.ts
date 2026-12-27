import { Mesh, type Object3D, type Texture } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";

const buffers = new Map<string, ArrayBuffer>();
const MAX_CACHE_BYTES = 20 * 1024 * 1024;
export function disposeObject(root: Object3D) {
  const geometries = new Set<import("three").BufferGeometry>();
  const materials = new Set<import("three").Material>(), textures = new Set<Texture>();
  root.traverse(item => {
    if (!(item instanceof Mesh)) return;
    geometries.add(item.geometry);
    for (const material of [item.material].flat()) {
      materials.add(material);
      for (const value of Object.values(material)) {
        if (value && typeof value === "object" && "isTexture" in value) textures.add(value as Texture);
      }
    }
    if ("skeleton" in item) (item as import("three").SkinnedMesh).skeleton?.dispose();
  });
  textures.forEach(texture => { texture.dispose(); const image=texture.source.data; if (typeof ImageBitmap!=="undefined" && image instanceof ImageBitmap) image.close(); });
  materials.forEach(material=>material.dispose()); geometries.forEach(geometry=>geometry.dispose());
}
export async function loadModel(url: string, signal: AbortSignal, progress: (fraction:number)=>void = ()=>{}) {
  let data=buffers.get(url);
  if (!data) {
    const response=await fetch(url,{signal});
    if (!response.ok) throw new Error("Asset could not be loaded ("+response.status+"): "+url);
    data=await response.arrayBuffer(); signal.throwIfAborted();
    let size=data.byteLength;
    buffers.forEach(buffer=>size+=buffer.byteLength);
    while(size>MAX_CACHE_BYTES && buffers.size) {
      const key=buffers.keys().next().value!;
      size-=buffers.get(key)!.byteLength; buffers.delete(key);
    }
    if(data.byteLength<=MAX_CACHE_BYTES) buffers.set(url,data);
  }
  progress(.65); signal.throwIfAborted();
  const decoder=new DRACOLoader().setDecoderPath("/psu/draco/gltf/");
  const loader=new GLTFLoader().setDRACOLoader(decoder);
  try {
    const model=await loader.parseAsync(data.slice(0),"");
    if(signal.aborted){disposeObject(model.scene);signal.throwIfAborted();}
    progress(1); return model;
  } catch(error) { if(!signal.aborted)buffers.delete(url); throw error; } finally { decoder.dispose(); }
}
