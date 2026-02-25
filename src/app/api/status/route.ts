import { NextResponse } from "next/server";
import { checkPostPlusStatus } from "@/lib/postplus";

const SERVICE_MODE = process.env.SERVICE_MODE || "demo";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const inputCode = searchParams.get("code") || "";

  if (!inputCode) {
    return NextResponse.json(
      { error: "접수코드를 입력해주세요." },
      { status: 400 }
    );
  }

  // 실제 API 연동
  if (SERVICE_MODE === "live" && process.env.POSTPLUS_API_KEY) {
    try {
      const result = await checkPostPlusStatus(inputCode);
      return NextResponse.json(result);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "상태 조회 실패";
      return NextResponse.json({ error: message }, { status: 500 });
    }
  }

  // 데모 모드
  return NextResponse.json({
    resultCode: "00",
    resultMessage: "정상",
    inputCode,
    data: {
      status: "PROCESSING",
      statusDescription: "내용증명 인쇄 및 발송 준비중",
    },
    mode: "demo",
  });
}
