"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addressSchema } from "@/lib/validation";
import { AddressInfo } from "@/types";
import { User, MapPin, Phone, Search } from "lucide-react";
import AddressSearch from "./AddressSearch";

interface AddressFormProps {
  title: string;
  defaultValues?: AddressInfo;
  onSubmit: (data: AddressInfo) => void;
  onBack?: () => void;
}

export default function AddressForm({
  title,
  defaultValues,
  onSubmit,
  onBack,
}: AddressFormProps) {
  const [showSearch, setShowSearch] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AddressInfo>({
    resolver: zodResolver(addressSchema),
    defaultValues: defaultValues || {
      name: "",
      zipCode: "",
      address: "",
      addressDetail: "",
      phone: "",
    },
  });

  const handleAddressSelect = (zipCode: string, address: string) => {
    setValue("zipCode", zipCode, { shouldValidate: true });
    setValue("address", address, { shouldValidate: true });
    setShowSearch(false);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <User size={22} className="text-primary" />
          {title}
        </h2>

        <div>
          <label className="block text-sm font-medium mb-1">
            이름 (성명 또는 법인명)
          </label>
          <input
            {...register("name")}
            className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
            placeholder="홍길동"
          />
          {errors.name && (
            <p className="text-accent text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            <MapPin size={14} className="inline mr-1" />
            주소
          </label>
          <div className="flex gap-2 mb-2">
            <input
              {...register("zipCode")}
              className="w-28 px-4 py-3 border border-border rounded-lg bg-gray-50 outline-none"
              placeholder="우편번호"
              readOnly
            />
            <button
              type="button"
              onClick={() => setShowSearch(true)}
              className="px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors flex items-center gap-2 text-sm font-medium"
            >
              <Search size={16} />
              주소 검색
            </button>
          </div>
          <input
            {...register("address")}
            className="w-full px-4 py-3 border border-border rounded-lg bg-gray-50 outline-none mb-2"
            placeholder="주소 검색 버튼을 클릭하세요"
            readOnly
          />
          {errors.zipCode && (
            <p className="text-accent text-sm mt-1">
              {errors.zipCode.message}
            </p>
          )}
          {errors.address && (
            <p className="text-accent text-sm mt-1">
              {errors.address.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">상세주소</label>
          <input
            {...register("addressDetail")}
            className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
            placeholder="OO빌딩 3층 301호"
          />
          {errors.addressDetail && (
            <p className="text-accent text-sm mt-1">
              {errors.addressDetail.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            <Phone size={14} className="inline mr-1" />
            연락처
          </label>
          <input
            {...register("phone")}
            className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
            placeholder="010-1234-5678"
          />
          {errors.phone && (
            <p className="text-accent text-sm mt-1">{errors.phone.message}</p>
          )}
        </div>

        <div className="flex gap-3 pt-4">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="flex-1 py-3 border border-border rounded-lg font-medium text-muted hover:bg-gray-50 transition-colors"
            >
              이전
            </button>
          )}
          <button
            type="submit"
            className="flex-1 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
          >
            다음 단계
          </button>
        </div>
      </form>

      {showSearch && (
        <AddressSearch
          onSelect={handleAddressSelect}
          onClose={() => setShowSearch(false)}
        />
      )}
    </>
  );
}
