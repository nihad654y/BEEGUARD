"use client";
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { initialAlerts, initialHives } from "@/data/demo";
import { Alert, Hive } from "@/types";

type HiveContextType = {
  hives: Hive[]; alerts: Alert[];
  addHive: (hive: Omit<Hive,"id"|"updatedAt">) => void;
  updateHive: (hive: Hive) => void;
  deleteHive: (id: string) => void;
  resolveAlert: (id: string) => void;
};
const HiveContext = createContext<HiveContextType | undefined>(undefined);

export function HiveProvider({children}:{children:ReactNode}) {
  const [hives,setHives] = useState<Hive[]>(initialHives);
  const [alerts,setAlerts] = useState<Alert[]>(initialAlerts);
  const [ready,setReady] = useState(false);

  useEffect(() => {
    try {
      const savedHives = localStorage.getItem("beeguard-hives");
      const savedAlerts = localStorage.getItem("beeguard-alerts");
      if (savedHives) setHives(JSON.parse(savedHives));
      if (savedAlerts) setAlerts(JSON.parse(savedAlerts));
    } catch { /* use demo data if browser storage is unavailable */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      localStorage.setItem("beeguard-hives",JSON.stringify(hives));
      localStorage.setItem("beeguard-alerts",JSON.stringify(alerts));
    }
  },[hives,alerts,ready]);

  const value = useMemo(() => ({
    hives, alerts,
    addHive: (data:Omit<Hive,"id"|"updatedAt">) => setHives(prev => [...prev,{...data,id:`BG-${String(Date.now()).slice(-5)}`,updatedAt:"Just added"}]),
    updateHive: (hive:Hive) => setHives(prev => prev.map(h => h.id===hive.id?hive:h)),
    deleteHive: (id:string) => setHives(prev => prev.filter(h => h.id!==id)),
    resolveAlert: (id:string) => setAlerts(prev => prev.map(a => a.id===id?{...a,resolved:true}:a))
  }),[hives,alerts]);
  return <HiveContext.Provider value={value}>{children}</HiveContext.Provider>;
}
export function useHives() {
  const ctx = useContext(HiveContext);
  if (!ctx) throw new Error("useHives must be used inside HiveProvider");
  return ctx;
}