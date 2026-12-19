import { Alert, Hive } from "@/types";

export const initialHives: Hive[] = [
  { id:"BG-001", name:"Meadow Hive 01", location:"North apiary", queen:"2025", bees:42000, status:"Healthy", temperature:34.8, humidity:61, weight:38.4, activity:86, updatedAt:"Just now" },
  { id:"BG-002", name:"Orchard Hive 02", location:"Orchard apiary", queen:"2024", bees:36000, status:"Needs attention", temperature:36.9, humidity:72, weight:31.2, activity:58, updatedAt:"2 min ago" },
  { id:"BG-003", name:"Garden Hive 03", location:"South apiary", queen:"2025", bees:39000, status:"Healthy", temperature:35.1, humidity:59, weight:35.7, activity:91, updatedAt:"4 min ago" },
  { id:"BG-004", name:"Field Hive 04", location:"East apiary", queen:"2023", bees:28000, status:"Critical", temperature:38.2, humidity:79, weight:24.8, activity:32, updatedAt:"6 min ago" }
];

export const initialAlerts: Alert[] = [
  { id:"AL-101", hiveId:"BG-004", hiveName:"Field Hive 04", title:"Temperature above normal range", detail:"Current reading is 38.2°C. Check ventilation and verify the sensor.", severity:"Critical", time:"12 min ago", resolved:false },
  { id:"AL-102", hiveId:"BG-002", hiveName:"Orchard Hive 02", title:"Humidity is elevated", detail:"Humidity has reached 72%. Inspect for excess moisture.", severity:"Warning", time:"28 min ago", resolved:false },
  { id:"AL-103", hiveId:"BG-001", hiveName:"Meadow Hive 01", title:"Routine inspection due", detail:"A routine visual inspection is due this week.", severity:"Info", time:"Yesterday", resolved:true }
];