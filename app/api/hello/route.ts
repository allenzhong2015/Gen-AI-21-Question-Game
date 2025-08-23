// // app/api/hello/route.ts
// export async function GET() {
//   return Response.json({ message: "Hello World" });
// }

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

type HelloResponse = {
  message: string
}

export async function GET(_req: NextRequest) {
  const payload: HelloResponse = { message: "Hello World" };

  // enforces at compile time that payload matches the type
  return NextResponse.json<HelloResponse>(payload, { status: 200 });
}
