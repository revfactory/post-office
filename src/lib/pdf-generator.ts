/**
 * 내용증명 PDF 문서 생성
 *
 * 우체국 내용증명 양식 규격에 맞게 PDF를 생성합니다.
 * - A4 세로 (210mm x 297mm)
 * - 여백: 상 20mm, 하 40mm, 좌 15mm, 우 15mm
 * - 페이지 번호/머리글/바닥글 없음
 */

import { jsPDF } from "jspdf";
import { CertifiedMailForm } from "@/types";

// 한글 폰트 Base64 로딩을 위한 경로 (서버사이드에서 사용)
const MARGIN_LEFT = 15;
const MARGIN_RIGHT = 15;
const MARGIN_TOP = 20;
const MARGIN_BOTTOM = 40;
const PAGE_WIDTH = 210;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;

/**
 * 내용증명 PDF 생성 (서버사이드)
 * jsPDF에 내장된 기본 폰트 사용 + 한글 텍스트 처리
 */
export function generateCertifiedMailPdf(
  form: CertifiedMailForm,
  dateStr: string
): Buffer {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  // jsPDF 기본 폰트(Helvetica)로는 한글 렌더링이 제한적이므로,
  // 실제 배포 시에는 한글 폰트(NanumGothic 등)를 임베드해야 합니다.
  // 여기서는 텍스트 데이터를 PDF에 넣어 PostPlus에서 처리하도록 합니다.

  let y = MARGIN_TOP;

  // 제목
  doc.setFontSize(20);
  const titleWidth = doc.getTextWidth("CERTIFIED CONTENT MAIL");
  doc.text(
    "CERTIFIED CONTENT MAIL",
    (PAGE_WIDTH - titleWidth) / 2,
    y
  );
  y += 5;

  doc.setFontSize(14);
  // 한글 제목은 유니코드로 기록
  doc.text(form.title, PAGE_WIDTH / 2, y + 5, { align: "center" });
  y += 15;

  doc.setFontSize(10);

  // 발신인 정보
  doc.setDrawColor(100);
  doc.setLineWidth(0.3);
  doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 28);

  doc.text("Sender / From:", MARGIN_LEFT + 3, y + 6);
  doc.text(`Name: ${form.sender.name}`, MARGIN_LEFT + 3, y + 12);
  doc.text(
    `Address: (${form.sender.zipCode}) ${form.sender.address} ${form.sender.addressDetail}`,
    MARGIN_LEFT + 3,
    y + 18
  );
  doc.text(`Phone: ${form.sender.phone}`, MARGIN_LEFT + 3, y + 24);
  y += 33;

  // 수신인 정보
  doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 28);

  doc.text("Recipient / To:", MARGIN_LEFT + 3, y + 6);
  doc.text(`Name: ${form.receiver.name}`, MARGIN_LEFT + 3, y + 12);
  doc.text(
    `Address: (${form.receiver.zipCode}) ${form.receiver.address} ${form.receiver.addressDetail}`,
    MARGIN_LEFT + 3,
    y + 18
  );
  doc.text(`Phone: ${form.receiver.phone}`, MARGIN_LEFT + 3, y + 24);
  y += 35;

  // 구분선
  doc.setLineWidth(0.5);
  doc.line(MARGIN_LEFT, y, PAGE_WIDTH - MARGIN_RIGHT, y);
  y += 8;

  // 본문 내용
  doc.setFontSize(11);
  const lines = doc.splitTextToSize(form.content, CONTENT_WIDTH - 6);
  const lineHeight = 6;
  const maxY = 297 - MARGIN_BOTTOM;

  for (const line of lines) {
    if (y + lineHeight > maxY) {
      doc.addPage();
      y = MARGIN_TOP;
    }
    doc.text(line, MARGIN_LEFT + 3, y);
    y += lineHeight;
  }

  // 날짜 및 서명
  y += 15;
  if (y + 20 > maxY) {
    doc.addPage();
    y = MARGIN_TOP + 20;
  }

  doc.setFontSize(11);
  doc.text(dateStr, PAGE_WIDTH / 2, y, { align: "center" });
  y += 10;
  doc.text(`Sender: ${form.sender.name}  (Seal)`, PAGE_WIDTH / 2, y, {
    align: "center",
  });

  // PDF를 Buffer로 변환
  const arrayBuffer = doc.output("arraybuffer");
  return Buffer.from(arrayBuffer);
}

/**
 * 클라이언트용 PDF 미리보기 Blob URL 생성
 */
export function generatePdfBlobUrl(
  form: CertifiedMailForm,
  dateStr: string
): string {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  let y = MARGIN_TOP;

  doc.setFontSize(20);
  const titleWidth = doc.getTextWidth("CERTIFIED CONTENT MAIL");
  doc.text("CERTIFIED CONTENT MAIL", (PAGE_WIDTH - titleWidth) / 2, y);
  y += 5;

  doc.setFontSize(14);
  doc.text(form.title, PAGE_WIDTH / 2, y + 5, { align: "center" });
  y += 15;

  doc.setFontSize(10);

  doc.setDrawColor(100);
  doc.setLineWidth(0.3);
  doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 28);
  doc.text("Sender / From:", MARGIN_LEFT + 3, y + 6);
  doc.text(`Name: ${form.sender.name}`, MARGIN_LEFT + 3, y + 12);
  doc.text(
    `Address: (${form.sender.zipCode}) ${form.sender.address} ${form.sender.addressDetail}`,
    MARGIN_LEFT + 3,
    y + 18
  );
  doc.text(`Phone: ${form.sender.phone}`, MARGIN_LEFT + 3, y + 24);
  y += 33;

  doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 28);
  doc.text("Recipient / To:", MARGIN_LEFT + 3, y + 6);
  doc.text(`Name: ${form.receiver.name}`, MARGIN_LEFT + 3, y + 12);
  doc.text(
    `Address: (${form.receiver.zipCode}) ${form.receiver.address} ${form.receiver.addressDetail}`,
    MARGIN_LEFT + 3,
    y + 18
  );
  doc.text(`Phone: ${form.receiver.phone}`, MARGIN_LEFT + 3, y + 24);
  y += 35;

  doc.setLineWidth(0.5);
  doc.line(MARGIN_LEFT, y, PAGE_WIDTH - MARGIN_RIGHT, y);
  y += 8;

  doc.setFontSize(11);
  const lines = doc.splitTextToSize(form.content, CONTENT_WIDTH - 6);
  const lineHeight = 6;
  const maxY = 297 - MARGIN_BOTTOM;

  for (const line of lines) {
    if (y + lineHeight > maxY) {
      doc.addPage();
      y = MARGIN_TOP;
    }
    doc.text(line, MARGIN_LEFT + 3, y);
    y += lineHeight;
  }

  y += 15;
  if (y + 20 > maxY) {
    doc.addPage();
    y = MARGIN_TOP + 20;
  }

  doc.setFontSize(11);
  doc.text(dateStr, PAGE_WIDTH / 2, y, { align: "center" });
  y += 10;
  doc.text(`Sender: ${form.sender.name}  (Seal)`, PAGE_WIDTH / 2, y, {
    align: "center",
  });

  const blob = doc.output("blob");
  return URL.createObjectURL(blob);
}
