import type { EnvironmentConfig } from "../src/features/simulator/config.ts";
type P=readonly [number,number];
export function route(config:EnvironmentConfig,from:P,to:P):P[] {
  const resolution=.1,minX=-7.3,minZ=-9.5,width=147,height=218;
  const obstacles=config.blocks.filter(block=>block.position[1]+block.size[1]/2>.15 && block.position[1]-block.size[1]/2<1.65);
  const free=(x:number,z:number)=>!obstacles.some(block=>Math.abs(x-block.position[0])<block.size[0]/2+.32 && Math.abs(z-block.position[2])<block.size[2]/2+.32);
  const cell=(p:P)=>[Math.round((p[0]-minX)/resolution),Math.round((p[1]-minZ)/resolution)];
  const point=(id:number):P=>[minX+(id%width)*resolution,minZ+Math.floor(id/width)*resolution];
  const id=(p:number[])=>p[1]*width+p[0];
  const first=id(cell(from)),target=id(cell(to)),parents=new Int32Array(width*height).fill(-1),queue=[first];
  parents[first]=first;
  for(let cursor=0;cursor<queue.length;cursor++){
    const current=queue[cursor];if(current===target)break;
    const x=current%width,z=Math.floor(current/width);
    for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const nx=x+dx,nz=z+dz;if(nx<0||nz<0||nx>=width||nz>=height)continue;
      const next=nz*width+nx;if(parents[next]!==-1)continue;
      const [px,pz]=point(next);if(!free(px,pz))continue;
      parents[next]=current;queue.push(next);
    }
  }
  if(parents[target]===-1)throw new Error("No collision-clear route to "+to.join(","));
  const reversed:number[]=[];for(let at=target;at!==first;at=parents[at])reversed.push(at);reversed.push(first);reversed.reverse();
  const result:P[]=[];
  for(let i=0;i<reversed.length;i++){
    if(i===0||i===reversed.length-1||reversed[i]-reversed[i-1]!==reversed[i+1]-reversed[i])result.push(point(reversed[i]));
  }
  return result;
}
