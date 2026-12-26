export type Room = { id: string; label: string; bounds: readonly [number, number, number, number]; anchor: readonly [number, number, number]; walkPoint?: readonly [number,number,number] };
// Rectangles follow the supplied SVG transformed by x=(svgX-540)*.015,
// z=(svgY-750)*.015. Toilet/patio rectangles precede their enclosing regions.
export const ROOMS: Room[] = [
  { id:"entry",label:"Entrance passage",bounds:[-.495,1.32,4.38,8.52],anchor:[.4,0,6] },
  { id:"board",label:"Boardroom",bounds:[-6.75,-.495,4.38,9],anchor:[-5.52,0,6.54] },
  { id:"class-02",label:"Classroom 2",bounds:[1.32,6.75,4.65,8.385],anchor:[5.25,0,7.245] },
  { id:"reception",label:"Reception",bounds:[-6.75,1.32,1.305,4.38],anchor:[-2.925,0,2.76] },
  { id:"class-01",label:"Classroom 1",bounds:[1.32,6.75,1.305,4.65],anchor:[4.53,0,4.11],walkPoint:[1.85,0,3.85] },
  { id:"ladies",label:"Ladies’ room",bounds:[-6.75,-2.31,-2.655,-.577],anchor:[-4.635,.006,-1.68] },
  { id:"gents",label:"Gents’ room",bounds:[-6.75,-1.41,-.577,1.305],anchor:[-4.38,.006,.405] },
  { id:"lobby",label:"Rear lobby",bounds:[-6.75,1.5,-2.655,1.305],anchor:[-.075,.005,-.51] },
  { id:"work",label:"Work space",bounds:[1.5,6.75,-2.655,1.305],anchor:[4.2,0,-.75] },
  { id:"server",label:"Server room",bounds:[-6.75,.15,-8.55,-5.827],anchor:[-3.3,0,-7.155],walkPoint:[-2.1,0,-7.1] },
  { id:"kitchen",label:"Kitchen",bounds:[-6.75,.15,-5.827,-2.655],anchor:[-3.3,0,-4.245] },
  { id:"patio",label:"Patio",bounds:[.15,3.9,-6.045,-2.655],anchor:[2.085,.012,-3.525] },
  { id:"yard",label:"Backyard",bounds:[.15,6.75,-8.55,-2.655],anchor:[4.86,-.06,-6.78] },
];
export function roomAt(x: number, z: number) {
  return ROOMS.find(({bounds:[x0,x1,z0,z1]}) => x>=x0 && x<=x1 && z>=z0 && z<=z1);
}
