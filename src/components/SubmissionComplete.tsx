"use client";

import { SubmissionResult } from "@/types";
import { formatCurrency } from "@/lib/fee";
import { CheckCircle, Copy, RotateCcw, Package, ExternalLink } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

interface SubmissionCompleteProps {
  result: SubmissionResult;
  onReset: () => void;
}

export default function SubmissionComplete({
  result,
  onReset,
}: SubmissionCompleteProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyTracking = () => {
    navigator.clipboard.writeText(result.trackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isDemo = result.mode === "demo";

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle size={48} className="text-green-600" />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          내용증명 등기 발송 {isDemo ? "접수 (데모)" : "완료"}
        </h2>
        <p className="text-muted">
          {isDemo
            ? "데모 모드로 실행되었습니다. 실제 발송은 이루어지지 않았습니다."
            : "내용증명 등기가 성공적으로 접수되었습니다."}
        </p>
      </div>

      {isDemo && (
        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4 max-w-md mx-auto text-left">
          <p className="text-sm text-yellow-800 font-medium mb-2">
            실제 발송을 위해 필요한 설정:
          </p>
          <ol className="text-xs text-yellow-700 space-y-1 list-decimal list-inside">
            <li>
              PostPlus API 키 발급 (
              <span className="font-mono">postplus.co.kr</span>, 1577-8114)
            </li>
            <li>
              공공데이터포털 API 키 발급 (
              <span className="font-mono">data.go.kr</span>)
            </li>
            <li>
              도로명주소 API 키 발급 (
              <span className="font-mono">business.juso.go.kr</span>)
            </li>
            <li>
              <span className="font-mono">.env.local</span>에 키 입력 후{" "}
              <span className="font-mono">SERVICE_MODE=live</span> 설정
            </li>
          </ol>
        </div>
      )}

      <div className="bg-white rounded-lg border border-border p-6 text-left space-y-4 max-w-md mx-auto">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted">접수번호</span>
          <span className="font-mono font-bold">{result.id}</span>
        </div>
        <div className="border-t border-border" />

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted">등기번호</span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-primary">
              {result.trackingNumber}
            </span>
            <button
              onClick={handleCopyTracking}
              className="p-1 hover:bg-gray-100 rounded"
              title="복사"
            >
              <Copy size={14} className="text-muted" />
            </button>
          </div>
        </div>
        {copied && (
          <p className="text-xs text-green-600 text-right">
            등기번호가 복사되었습니다
          </p>
        )}
        <div className="border-t border-border" />

        <div className="flex justify-between">
          <span className="text-sm text-muted">접수상태</span>
          <span className="text-sm font-medium bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
            {result.status}
          </span>
        </div>
        <div className="border-t border-border" />

        <div className="flex justify-between">
          <span className="text-sm text-muted">발송모드</span>
          <span
            className={`text-sm font-medium px-2 py-0.5 rounded ${
              isDemo
                ? "bg-yellow-100 text-yellow-800"
                : "bg-green-100 text-green-800"
            }`}
          >
            {isDemo ? "데모" : "실제 발송"}
          </span>
        </div>
        <div className="border-t border-border" />

        <div className="flex justify-between">
          <span className="text-sm text-muted">접수일시</span>
          <span className="text-sm font-medium">{result.submittedAt}</span>
        </div>
        <div className="border-t border-border" />

        <div className="flex justify-between">
          <span className="text-sm text-muted">예상 배달일</span>
          <span className="text-sm font-medium">{result.estimatedDelivery}</span>
        </div>
        <div className="border-t border-border" />

        <div className="flex justify-between">
          <span className="text-sm text-muted">결제 금액</span>
          <span className="text-sm font-bold text-primary">
            {formatCurrency(result.fee)}
          </span>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
        <p className="text-sm text-blue-800">
          등기번호로 배송 상태를 추적할 수 있습니다.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href={`/tracking?number=${result.trackingNumber}`}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-blue-50 transition-colors"
        >
          <Package size={16} />
          배송 추적 조회
        </Link>
        <a
          href={`https://service.epost.go.kr/trace.RetrieveDomRi498.postal?sid1=${result.trackingNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border text-muted rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          <ExternalLink size={16} />
          우체국 사이트에서 조회
        </a>
      </div>

      <button
        onClick={onReset}
        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
      >
        <RotateCcw size={16} />
        새 내용증명 작성
      </button>
    </div>
  );
}
