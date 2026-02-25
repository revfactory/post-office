"use client";

import { useState } from "react";
import { Step, CertifiedMailForm, SubmissionResult, AddressInfo } from "@/types";
import StepIndicator from "@/components/StepIndicator";
import AddressForm from "@/components/AddressForm";
import ContentForm from "@/components/ContentForm";
import DocumentPreview from "@/components/DocumentPreview";
import SubmissionComplete from "@/components/SubmissionComplete";
import { Mail, Shield, Package } from "lucide-react";
import Link from "next/link";

const initialForm: CertifiedMailForm = {
  sender: { name: "", zipCode: "", address: "", addressDetail: "", phone: "" },
  receiver: { name: "", zipCode: "", address: "", addressDetail: "", phone: "" },
  title: "",
  content: "",
  copies: 3,
};

export default function Home() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<CertifiedMailForm>(initialForm);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSenderSubmit = (data: AddressInfo) => {
    setFormData((prev) => ({ ...prev, sender: data }));
    setStep(2);
  };

  const handleReceiverSubmit = (data: AddressInfo) => {
    setFormData((prev) => ({ ...prev, receiver: data }));
    setStep(3);
  };

  const handleContentSubmit = (data: {
    title: string;
    content: string;
    copies: number;
  }) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(4);
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data: SubmissionResult = await res.json();
      setResult(data);
      setStep(5);
    } catch {
      alert("발송 처리 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(initialForm);
    setResult(null);
    setStep(1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* 헤더 */}
      <header className="bg-white border-b border-border no-print">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Mail size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">
                내용증명 등기
              </h1>
              <p className="text-xs text-muted">온라인 발송 서비스</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/tracking"
              className="flex items-center gap-1 text-sm text-primary hover:text-primary-hover font-medium"
            >
              <Package size={16} />
              배송추적
            </Link>
            <div className="flex items-center gap-1 text-xs text-muted">
              <Shield size={14} />
              <span>안전한 발송</span>
            </div>
          </div>
        </div>
      </header>

      {/* 본문 */}
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="no-print">
          <StepIndicator currentStep={step} />
        </div>

        <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm">
          {step === 1 && (
            <AddressForm
              title="발신인 정보"
              defaultValues={formData.sender}
              onSubmit={handleSenderSubmit}
            />
          )}

          {step === 2 && (
            <AddressForm
              title="수신인 정보"
              defaultValues={formData.receiver}
              onSubmit={handleReceiverSubmit}
              onBack={() => setStep(1)}
            />
          )}

          {step === 3 && (
            <ContentForm
              defaultValues={{
                title: formData.title,
                content: formData.content,
                copies: formData.copies,
              }}
              onSubmit={handleContentSubmit}
              onBack={() => setStep(2)}
            />
          )}

          {step === 4 && (
            <DocumentPreview
              formData={formData}
              onSubmit={handleFinalSubmit}
              onBack={() => setStep(3)}
              isSubmitting={isSubmitting}
            />
          )}

          {step === 5 && result && (
            <SubmissionComplete result={result} onReset={handleReset} />
          )}
        </div>

        {/* 푸터 */}
        <footer className="mt-8 text-center text-xs text-muted no-print">
          <p>본 서비스는 프로토타입이며, 실제 우체국 내용증명 발송과 다를 수 있습니다.</p>
          <p className="mt-1">
            문의: 우체국 고객센터 1588-1300 | 인터넷우체국 www.epost.go.kr
          </p>
        </footer>
      </main>
    </div>
  );
}
