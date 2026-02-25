import { z } from "zod";

export const addressSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상 입력해주세요"),
  zipCode: z
    .string()
    .regex(/^\d{5}$/, "우편번호 5자리를 입력해주세요"),
  address: z.string().min(5, "주소를 입력해주세요"),
  addressDetail: z.string().min(1, "상세주소를 입력해주세요"),
  phone: z
    .string()
    .regex(/^01[016789]-?\d{3,4}-?\d{4}$/, "올바른 휴대폰 번호를 입력해주세요"),
});

export const contentSchema = z.object({
  title: z.string().min(2, "제목을 2자 이상 입력해주세요"),
  content: z.string().min(10, "내용을 10자 이상 입력해주세요"),
  copies: z.number().min(3).max(5),
});
