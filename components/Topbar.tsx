import { Search, Leaf } from "lucide-react";
export default function Topbar({title,subtitle}:{title:string;subtitle:string}) {
 return <header className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-6 sm:flex-row sm:items-center">
   <div className="pl-12 md:pl-0"><p className="mb-1 text-xs font-semibold uppercase tracking-[.16em] text-emerald-700">BeeGuard / Workspace</p><h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1><p className="mt-1 text-sm text-slate-500">{subtitle}</p></div>
   <div className="flex items-center gap-3"><div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-400 sm:flex"><Search size={14}/> Search workspace</div><div className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf text-forest"><Leaf size={17}/></div></div>
 </header>;
}