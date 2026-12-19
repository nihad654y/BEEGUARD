import { ReactNode } from "react";
export default function StatCard({label,value,caption,icon}:{label:string;value:string;caption:string;icon:ReactNode}) {
 return <div className="panel p-5"><div className="mb-5 flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{label}</p><span className="rounded-xl bg-leaf p-2 text-forest">{icon}</span></div><p className="text-3xl font-bold tracking-tight text-slate-900">{value}</p><p className="mt-2 text-xs text-slate-400">{caption}</p></div>;
}