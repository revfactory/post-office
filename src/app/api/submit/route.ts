import { NextResponse } from "next/server";
import { CertifiedMailForm, SubmissionResult } from "@/types";
import { calculateFee } from "@/lib/fee";
import { sendCertifiedMail } from "@/lib/postplus";
import { generateCertifiedMailPdf } from "@/lib/pdf-generator";
import { format, addDays } from "date-fns";
import { ko } from "date-fns/locale";

const SERVICE_MODE = process.env.SERVICE_MODE || "demo";

export async function POST(request: Request) {
  const body: CertifiedMailForm = await request.json();
  const now = new Date();
  const dateStr = format(now, "yyyy년 M월 d일", { locale: ko });
  const fee = calculateFee(body.content.length, body.copies);

  // ── 실제 발송 모드 ──
  if (SERVICE_MODE === "live") {
    try {
      // 1. PDF 문서 생성
      const pdfBuffer = generateCertifiedMailPdf(body, dateStr);

      // 2. PostPlus API로 실제 발송
      const postplusResult = await sendCertifiedMail(body, pdfBuffer);

      if (postplusResult.resultCode !== "00") {
        return NextResponse.json(
          {
            error: true,
            message: `발송 실패: ${postplusResult.resultMessage}`,
            code: postplusResult.resultCode,
          },
          { status: 400 }
        );
      }

      const result: SubmissionResult = {
        id: postplusResult.inputCode || `CM-${format(now, "yyyyMMdd")}-LIVE`,
        trackingNumber:
          postplusResult.data?.trackingNumber || "발급 대기중",
        status: "접수완료",
        submittedAt: format(now, "yyyy-MM-dd HH:mm:ss", { locale: ko }),
        estimatedDelivery: format(addDays(now, 2), "yyyy-MM-dd (EEEE)", {
          locale: ko,
        }),
        fee,
        mode: "live",
      };

      return NextResponse.json(result);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "알 수 없는 오류";
      return NextResponse.json(
        { error: true, message: `발송 오류: ${message}` },
        { status: 500 }
      );
    }
  }

  // ── 데모 모드 ──
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const result: SubmissionResult = {
    id: `CM-${format(now, "yyyyMMdd")}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    trackingNumber: generateDemoTrackingNumber(),
    status: "접수완료",
    submittedAt: format(now, "yyyy-MM-dd HH:mm:ss", { locale: ko }),
    estimatedDelivery: format(addDays(now, 2), "yyyy-MM-dd (EEEE)", {
      locale: ko,
    }),
    fee,
    mode: "demo",
  };

  return NextResponse.json(result);
}

function generateDemoTrackingNumber(): string {
  const digits = Array.from({ length: 13 }, () =>
    Math.floor(Math.random() * 10)
  ).join("");
  return digits;
}
