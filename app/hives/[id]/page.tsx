 "use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Activity, Droplets, Thermometer, Weight } from "lucide-react";
import Topbar from "@/components/Topbar";
import StatusBadge from "@/components/StatusBadge";
import { useHives } from "@/context/HiveContext";
export default function HiveDetail() {
 const params=useParams<{id:string}>(); const {hives}=useHives(); const hive=hives.find(h=>h.id===params.id);
 if(!hive)return <><Topbar title="Hive not found" subtitle="This colony may have been removed."/><Link className="btn-light" href="/hives"><ArrowLeft size={16}/> Back to hives</Link></>;
 const metrics=[["Temperature",`${hive.temperature} °C`,Thermometer],["Humidity",`${hive.humidity}%`,Droplets],["Weight",`${hive.weight} kg`,Weight],["Bee activity",`${hive.activity}%`,Activity]] as const;
 return <><Topbar title={hive.name} subtitle={`${hive.id} · ${hive.location}`}/><Link href="/hives" className="mb-5 inline-flex items-center gap-2 text-sm text-emerald-800"><ArrowLeft size={15}/> All hives</Link><div className="panel p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-slate-400">Colony status</p><h2 className="mt-1 text-2xl font-bold">{hive.name}</h2></div><StatusBadge status={hive.status}/></div><div className="mt-7 grid gap-4 sm:grid-cols-2">{metrics.map(([label,value,Icon])=><div key={label} className="rounded-xl bg-cream p-5"><Icon className="mb-3 text-emerald-800" size={20}/><p className="text-xs text-slate-500">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>)}</div><p className="mt-6 text-xs text-slate-400">All readings on this prototype are simulated, not connected to physical hive sensors.</p></div></>;
}