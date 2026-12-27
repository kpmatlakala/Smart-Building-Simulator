export const CHARACTERS = [
  { id:"male", name:"Male avatar", color:0x257b85, description:"Ready Player Me · development review", url:"/psu/models/asian_male_animated.glb", height:1.72 },
  { id:"female", name:"Female avatar", color:0xc7a16b, description:"Ready Player Me · development review", url:"/psu/models/asian_female_animated.glb", height:1.68 },
  { id:"engineer", name:"Engineer", color:0x13b8b0, description:"Teal training suit", url:null, height:1.72 },
  { id:"technician", name:"Technician", color:0xf0ad49, description:"Amber training suit", url:null, height:1.72 },
] as const;
export type CharacterId = (typeof CHARACTERS)[number]["id"];
