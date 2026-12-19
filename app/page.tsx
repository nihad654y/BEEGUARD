"use client";
import { Activity, AlertTriangle, Bug, House, ThermometerSun } from "lucide-react";
import Topbar from "@/components/Topbar";
import StatCard from "@/components/StatCard";
import HiveCard from "@/components/HiveCard";
import StatusBadge from "@/components/StatusBadge";
import { useHives } from "@/context/HiveContext";
export default function Dashboard() {
 const {hives,alerts}=useHives(); const healthy=hives.filter(h=>h.status==="Healthy").length; const attention=hives.filter(h=>h.status!=="Healthy").length;
 return <><Topbar title="Colony overview" subtitle="A quick view of your apiary's health and activity."/>
 <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
  <StatCard label="Registered hives" value={String(hives.length)} caption="Colonies in your workspace" icon={<House size={18}/>}/>
  <StatCard label="Healthy colonies" value={String(healthy)} caption="Currently marked healthy" icon={<Activity size={18}/>}/>
  <StatCard label="Need attention" value={String(attention)} caption="Review their latest readings" icon={<AlertTriangle size={18}/>}/>
  <StatCard label="Open alerts" value={String(alerts.filter(a=>!a.resolved).length)} caption="Unresolved notifications" icon={<Bug size={18}/>}/>
 </div>
 <div className="mb-4 flex items-end justify-between"><div><h2 className="text-lg font-bold text-slate-800">Your colonies</h2><p className="mt-1 text-sm text-slate-500">Select a hive to view its details.</p></div><span className="text-xs text-slate-400">Demo telemetry · illustrative only</span></div>
 <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{hives.map(h=><HiveCard key={h.id} hive={h}/>)}</div>
 <section className="panel mt-8 p-5"><div className="mb-4 flex items-center justify-between"><div><h2 className="font-bold text-slate-800">Recent alerts</h2><p className="text-xs text-slate-400">Items requiring a beekeeper's review</p></div><ThermometerSun className="text-emerald-700"/></div>
 {alerts.slice(0,3).map(a=><div key={a.id} className="flex flex-col gap-2 border-t border-slate-100 py-3 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm font-semibold text-slate-700">{a.title}</p><p className="mt-1 text-xs text-slate-400">{a.hiveName} · {a.time}</p></div><StatusBadge status={a.severity}/></div>)}
 </section></>;
}