import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { HiveProvider } from "@/context/HiveContext";
export const metadata:Metadata={title:"BeeGuard | Hive Intelligence",description:"Smart health monitoring dashboard for bee colonies."};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><HiveProvider><Sidebar/><main className="min-h-screen px-5 py-7 md:ml-64 md:px-10 md:py-9"><div className="mx-auto max-w-7xl">{children}</div></main></HiveProvider></body></html>;
}