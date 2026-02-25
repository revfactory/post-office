"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contentSchema } from "@/lib/validation";
import { calculateFee, formatCurrency } from "@/lib/fee";
import { FileText, Info } from "lucide-react";

interface ContentFormData {
  title: string;
  content: string;
  copies: number;
}

interface ContentFormProps {
  defaultValues?: ContentFormData;
  onSubmit: (data: ContentFormData) => void;
  onBack: () => void;
}

export default function ContentForm({
  defaultValues,
  onSubmit,
  onBack,
}: ContentFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ContentFormData>({
    resolver: zodResolver(contentSchema),
    defaultValues: defaultValues || {
      title: "",
      content: "",
      copies: 3,
    },
  });

  const content = watch("content", "");
  const copies = watch("copies", 3);
  const fee = calculateFee(content.length, copies);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
        <FileText size={22} className="text-primary" />
        내용증명 작성
      </h2>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
        <Info size={20} className="text-blue-600 shrink-0 mt-0.5" />
        <div className="text-sm text-blue-800">
          <p className="font-medium mb-1">내용증명이란?</p>
          <p>
            발신인이 수신인에게 어떤 내용의 문서를 언제 발송했는지를 우체국이
            공적으로 증명해주는 제도입니다. 계약 해제, 채무 이행 촉구, 의사
            표시 등에 활용됩니다.
          </p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">문서 제목</label>
        <input
          {...register("title")}
          className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
          placeholder="예: 임대차 계약 해지 통보서"
        />
        {errors.title && (
          <p className="text-accent text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">내용</label>
        <textarea
          {...register("content")}
          rows={12}
          className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-y font-mono text-sm leading-relaxed"
          placeholder={`1. 발신인은 수신인과 2024년 1월 1일 임대차계약을 체결한 바 있습니다.

2. 위 계약 제○조에 의거, 발신인은 본 서면을 통해 위 계약의 해지를 통보합니다.

3. 따라서 수신인은 본 서면 도달일로부터 ○일 이내에 ...`}
        />
        <div className="flex justify-between mt-1">
          {errors.content ? (
            <p className="text-accent text-sm">{errors.content.message}</p>
          ) : (
            <span />
          )}
          <span className="text-sm text-muted">{content.length}자</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">발송 통수</label>
        <select
          {...register("copies", { valueAsNumber: true })}
          className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
        >
          <option value={3}>3통 (발신인 + 수신인 + 우체국 보관)</option>
          <option value={4}>4통 (수신인 2인)</option>
          <option value={5}>5통 (수신인 3인)</option>
        </select>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 border border-border">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted">예상 요금</span>
          <span className="text-lg font-bold text-primary">
            {formatCurrency(fee)}
          </span>
        </div>
        <p className="text-xs text-muted mt-1">
          * 실제 요금은 우체국 기준에 따라 다를 수 있습니다
        </p>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 py-3 border border-border rounded-lg font-medium text-muted hover:bg-gray-50 transition-colors"
        >
          이전
        </button>
        <button
          type="submit"
          className="flex-1 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
        >
          미리보기
        </button>
      </div>
    </form>
  );
}
