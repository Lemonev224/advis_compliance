import { NextResponse, after, type NextRequest } from "next/server";
import { flushServerLogs, serverLog } from "@/lib/posthog-logs";
import { DEFAULT_DEMO_CODE, DEMO_COOKIE, DEMO_DAYS } from "@/compliance/lib/demo";

// Checks the Advisorly demo access code and lets the visitor into /compliance-demo.
// The demo only ever shows sample data. Set ADVISORLY_DEMO_CODE in your hosting settings to choose the code.
export async function POST(request: NextRequest) {
  const expected = process.env.ADVISORLY_DEMO_CODE?.trim() || DEFAULT_DEMO_CODE;
  const body = (await request.json().catch(() => ({}))) as { code?: string };
  const code = (body.code ?? "").trim();

  // A short pause makes guessing codes slow.
  await new Promise((r) => setTimeout(r, 400));
  if (code.toLowerCase() !== expected.toLowerCase()) {
    serverLog("warn", "Demo access code rejected", { demo: "compliance", route: "/api/compliance-demo" });
    after(flushServerLogs);
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  serverLog("info", "Demo access granted", { demo: "compliance", route: "/api/compliance-demo" });
  after(flushServerLogs);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(DEMO_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DEMO_DAYS * 24 * 60 * 60,
  });
  return res;
}

// Leaves the demo.
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(DEMO_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
