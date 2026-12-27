import type { EnvironmentConfig, Point3 } from "../simulator/config";
import { devices } from "../fire/scenario.ts";
export type Interaction={id:string;label:string;point:Point3;range:number;kind:"orientation"|"fire"};
export function interactionsFor(config:EnvironmentConfig):Interaction[] {
  const orientation:Interaction={id:config.station.id,label:"Orientation station",point:[config.station.position[0],1.2,config.station.position[2]+.36],range:config.station.range,kind:"orientation"};
  return config.source==="tdsa"?[...devices.map(device=>({id:device.id,label:device.id+" · "+device.room,point:device.point,range:1.9,kind:"fire" as const})),orientation]:[orientation];
}
export function nearestInteraction<T extends {range:number}>(items:T[],distance:(item:T)=>number,visible:(item:T)=>boolean):T|undefined {
  return items.filter(item=>distance(item)<=item.range&&visible(item)).sort((a,b)=>distance(a)-distance(b))[0];
}
