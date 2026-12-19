import { HiveStatus } from "@/types";
export default function StatusBadge({status}:{status:HiveStatus|"Info"|"Warning"|"Critical"}) {
 const styles:Record<string,string>={Healthy:"bg-emerald-50 text-emerald-700", "Needs attention":"bg-amber-50 text-amber-700",Critical:"bg-rose-50 text-rose-700",Info:"bg-sky-50 text-sky-700",Warning:"bg-amber-50 text-amber-700"};
 return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[status]}`}>{status}</span>;
}