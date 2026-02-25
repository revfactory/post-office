"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Search, Shield, Package, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface TrackingEvent {
  date: string;
  status: string;
  postOffice: string;
  details: string;
}

interface TrackingResult {
  trackingNumber: string;
  senderName: string;
  recipientName: string;
  mailType: string;
  currentStatus: string;
  events: TrackingEvent[];
  mode?: string;
}

export default function TrackingPage() {
  const searchParams = useSearchParams();
  const [trackingNumber, setTrackingNumber] = useState("");
  const [result, setResult] = useState<TrackingResult | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // URL 파라미터에서 등기번호 자동 입력
  useEffect(() => {
    const number = searchParams.get("number");
    if (number) {
      setTrackingNumber(number);
    }
  }, [searchParams]);

  const handleSearch = async () => {
    const cleaned = trackingNumber.replace(/\D/g, "");
    if (cleaned.length !== 13) {
      setError("등기번호 13자리를 입력해주세요.");
      return;
    }

    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`/api/tracking?number=${cleaned}`);
      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch {
      setError("조회 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Mail size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">
                내용증명 등기
              </h1>
              <p className="text-xs text-muted">우편물 추적 조회</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted">
            <Shield size={14} />
            <span>안전한 발송</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground mb-6"
        >
          <ArrowLeft size={16} />
          내용증명 작성으로 돌아가기
        </Link>

        <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
            <Package size={22} className="text-primary" />
            등기우편물 추적 조회
          </h2>

          <div className="flex gap-2 mb-4">
            <input
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="등기번호 13자리 입력"
              maxLength={13}
              className="flex-1 px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none font-mono text-lg tracking-wider"
            />
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 flex items-center gap-2 font-medium"
            >
              <Search size={18} />
              조회
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm mb-4">
              {error}
            </div>
          )}

          {isLoading && (
            <div className="text-center py-12 text-muted">
              <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-3" />
              조회중...
            </div>
          )}

          {result && (
            <div className="mt-6 space-y-6">
              {result.mode === "demo" && (
                <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3 text-sm text-yellow-800">
                  데모 모드: 실제 우체국 API 연동 시 정확한 추적 정보가
                  표시됩니다.
                </div>
              )}

              {/* 요약 정보 */}
              <div className="bg-gray-50 rounded-lg p-4 border border-border">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted">등기번호</span>
                    <p className="font-mono font-bold">
                      {result.trackingNumber}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted">우편물 종류</span>
                    <p className="font-medium">{result.mailType}</p>
                  </div>
                  <div>
                    <span className="text-muted">현재 상태</span>
                    <p>
                      <span className="inline-block bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-sm font-medium">
                        {result.currentStatus}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* 배송 이력 */}
              <div>
                <h3 className="font-bold text-sm mb-4">배송 이력</h3>
                <div className="space-y-0">
                  {result.events.map((event, i) => (
                    <div key={i} className="flex gap-4">
                      {/* 타임라인 */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            i === result.events.length - 1
                              ? "bg-primary ring-4 ring-blue-100"
                              : "bg-gray-300"
                          }`}
                        />
                        {i < result.events.length - 1 && (
                          <div className="w-0.5 h-full bg-gray-200 min-h-[40px]" />
                        )}
                      </div>

                      {/* 내용 */}
                      <div className="pb-6">
                        <p className="text-xs text-muted">{event.date}</p>
                        <p className="font-medium text-sm">{event.status}</p>
                        <p className="text-xs text-muted">
                          {event.postOffice}
                          {event.details && ` - ${event.details}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {!result && !isLoading && !error && (
            <div className="text-center py-12 text-muted">
              <Package size={48} className="mx-auto mb-3 opacity-30" />
              <p>등기번호를 입력하여 배송 상태를 조회하세요.</p>
              <p className="text-xs mt-1">
                등기번호는 발송 완료 시 안내된 13자리 숫자입니다.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
