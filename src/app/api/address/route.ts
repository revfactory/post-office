import { NextResponse } from "next/server";
import { searchAddress } from "@/lib/address-search";

const SERVICE_MODE = process.env.SERVICE_MODE || "demo";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);

  if (!keyword || keyword.trim().length < 2) {
    return NextResponse.json({ results: [], totalCount: 0 });
  }

  // 실제 API 연동
  if (SERVICE_MODE === "live" && process.env.JUSO_API_KEY) {
    try {
      const data = await searchAddress(keyword, page);
      return NextResponse.json(data);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "주소 검색 실패";
      return NextResponse.json(
        { results: [], totalCount: 0, errorMessage: message },
        { status: 500 }
      );
    }
  }

  // 데모 모드: 샘플 주소 반환
  const demoResults = getDemoAddresses(keyword);
  return NextResponse.json({
    results: demoResults,
    totalCount: demoResults.length,
    mode: "demo",
  });
}

function getDemoAddresses(keyword: string) {
  const allAddresses = [
    {
      zipCode: "06236",
      roadAddress: "서울특별시 강남구 테헤란로 152",
      jibunAddress: "서울특별시 강남구 역삼동 736",
      buildingName: "강남파이낸스센터",
      siNm: "서울특별시",
      sggNm: "강남구",
    },
    {
      zipCode: "04637",
      roadAddress: "서울특별시 중구 한강대로 416",
      jibunAddress: "서울특별시 중구 남대문로5가 541",
      buildingName: "서울스퀘어",
      siNm: "서울특별시",
      sggNm: "중구",
    },
    {
      zipCode: "03161",
      roadAddress: "서울특별시 종로구 종로 1",
      jibunAddress: "서울특별시 종로구 종로1가 1",
      buildingName: "종로타워",
      siNm: "서울특별시",
      sggNm: "종로구",
    },
    {
      zipCode: "07233",
      roadAddress: "서울특별시 영등포구 여의대로 108",
      jibunAddress: "서울특별시 영등포구 여의도동 28-1",
      buildingName: "파크원타워",
      siNm: "서울특별시",
      sggNm: "영등포구",
    },
    {
      zipCode: "48058",
      roadAddress: "부산광역시 해운대구 센텀중앙로 79",
      jibunAddress: "부산광역시 해운대구 우동 1495",
      buildingName: "센텀사이언스파크",
      siNm: "부산광역시",
      sggNm: "해운대구",
    },
    {
      zipCode: "16677",
      roadAddress: "경기도 수원시 영통구 삼성로 129",
      jibunAddress: "경기도 수원시 영통구 매탄동 416",
      buildingName: "삼성디지털시티",
      siNm: "경기도",
      sggNm: "수원시 영통구",
    },
  ];

  return allAddresses.filter(
    (a) =>
      a.roadAddress.includes(keyword) ||
      a.jibunAddress.includes(keyword) ||
      a.buildingName.includes(keyword) ||
      a.sggNm.includes(keyword) ||
      a.siNm.includes(keyword)
  );
}
