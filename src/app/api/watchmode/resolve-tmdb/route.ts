import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  void req;
  return NextResponse.json(
    { error: "deprecated", message: "This endpoint is disabled." },
    { status: 410 }
  );
}
