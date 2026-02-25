import { NextResponse } from "next/server";
import {
  trackRegisteredMail,
  createDemoTrackingResult,
} from "@/lib/tracking";

const SERVICE_MODE = process.env.SERVICE_MODE || "demo";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const trackingNumber = searchParams.get("number") || "";

  if (!trackingNumber) {
    return NextResponse.json(
      { error: "등기번호를 입력해주세요." },
      { status: 400 }
    );
  }

  if (!/^\d{13}$/.test(trackingNumber)) {
    return NextResponse.json(
      { error: "등기번호는 13자리 숫자여야 합니다." },
      { status: 400 }
    );
  }

  // 실제 API 연동
  if (SERVICE_MODE === "live" && process.env.DATA_GO_KR_API_KEY) {
    try {
      const result = await trackRegisteredMail(trackingNumber);
      if (!result) {
        return NextResponse.json(
          { error: "해당 등기번호의 조회 결과가 없습니다." },
          { status: 404 }
        );
      }
      return NextResponse.json(result);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "추적 조회 실패";
      return NextResponse.json({ error: message }, { status: 500 });
    }
  }

  // 데모 모드
  const demoResult = createDemoTrackingResult(trackingNumber);
  return NextResponse.json({ ...demoResult, mode: "demo" });
}
