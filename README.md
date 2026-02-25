# 내용증명 등기 발송 서비스 (Post Office)

내용증명 등기우편을 온라인으로 간편하게 작성하고 발송할 수 있는 웹 서비스입니다.

## 주요 기능

- **5단계 발송 프로세스** — 발신인 → 수신인 → 내용 작성 → 미리보기 → 발송 완료
- **도로명주소 검색** — 행정안전부 도로명주소 API 연동
- **자동 요금 계산** — 통수·페이지 수 기반 실시간 요금 산출
- **PDF 문서 생성** — A4 규격 내용증명 문서 자동 생성
- **등기번호 조회** — 우체국 등기 배송 추적
- **데모/라이브 모드** — API 키 없이도 데모 모드로 체험 가능

## 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | Next.js 16, React 19, TypeScript |
| 스타일링 | Tailwind CSS 4 |
| 폼/유효성 검사 | React Hook Form, Zod |
| PDF 생성 | jsPDF |
| 아이콘 | Lucide React |
| 날짜 처리 | date-fns |

## 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

## 환경 변수

`.env.local` 파일을 생성하고 아래 변수를 설정합니다.

```env
SERVICE_MODE=demo          # demo | live
POSTPLUS_API_KEY=          # 포스트플러스 API 키 (라이브 모드)
DATA_GO_KR_API_KEY=        # 공공데이터포털 API 키 (등기 추적)
JUSO_API_KEY=              # 도로명주소 API 키 (주소 검색)
```

> **참고:** `SERVICE_MODE=demo`(기본값)로 설정하면 API 키 없이 목업 데이터로 전체 흐름을 체험할 수 있습니다.

## 프로젝트 구조

```
src/
├── app/
│   ├── page.tsx              # 메인 페이지 (5단계 폼)
│   ├── tracking/page.tsx     # 등기 추적 페이지
│   └── api/
│       ├── submit/           # 내용증명 접수 API
│       ├── address/          # 주소 검색 API
│       ├── tracking/         # 등기 추적 API
│       └── status/           # 접수 상태 조회 API
├── components/
│   ├── AddressForm.tsx       # 주소 입력 폼
│   ├── AddressSearch.tsx     # 주소 검색 모달
│   ├── ContentForm.tsx       # 내용 작성 폼
│   ├── DocumentPreview.tsx   # 문서 미리보기
│   ├── StepIndicator.tsx     # 단계 표시기
│   └── SubmissionComplete.tsx# 발송 완료 화면
├── lib/
│   ├── validation.ts         # Zod 스키마
│   ├── fee.ts                # 요금 계산
│   ├── address-search.ts     # 주소 검색 API 래퍼
│   ├── pdf-generator.ts      # PDF 생성
│   ├── tracking.ts           # 등기 추적 API 래퍼
│   └── postplus.ts           # 포스트플러스 API 클라이언트
└── types/
    └── index.ts              # 타입 정의
```

## 외부 API

| API | 용도 | 비고 |
|-----|------|------|
| [포스트플러스](https://t.postplus.co.kr) | 내용증명 실제 발송 | 1577-8114 |
| [도로명주소](https://business.juso.go.kr) | 주소 검색 | 행정안전부 |
| [공공데이터포털](https://data.go.kr) | 등기 배송 추적 | 국가등기우편 추적 서비스 |

## 스크립트

```bash
npm run dev      # 개발 서버
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버
npm run lint     # ESLint 검사
```

## 라이선스

MIT
