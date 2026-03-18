import { db } from "@/config/db";
import { PlansTable } from "@/config/schema";
import { NextResponse } from "next/server";

export async function GET() {
  const plans = await db.select().from(PlansTable);
  return NextResponse.json(plans);
}
