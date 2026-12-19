import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
export async function POST(request:Request){
 try{
  const {hive}=await request.json();
  if(!hive||typeof hive.temperature!=="number"||typeof hive.humidity!=="number")return NextResponse.json({error:"Valid hive readings are required."},{status:400});
  const key=process.env.GEMINI_API_KEY;
  if(!key){
   const notes:string[]=[];
   if(hive.temperature>36.5)notes.push("Temperature is elevated. Check shade, ventilation, crowding and sensor placement.");
   else if(hive.temperature<32)notes.push("Temperature is lower than the typical brood-area range. Verify the sensor and inspect colony strength.");
   else notes.push("Temperature is within the broad expected range in this sample.");
   if(hive.humidity>70)notes.push("Humidity is high. Check moisture, drainage and hive ventilation.");
   if(hive.activity<45)notes.push("Bee activity is relatively low. Consider weather, time of day, forage availability and colony condition.");
   if(hive.weight<27)notes.push("Recorded hive weight is relatively low. Check stores and compare against previous measurements.");
   return NextResponse.json({analysis:`Demo analysis for ${hive.name}\\n\\n${notes.join("\\n\\n")}\\n\\nRecommended next step: verify readings with a calibrated sensor, compare trends over several days, and perform a careful visual inspection. Sensor readings alone cannot confirm Varroa mites, foulbrood or another disease.`});
  }
  const genAI=new GoogleGenerativeAI(key);
  const model=genAI.getGenerativeModel({model:"gemini-3.8-flash"});
  const prompt=`You are an educational beekeeping monitoring assistant. Review these sample hive readings: ${JSON.stringify(hive)}. Give a cautious concise interpretation, list possible environmental concerns and practical checks. Do not diagnose diseases or claim that sensor data detects Varroa or foulbrood. State that a beekeeper must verify readings and inspect the colony.`;
  const response=await model.generateContent(prompt);
  return NextResponse.json({analysis:response.response.text()});
 }catch(error){console.error(error);return NextResponse.json({error:"Could not analyze the readings. Check the API key and try again."},{status:500});}
}