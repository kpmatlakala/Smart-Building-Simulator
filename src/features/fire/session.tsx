"use client";
import { createContext, useContext, useState, type ReactNode, type Dispatch, type SetStateAction } from "react";
import { devices,start,type Device,type State } from "./scenario";
type Session={selected:Device;select:Dispatch<SetStateAction<Device>>;state:State;update:Dispatch<SetStateAction<State>>};
const Context=createContext<Session|null>(null);
export function FireSessionProvider({children}:{children:ReactNode}){
  const [selected,select]=useState<Device>(devices[0]),[state,update]=useState(start);
  return <Context.Provider value={{selected,select,state,update}}>{children}</Context.Provider>;
}
export function useFireSession(){const value=useContext(Context);if(!value)throw new Error("Fire session provider missing");return value;}
