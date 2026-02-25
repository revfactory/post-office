export interface AddressInfo {
  name: string;
  zipCode: string;
  address: string;
  addressDetail: string;
  phone: string;
}

export interface CertifiedMailForm {
  sender: AddressInfo;
  receiver: AddressInfo;
  title: string;
  content: string;
  copies: number; // 통수 (보통 3통: 발신인, 수신인, 우체국 보관)
}

export interface SubmissionResult {
  id: string;
  trackingNumber: string;
  status: "접수완료" | "발송중" | "배달완료";
  submittedAt: string;
  estimatedDelivery: string;
  fee: number;
  mode?: "live" | "demo";
}

export type Step = 1 | 2 | 3 | 4 | 5;

export const STEP_LABELS: Record<Step, string> = {
  1: "발신인 정보",
  2: "수신인 정보",
  3: "내용 작성",
  4: "미리보기",
  5: "발송 완료",
};
