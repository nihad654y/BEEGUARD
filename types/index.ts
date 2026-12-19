export type HiveStatus = "Healthy" | "Needs attention" | "Critical";
export type Hive = {
  id: string;
  name: string;
  location: string;
  queen: string;
  bees: number;
  status: HiveStatus;
  temperature: number;
  humidity: number;
  weight: number;
  activity: number;
  updatedAt: string;
};
export type Alert = {
  id: string;
  hiveId: string;
  hiveName: string;
  title: string;
  detail: string;
  severity: "Info" | "Warning" | "Critical";
  time: string;
  resolved: boolean;
};