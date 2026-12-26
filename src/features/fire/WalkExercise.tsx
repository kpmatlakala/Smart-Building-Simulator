"use client";
import { advance,devices,nextAction,start,trigger } from "./scenario";
import { useFireSession } from "./session";
export default function WalkExercise(){
  const {selected,select,state,update}=useFireSession();
  const stage=state.stages[selected.id],next=nextAction(selected,stage),last=state.events.at(-1);
  return <div>
    <p>Fictional training equipment and zones. No real installation or compliance claim.</p>
    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:18}} aria-label="Accessible device list">
      {devices.map(device=><button key={device.id} aria-pressed={selected===device} onClick={()=>select(device)}>{device.id} · {device.room} · {state.stages[device.id]}</button>)}
    </div>
    <h3>{selected.id} · {selected.kind}</h3>
    <p>{selected.zone} · {selected.signal} · {stage}</p>
    <p>{next?"Next step: "+next:"Device restored."}</p>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
      {([trigger(selected),"Acknowledge","Clear input","Reset panel"] as const).map(action=><button key={action} disabled={!next} onClick={()=>update(old=>advance(old,{id:selected.id,action}))}>{action}</button>)}
    </div>
    <p role="status">{devices.every(device=>state.stages[device.id]==="Restored")?"Exercise complete":last?.message??"Ready for a simulated input."}</p>
    <details><summary>Event log ({state.events.length})</summary><ol>{state.events.map((event,index)=><li key={index}>{event.id} · {event.action} — {event.message}</li>)}</ol></details>
    <button onClick={()=>update(start())}>Restart exercise</button>
  </div>;
}
