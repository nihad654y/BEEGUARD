"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Topbar from "@/components/Topbar";
import HiveCard from "@/components/HiveCard";
import { useHives } from "@/context/HiveContext";
import { HiveStatus } from "@/types";
export default function HivesPage() {
 const {hives,addHive,deleteHive}=useHives(); const [show,setShow]=useState(false);
 const [name,setName]=useState(""); const [location,setLocation]=useState("");
 function submit(e:React.FormEvent){e.preventDefault(); if(!name.trim()||!location.trim())return; addHive({name:name.trim(),location:location.trim(),queen:"Not recorded",bees:30000,status:"Healthy",temperature:35,humidity:60,weight:30,activity:75});setName("");setLocation("");setShow(false);}
 return <><Topbar title="Hive management" subtitle="Create, view and manage your registered colonies."/>
 <div className="mb-5 flex justify-end"><button className="btn" onClick={()=>setShow(!show)}><Plus size={16}/> Add hive</button></div>
 {show&&<form onSubmit={submit} className="panel mb-6 grid gap-3 p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end"><label className="text-xs font-semibold text-slate-500">Hive name<input className="input mt-2" value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Riverside Hive 05" required/></label><label className="text-xs font-semibold text-slate-500">Location<input className="input mt-2" value={location} onChange={e=>setLocation(e.target.value)} placeholder="e.g. West apiary" required/></label><button className="btn" type="submit">Save hive</button></form>}
 <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{hives.map(h=><div key={h.id} className="relative"><HiveCard hive={h}/><button title="Delete hive" onClick={()=>{if(confirm(`Delete ${h.name}?`))deleteHive(h.id)}} className="absolute right-12 top-5 rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={15}/></button></div>)}</div>
 </>;
}