/**
 * 내용증명 등기 요금 계산
 * (프로토타입용 - 실제 우체국 요금 기준 근사치)
 */
export function calculateFee(contentLength: number, copies: number): number {
  // 기본 등기요금
  const baseRegisteredFee = 3630;

  // 내용증명 수수료 (1통 기준 1300원, 추가 1통당 650원)
  const certificationFee = 1300 + (copies - 1) * 650;

  // 페이지 추가 요금 (1페이지 초과 시 페이지당 130원)
  const charsPerPage = 700;
  const pages = Math.ceil(contentLength / charsPerPage);
  const extraPageFee = Math.max(0, pages - 1) * 130;

  return baseRegisteredFee + certificationFee + extraPageFee;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("ko-KR").format(amount) + "원";
}
