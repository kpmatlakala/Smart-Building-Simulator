"use client";
import { useEffect, useRef, useState } from "react";
import type { CharacterId } from "./registry";

export default function CharacterPreview({id}:{id:CharacterId}) {
  const canvas=useRef<HTMLCanvasElement>(null);
  const [error,setError]=useState(false),[attempt,retry]=useState(0),[ready,setReady]=useState(false);
  useEffect(()=>{
    let cleanup:(()=>void)|undefined,active=true;
    import("./preview").then(({mountPreview})=>{
      if(!active||!canvas.current)return;
      cleanup=mountPreview(canvas.current,id,()=>{if(active)setError(true);},()=>{if(active)setReady(true);});
    }).catch(()=>{if(active)setError(true);});
    return()=>{active=false;cleanup?.();};
  },[id,attempt]);
  return <div style={{position:"relative",height:240,borderRadius:0,overflow:"hidden",background:"#e8e8e8"}} aria-label="Selected character 3D preview">
    <canvas key={id+attempt} ref={canvas} style={{width:"100%",height:"100%",display:"block",touchAction:"none"}} aria-label="Animated 3D character preview" data-testid="character-preview" data-ready={ready} data-avatar={id}/>
    {error&&<div role="status" style={{position:"absolute",inset:0,background:"#f4f8f3",padding:24}}>Preview unavailable. Choose a fallback or <button onClick={()=>{setError(false);setReady(false);retry(n=>n+1);}}>retry preview</button>.</div>}
  </div>;
}
