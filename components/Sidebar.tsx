"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Bell, BrainCircuit, FileBarChart, Hexagon, LayoutDashboard, Menu, X, House } from "lucide-react";
import { useState } from "react";
const links = [
  {href:"/",label:"Overview",icon:LayoutDashboard},
  {href:"/hives",label:"Hive management",icon:House},
  {href:"/monitoring",label:"Live monitoring",icon:Activity},
  {href:"/ai-insights",label:"AI health analyzer",icon:BrainCircuit},
  {href:"/alerts",label:"Alerts",icon:Bell},
  {href:"/reports",label:"Reports",icon:FileBarChart}
];
export default function Sidebar() {
  const path=usePathname(); const [open,setOpen]=useState(false);
  return <>
    <button className="fixed left-4 top-4 z-50 rounded-xl border bg-white p-2 shadow md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X size={20}/>:<Menu size={20}/>}</button>
    {open && <div className="fixed inset-0 z-30 bg-black/30 md:hidden" onClick={()=>setOpen(false)}/>}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-emerald-950/5 bg-white px-5 py-7 transition-transform md:translate-x-0 ${open?"translate-x-0":"-translate-x-full"}`}>
      <Link href="/" className="mb-10 flex items-center gap-3 px-2" onClick={()=>setOpen(false)}>
        <span className="rounded-xl bg-forest p-2 text-white"><Hexagon size={23}/></span>
        <span><strong className="block text-xl tracking-tight text-forest">BeeGuard</strong><small className="text-xs text-slate-400">Hive intelligence</small></span>
      </Link>
      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Workspace</p>
      <nav className="space-y-1">{links.map(({href,label,icon:Icon})=>{
        const active=path===href || (href!=="/" && path.startsWith(href));
        return <Link key={href} href={href} onClick={()=>setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${active?"bg-leaf text-forest":"text-slate-500 hover:bg-slate-50 hover:text-forest"}`}><Icon size={18}/>{label}</Link>
      })}</nav>
      <div className="mt-auto rounded-2xl bg-cream p-4"><div className="mb-2 flex items-center gap-2 text-forest"><span className="h-2 w-2 rounded-full bg-emerald-500"/><span className="text-xs font-semibold">Demo environment</span></div><p className="text-xs leading-5 text-slate-500">Sensor readings are simulated for this project prototype.</p></div>
    </aside>
  </>;
}