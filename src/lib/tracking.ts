/**
 * 공공데이터포털 - 국내 등기우편물 종적 조회 API
 * https://www.data.go.kr/data/15000390/openapi.do
 *
 * 등기번호 13자리로 배송 상태를 조회합니다.
 */

const API_KEY = process.env.DATA_GO_KR_API_KEY || "";
const BASE_URL =
  "http://openapi.epost.go.kr/trace/retrieveLongitudinalService/retrieveLongitudinalService";

export interface TrackingEvent {
  date: string; // 처리일시
  status: string; // 처리상태 (접수, 발송, 도착, 배달완료 등)
  postOffice: string; // 처리 우체국명
  details: string; // 상세 내용
}

export interface TrackingResult {
  trackingNumber: string;
  senderName: string;
  recipientName: string;
  mailType: string; // 우편물 종류
  currentStatus: string;
  events: TrackingEvent[];
}

/**
 * 등기우편물 종적 조회
 */
export async function trackRegisteredMail(
  trackingNumber: string
): Promise<TrackingResult | null> {
  if (!API_KEY) {
    throw new Error(
      "DATA_GO_KR_API_KEY가 설정되지 않았습니다. .env.local 파일을 확인해주세요."
    );
  }

  // 등기번호 유효성 검사 (13자리 숫자)
  if (!/^\d{13}$/.test(trackingNumber)) {
    throw new Error("등기번호는 13자리 숫자여야 합니다.");
  }

  const url = new URL(
    `${BASE_URL}/getLongitudinalInformation`
  );
  url.searchParams.append("ServiceKey", API_KEY);
  url.searchParams.append("rgist", trackingNumber);
  url.searchParams.append("_type", "json");

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`추적 API 오류: ${response.status}`);
  }

  const data = await response.json();

  const header = data?.response?.header;
  if (header?.resultCode !== "00") {
    return null; // 조회 결과 없음
  }

  const body = data?.response?.body;
  if (!body) return null;

  const items = Array.isArray(body.items?.item)
    ? body.items.item
    : body.items?.item
      ? [body.items.item]
      : [];

  const events: TrackingEvent[] = items.map(
    (item: Record<string, string>) => ({
      date: item.dlvyDate || item.prcsDte || "",
      status: item.statusNm || item.prcsNm || "",
      postOffice: item.nowLc || "",
      details: item.detailDc || "",
    })
  );

  return {
    trackingNumber,
    senderName: body.senderNm || "",
    recipientName: body.adresseNm || "",
    mailType: body.mailTpNm || "내용증명 등기",
    currentStatus: events.length > 0 ? events[events.length - 1].status : "조회중",
    events,
  };
}

/**
 * 데모 모드용 모의 추적 결과 생성
 */
export function createDemoTrackingResult(
  trackingNumber: string
): TrackingResult {
  const now = new Date();
  const yesterday = new Date(now.getTime() - 86400000);

  return {
    trackingNumber,
    senderName: "발신인",
    recipientName: "수신인",
    mailType: "내용증명 등기",
    currentStatus: "발송",
    events: [
      {
        date: yesterday.toISOString().slice(0, 16).replace("T", " "),
        status: "접수",
        postOffice: "서울중앙우체국",
        details: "내용증명 등기 접수",
      },
      {
        date: now.toISOString().slice(0, 16).replace("T", " "),
        status: "발송",
        postOffice: "서울중앙우체국",
        details: "배달을 위해 발송",
      },
    ],
  };
}
