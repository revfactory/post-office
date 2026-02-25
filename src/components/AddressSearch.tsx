"use client";

import { useState, useRef, useEffect } from "react";
import { Search, MapPin, X } from "lucide-react";

interface AddressResult {
  zipCode: string;
  roadAddress: string;
  jibunAddress: string;
  buildingName: string;
}

interface AddressSearchProps {
  onSelect: (zipCode: string, address: string) => void;
  onClose: () => void;
}

export default function AddressSearch({ onSelect, onClose }: AddressSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AddressResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSearch = async () => {
    if (query.trim().length < 2) return;

    setIsLoading(true);
    setSearched(true);
    try {
      const res = await fetch(
        `/api/address?q=${encodeURIComponent(query.trim())}`
      );
      const data = await res.json();
      setResults(data.results || []);
    } catch {
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] flex flex-col shadow-2xl">
        {/* 헤더 */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <MapPin size={20} className="text-primary" />
            주소 검색
          </h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <X size={20} />
          </button>
        </div>

        {/* 검색 입력 */}
        <div className="p-4 border-b border-border">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="도로명, 건물명 또는 지번 입력"
              className="flex-1 px-4 py-2.5 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
            />
            <button
              onClick={handleSearch}
              disabled={isLoading || query.trim().length < 2}
              className="px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 flex items-center gap-1"
            >
              <Search size={16} />
              검색
            </button>
          </div>
          <p className="text-xs text-muted mt-2">
            예: 테헤란로 152, 강남파이낸스센터, 역삼동 736
          </p>
        </div>

        {/* 결과 목록 */}
        <div className="flex-1 overflow-y-auto p-2">
          {isLoading && (
            <div className="text-center py-8 text-muted">검색중...</div>
          )}

          {!isLoading && searched && results.length === 0 && (
            <div className="text-center py-8 text-muted">
              <p>검색 결과가 없습니다.</p>
              <p className="text-xs mt-1">다른 검색어로 시도해주세요.</p>
            </div>
          )}

          {results.map((result, i) => (
            <button
              key={i}
              onClick={() => onSelect(result.zipCode, result.roadAddress)}
              className="w-full text-left p-3 hover:bg-blue-50 rounded-lg transition-colors border-b border-border last:border-0"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-mono">
                  {result.zipCode}
                </span>
                {result.buildingName && (
                  <span className="text-xs text-muted">
                    {result.buildingName}
                  </span>
                )}
              </div>
              <p className="text-sm font-medium">{result.roadAddress}</p>
              <p className="text-xs text-muted">{result.jibunAddress}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
