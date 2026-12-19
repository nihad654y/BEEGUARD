import Link from "next/link";
import { ArrowUpRight, Thermometer, Droplets, Weight, Activity } from "lucide-react";
import { Hive } from "@/types";
import StatusBadge from "./StatusBadge";
export default function HiveCard({hive}:{hive:Hive}) {
 return <Link href={`/hives/${hive.id}`} className="panel block p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
  <div className="mb-4 flex items-start justify-between"><div><p className="text-xs font-semibold text-slate-400">{hive.id}</p><h3 className="mt-1 font-bold text-slate-800">{hive.name}</h3><p className="mt-1 text-xs text-slate-400">{hive.location}</p></div><ArrowUpRight size={17} className="text-slate-400"/></div>
  <StatusBadge status={hive.status}/>
  <div className="mt-5 grid grid-cols-2 gap-4 text-xs"><div className="flex items-center gap-2 text-slate-500"><Thermometer size={15}/> {hive.temperature}°C</div><div className="flex items-center gap-2 text-slate-500"><Droplets size={15}/> {hive.humidity}%</div><div className="flex items-center gap-2 text-slate-500"><Weight size={15}/> {hive.weight} kg</div><div className="flex items-center gap-2 text-slate-500"><Activity size={15}/> {hive.activity}% activity</div></div>
 </Link>;
}