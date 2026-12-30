import { test,expect,type Page } from "@playwright/test";
import { mkdir,writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { parseEnvironment } from "../../src/features/simulator/config";
import { ROOMS } from "../../src/features/environment/rooms";
import { route } from "../navigation";

const config=parseEnvironment(JSON.parse(readFileSync("public/simulator/tdsa.json","utf8")));
const evidence="Docs/evidence/phase-2b";
async function enter(page:Page,avatar="Male avatar"){
  await page.goto("/simulator");
  await page.getByRole("button",{name:new RegExp(avatar)}).click();
  await expect(page.getByTestId("character-preview")).toHaveAttribute("data-ready","true",{timeout:45000});
  await page.getByRole("button",{name:/Enter TDSA building/}).click();
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-grounded","true",{timeout:45000});
}
async function pose(page:Page):Promise<readonly[number,number]>{
  return page.getByTestId("telemetry").evaluate(element=>[Number(element.getAttribute("data-x")),Number(element.getAttribute("data-z"))] as const);
}
async function shot(page:Page,name:string){await mkdir(evidence,{recursive:true});await page.screenshot({path:evidence+"/"+name+".png"});}
async function axisTo(page:Page,axis:0|1,goal:number){
  const deadline=Date.now()+30000;
  await page.getByTestId("scene").focus();
  while(Date.now()<deadline){
    const before=(await pose(page))[axis],difference=goal-before;
    if(Math.abs(difference)<.055)return;
    const key=axis===0?(difference>0?"KeyD":"KeyA"):(difference>0?"KeyS":"KeyW");
    await page.keyboard.down(key);
    try {
      if(Math.abs(difference)>.48){
        await expect.poll(async()=>Math.abs(goal-(await pose(page))[axis]),{timeout:15000,intervals:[30,60]}).toBeLessThan(.45);
      } else await page.waitForTimeout(Math.abs(difference)>.16?90:45);
    } finally {await page.keyboard.up(key);}
    await page.waitForTimeout(220);
    const after=(await pose(page))[axis];
    if(Math.abs(after-before)<.002 && Math.abs(difference)>.1 && Date.now()>deadline-10000)throw new Error("Movement blocked near "+await pose(page));
  }
  throw new Error("Could not reach axis "+axis+"="+goal+" from "+await pose(page));
}
async function walkTo(page:Page,point:readonly[number,number]){
  const start=await pose(page);
  const waypoints=route(config,start,point);
  for(const waypoint of waypoints.slice(1)){
    const current=await pose(page);
    if(Math.abs(waypoint[0]-current[0])>.06)await axisTo(page,0,waypoint[0]);
    if(Math.abs(waypoint[1]-current[1])>.06)await axisTo(page,1,waypoint[1]);
  }
}
test("actual male and female characters preview and enter the primary TDSA model",async({page},info)=>{
  await page.goto("/simulator");
  await expect(page.getByTestId("character-preview")).toHaveAttribute("data-ready","true",{timeout:45000});
  if(info.project.name==="desktop-chromium"){await shot(page,"welcome");await shot(page,"character-selection");}
  await page.getByRole("button",{name:/Enter TDSA building/}).click();
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-character","male",{timeout:45000});
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-grounded","true",{timeout:45000});
  await expect(page.getByTestId("current-location")).toHaveText("Main entrance");
  if(info.project.name==="desktop-chromium"){await shot(page,"male-character");await shot(page,"main-entrance");}
  await page.getByRole("button",{name:"Pause",exact:true}).click();
  await page.getByRole("button",{name:"Choose another character"}).click();
  await page.getByRole("button",{name:/Female avatar/}).click();
  await expect(page.getByTestId("character-preview")).toHaveAttribute("data-ready","true",{timeout:45000});
  await page.getByRole("button",{name:/Enter TDSA building/}).click();
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-character","female",{timeout:45000});
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-grounded","true",{timeout:45000});
  await shot(page,info.project.name==="desktop-chromium"?"female-character":"mobile-interface");
  await page.waitForTimeout(8000); // Let adaptive quality settle before the short sample.
  const timing=await page.evaluate(()=>new Promise<{fps:number;seconds:number}>(resolve=>{
    let frames=0;const start=performance.now();
    function sample(now:number){frames++;if(now-start>=5000)resolve({fps:frames*1000/(now-start),seconds:(now-start)/1000});else requestAnimationFrame(sample);}
    requestAnimationFrame(sample);
  }));
  const metrics={project:info.project.name,browser:page.context().browser()?.version(),viewport:page.viewportSize(),timing,renderScale:await page.getByTestId("telemetry").getAttribute("data-scale"),shadows:await page.getByTestId("telemetry").getAttribute("data-shadows"),renderer:"Chromium SwiftShader software rendering; not a physical device benchmark",drawCalls:await page.getByTestId("telemetry").getAttribute("data-calls"),triangles:await page.getByTestId("telemetry").getAttribute("data-triangles")};
  await writeFile(evidence+"/"+info.project.name+"-metrics.json",JSON.stringify(metrics,null,2)+"\n");
});
test("walk the source floor plan and interact with the existing fire exercises",async({page},info)=>{
  test.skip(info.project.name!=="desktop-chromium","Full traversal on desktop; dedicated touch movement checks cover touch controls.");
  test.setTimeout(720000);
  await enter(page);
  const order=["entry","board","class-02","reception","class-01","lobby","ladies","gents","work","kitchen","server","patio","yard"];
  for(const id of order){
    const room=ROOMS.find(room=>room.id===id)!,point=room.walkPoint??room.anchor;
    await walkTo(page,[point[0],point[2]]);
    await expect(page.getByTestId("current-location")).toHaveText(room.label);
    await shot(page,id);
    if(id==="reception"||id==="server"){
      const device=id==="reception"?"MCP-01":"SD-02";
      await expect(page.getByTestId("telemetry")).toHaveAttribute("data-interaction",device);
      await page.getByTestId("scene").focus();await page.keyboard.press("KeyE");
      const dialog=page.getByRole("dialog",{name:"Fire training exercise"});
      await expect(dialog).toBeVisible();
      for(const action of [id==="reception"?"Trigger alarm":"Inject fault","Acknowledge","Clear input","Reset panel"])await dialog.getByRole("button",{name:action,exact:true}).click();
      if(id==="server")await expect(dialog.getByRole("status")).toHaveText("Exercise complete");
      await shot(page,id==="reception"?"equipment-interaction":"fire-complete");
      await dialog.getByRole("button",{name:"Return to exploration"}).click();
    }
  }
  await page.getByRole("button",{name:"Pause",exact:true}).click();
  await page.getByRole("button",{name:"Choose another character"}).click();
  await page.getByRole("link",{name:/Fire alarm exercise/}).click();
  await expect(page.getByText("Exercise complete",{exact:true})).toBeVisible();
});
test("TDSA loading error can retry, and a failed human can use the original fallback",async({page})=>{
  await page.route("**/TDSA_Study_01.glb",route=>route.fulfill({status:503,body:"Unavailable"}),{times:1});
  await page.goto("/simulator");await page.getByRole("button",{name:/Engineer.*Teal/}).click();
  await page.getByRole("button",{name:/Enter TDSA building/}).click();
  await expect(page.getByRole("alert").filter({hasText:"Asset could not be loaded"})).toBeVisible();
  await page.getByRole("button",{name:"Retry scene"}).click();
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-grounded","true",{timeout:45000});
  await page.getByRole("button",{name:"Pause",exact:true}).click();await page.getByRole("button",{name:"Choose another character"}).click();
  await page.route("**/asian_female_animated.glb",route=>route.fulfill({status:503,body:"Unavailable"}));
  await page.getByRole("button",{name:/Female avatar/}).click();
  await page.getByRole("button",{name:/Enter TDSA building/}).click();
  await expect(page.getByRole("alert").filter({hasText:"Asset could not be loaded"})).toBeVisible();
  await page.getByRole("button",{name:"Choose a fallback"}).click();
  await page.getByRole("button",{name:/Enter training hall/}).click();
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-grounded","true");
});
test("TDSA touch input and accessible device panel keep the same session",async({page,context},info)=>{
  test.skip(info.project.name!=="touch-chromium","Touch layout only");
  await enter(page);
  const before=await pose(page),stick=(await page.getByTestId("joystick").boundingBox())!;
  const cdp=await context.newCDPSession(page);
  const point={id:1,x:stick.x+stick.width/2,y:stick.y+stick.height/2};
  await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[point]});
  await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{...point,y:point.y-35}]});
  await expect.poll(async()=>(await pose(page))[1],{timeout:12000}).toBeLessThan(before[1]-.3);
  await cdp.send("Input.dispatchTouchEvent",{type:"touchCancel",touchPoints:[]});
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-animation","Idle");
  await page.getByRole("button",{name:"Device list / exercises"}).click();
  await page.getByRole("button",{name:"Trigger alarm",exact:true}).click();
  await expect(page.getByRole("dialog").getByRole("status")).toContainText("Active");
  await page.getByRole("button",{name:"Return to exploration"}).click();
  await page.getByRole("button",{name:"Device list / exercises"}).click();
  await expect(page.getByRole("dialog").getByRole("button",{name:/MCP-01.*Active/})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
