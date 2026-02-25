/**
 * PostPlus (포스트플러스) API 연동
 * 실제 우체국 내용증명 등기 발송 서비스
 *
 * API 문서: https://www.postplus.co.kr/EgovPageLink.do?link=po/htm/api_dev_intro
 * 문의: 1577-8114
 */

import { CertifiedMailForm } from "@/types";

const API_URL =
  process.env.POSTPLUS_API_URL ||
  "https://t.postplus.co.kr/po/api/postplusPstMsrApi.do";
const STATUS_URL =
  process.env.POSTPLUS_STATUS_URL ||
  "https://t.postplus.co.kr/po/api/postplusPstStatusApi.do";
const API_KEY = process.env.POSTPLUS_API_KEY || "";

export interface PostPlusMaster {
  version: string;
  serviceType: string;
  envelopeType: string;
  colorType: string;
  duplexType: string;
  mailType: string;
  senderName: string;
  senderZipCode: string;
  senderAddress: string;
  senderDetailAddress: string;
  senderPhone: string;
}

export interface PostPlusDetail {
  seq: number;
  recipientName: string;
  recipientZipCode: string;
  recipientAddress: string;
  recipientDetailAddress: string;
  recipientPhone: string;
  attachmentFileName: string;
}

export interface PostPlusRequest {
  master: PostPlusMaster;
  detail: PostPlusDetail[];
}

export interface PostPlusResponse {
  resultCode: string;
  resultMessage: string;
  inputCode?: string; // 접수코드 (예: POST20260225_000001)
  data?: {
    trackingNumber?: string;
    status?: string;
    statusDescription?: string;
  };
}

/**
 * PostPlus API용 요청 데이터 생성
 */
export function buildPostPlusRequest(
  form: CertifiedMailForm
): PostPlusRequest {
  return {
    master: {
      version: "v1.10",
      serviceType: "PST",
      envelopeType: "WINDOW", // 창봉투
      colorType: "MONO", // 흑백
      duplexType: "SINGLE", // 단면
      mailType: "CERTIFIED", // 내용증명
      senderName: form.sender.name,
      senderZipCode: form.sender.zipCode,
      senderAddress: form.sender.address,
      senderDetailAddress: form.sender.addressDetail,
      senderPhone: form.sender.phone,
    },
    detail: [
      {
        seq: 1,
        recipientName: form.receiver.name,
        recipientZipCode: form.receiver.zipCode,
        recipientAddress: form.receiver.address,
        recipientDetailAddress: form.receiver.addressDetail,
        recipientPhone: form.receiver.phone,
        attachmentFileName: "certified_mail.pdf",
      },
    ],
  };
}

/**
 * PostPlus API로 내용증명 발송
 */
export async function sendCertifiedMail(
  form: CertifiedMailForm,
  pdfBuffer: Buffer
): Promise<PostPlusResponse> {
  if (!API_KEY) {
    throw new Error(
      "POSTPLUS_API_KEY가 설정되지 않았습니다. .env.local 파일을 확인해주세요."
    );
  }

  const requestData = buildPostPlusRequest(form);

  const formData = new FormData();
  formData.append("apiKey", API_KEY);
  formData.append("pstFile", JSON.stringify(requestData));
  formData.append(
    "pstFile",
    new Blob([new Uint8Array(pdfBuffer)], { type: "application/pdf" }),
    "certified_mail.pdf"
  );

  const response = await fetch(API_URL, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`PostPlus API 오류: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * PostPlus 발송 상태 조회
 */
export async function checkPostPlusStatus(
  inputCode: string
): Promise<PostPlusResponse> {
  if (!API_KEY) {
    throw new Error("POSTPLUS_API_KEY가 설정되지 않았습니다.");
  }

  const formData = new FormData();
  formData.append("apiKey", API_KEY);
  formData.append("inputCode", inputCode);

  const response = await fetch(STATUS_URL, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`PostPlus 상태 조회 오류: ${response.status}`);
  }

  return response.json();
}
