/**
 * 행정안전부 도로명주소 API (Juso.go.kr)
 * https://business.juso.go.kr/addrlink/openApi/searchApi.do
 *
 * 도로명주소 검색 서비스
 */

const API_KEY = process.env.JUSO_API_KEY || "";
const SEARCH_URL =
  "https://business.juso.go.kr/addrlink/addrLinkApi.do";

export interface AddressResult {
  zipCode: string; // 우편번호
  roadAddress: string; // 도로명주소
  jibunAddress: string; // 지번주소
  buildingName: string; // 건물명
  siNm: string; // 시도명
  sggNm: string; // 시군구명
}

export interface AddressSearchResponse {
  results: AddressResult[];
  totalCount: number;
  errorMessage?: string;
}

/**
 * 도로명주소 검색
 */
export async function searchAddress(
  keyword: string,
  page: number = 1,
  countPerPage: number = 10
): Promise<AddressSearchResponse> {
  if (!API_KEY) {
    throw new Error(
      "JUSO_API_KEY가 설정되지 않았습니다. .env.local 파일을 확인해주세요."
    );
  }

  if (!keyword || keyword.trim().length < 2) {
    return { results: [], totalCount: 0 };
  }

  const url = new URL(SEARCH_URL);
  url.searchParams.append("confmKey", API_KEY);
  url.searchParams.append("currentPage", String(page));
  url.searchParams.append("countPerPage", String(countPerPage));
  url.searchParams.append("keyword", keyword.trim());
  url.searchParams.append("resultType", "json");

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`주소 검색 API 오류: ${response.status}`);
  }

  const data = await response.json();
  const common = data?.results?.common;

  if (common?.errorCode !== "0") {
    return {
      results: [],
      totalCount: 0,
      errorMessage: common?.errorMessage || "주소 검색 실패",
    };
  }

  const juso = data?.results?.juso || [];
  const results: AddressResult[] = juso.map(
    (item: Record<string, string>) => ({
      zipCode: item.zipNo || "",
      roadAddress: item.roadAddr || "",
      jibunAddress: item.jibunAddr || "",
      buildingName: item.bdNm || "",
      siNm: item.siNm || "",
      sggNm: item.sggNm || "",
    })
  );

  return {
    results,
    totalCount: parseInt(common?.totalCount || "0", 10),
  };
}
