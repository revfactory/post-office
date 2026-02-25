"use client";

import { CertifiedMailForm } from "@/types";
import { calculateFee, formatCurrency } from "@/lib/fee";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { Eye, Printer, AlertTriangle } from "lucide-react";

interface DocumentPreviewProps {
  formData: CertifiedMailForm;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export default function DocumentPreview({
  formData,
  onSubmit,
  onBack,
  isSubmitting,
}: DocumentPreviewProps) {
  const today = format(new Date(), "yyyy년 M월 d일", { locale: ko });
  const fee = calculateFee(formData.content.length, formData.copies);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
        <Eye size={22} className="text-primary" />
        문서 미리보기
      </h2>

      <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4 flex gap-3">
        <AlertTriangle size={20} className="text-yellow-600 shrink-0 mt-0.5" />
        <p className="text-sm text-yellow-800">
          발송 전 내용을 반드시 확인해주세요. 발송 후에는 내용을 수정할 수
          없습니다.
        </p>
      </div>

      {/* 내용증명 문서 */}
      <div className="document-preview bg-white border-2 border-gray-300 rounded-lg p-8 md:p-12 shadow-sm">
        <h1>내 용 증 명</h1>

        <table className="w-full border-collapse border border-gray-400 text-sm mb-8">
          <tbody>
            <tr>
              <td
                rowSpan={3}
                className="border border-gray-400 px-3 py-2 bg-gray-50 font-bold text-center w-20"
              >
                발신인
              </td>
              <td className="border border-gray-400 px-3 py-2 bg-gray-50 font-bold w-20 text-center">
                성명
              </td>
              <td className="border border-gray-400 px-3 py-2">
                {formData.sender.name}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-400 px-3 py-2 bg-gray-50 font-bold text-center">
                주소
              </td>
              <td className="border border-gray-400 px-3 py-2">
                ({formData.sender.zipCode}) {formData.sender.address}{" "}
                {formData.sender.addressDetail}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-400 px-3 py-2 bg-gray-50 font-bold text-center">
                연락처
              </td>
              <td className="border border-gray-400 px-3 py-2">
                {formData.sender.phone}
              </td>
            </tr>
            <tr>
              <td
                rowSpan={3}
                className="border border-gray-400 px-3 py-2 bg-gray-50 font-bold text-center"
              >
                수신인
              </td>
              <td className="border border-gray-400 px-3 py-2 bg-gray-50 font-bold text-center">
                성명
              </td>
              <td className="border border-gray-400 px-3 py-2">
                {formData.receiver.name}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-400 px-3 py-2 bg-gray-50 font-bold text-center">
                주소
              </td>
              <td className="border border-gray-400 px-3 py-2">
                ({formData.receiver.zipCode}) {formData.receiver.address}{" "}
                {formData.receiver.addressDetail}
              </td>
            </tr>
            <tr>
              <td className="border border-gray-400 px-3 py-2 bg-gray-50 font-bold text-center">
                연락처
              </td>
              <td className="border border-gray-400 px-3 py-2">
                {formData.receiver.phone}
              </td>
            </tr>
          </tbody>
        </table>

        <h2 className="text-lg font-bold text-center mb-6 tracking-widest">
          {formData.title}
        </h2>

        <div className="content-body min-h-[200px] mb-8">
          {formData.content}
        </div>

        <div className="text-center my-8">
          <p className="text-base">{today}</p>
          <p className="text-base mt-4">
            위 발신인 <span className="font-bold">{formData.sender.name}</span>{" "}
            (인)
          </p>
        </div>

        <div className="border-t border-gray-300 pt-4 mt-8 text-xs text-gray-500 text-center">
          이 문서는 우체국 내용증명 양식에 따라 작성되었습니다.
        </div>
      </div>

      {/* 발송 정보 요약 */}
      <div className="bg-gray-50 rounded-lg p-6 border border-border space-y-3">
        <h3 className="font-bold text-sm">발송 정보 요약</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <span className="text-muted">발송 통수</span>
          <span className="text-right font-medium">{formData.copies}통</span>
          <span className="text-muted">예상 요금</span>
          <span className="text-right font-medium text-primary">
            {formatCurrency(fee)}
          </span>
          <span className="text-muted">발송일</span>
          <span className="text-right font-medium">{today}</span>
        </div>
      </div>

      <div className="flex gap-3 pt-4 no-print">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 py-3 border border-border rounded-lg font-medium text-muted hover:bg-gray-50 transition-colors"
        >
          수정하기
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="py-3 px-6 border border-border rounded-lg font-medium text-muted hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <Printer size={16} />
          인쇄
        </button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex-1 py-3 bg-accent text-white rounded-lg font-bold hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "발송 처리중..." : "발송하기"}
        </button>
      </div>
    </div>
  );
}
