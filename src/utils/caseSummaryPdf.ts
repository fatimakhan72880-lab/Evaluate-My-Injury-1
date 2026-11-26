import { jsPDF } from 'jspdf';
import { SITE_PHONE_DISPLAY } from '../data/siteContent';

export interface SummaryPdfField {
  label: string;
  value: string;
}

export interface CaseSummaryPdfInput {
  id: string;
  submittedAt: string;
  name: string;
  phone: string;
  email: string;
  state: string;
  language: string;
  role: string;
  when: string;
  fault: string;
  represented: string;
  care: string;
  detailRows: SummaryPdfField[];
  documentRows: SummaryPdfField[];
}

export function downloadCaseSummaryPdf(data: CaseSummaryPdfInput): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  const colWidth = (contentWidth - 20) / 2;
  let y = 48;

  // Header
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(29, 27, 24);
  doc.text('Evaluate My Injury', margin, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(`Reference: ${data.id}`, pageWidth - margin, y - 4, { align: 'right' });

  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(75, 70, 63);
  doc.text('CASE REVIEW SUBMISSION SUMMARY', margin, y);
  doc.text(`Submitted: ${data.submittedAt}  |  ${SITE_PHONE_DISPLAY}`, pageWidth - margin, y, {
    align: 'right',
  });

  y += 12;
  doc.setDrawColor(29, 27, 24);
  doc.setLineWidth(1.2);
  doc.line(margin, y, pageWidth - margin, y);
  y += 18;

  const drawSectionHeading = (title: string) => {
    doc.setFont('times', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(29, 27, 24);
    doc.text(title, margin, y);
    y += 14;
  };

  const drawTwoColFields = (fields: SummaryPdfField[]) => {
    for (let i = 0; i < fields.length; i += 2) {
      const left = fields[i];
      const right = fields[i + 1];

      const leftLines = doc.splitTextToSize(left.value || '—', colWidth);
      const rightLines = right ? doc.splitTextToSize(right.value || '—', colWidth) : [];
      const maxLines = Math.max(leftLines.length, rightLines.length, 1);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(75, 70, 63);
      doc.text(left.label.toUpperCase(), margin, y);
      if (right) {
        doc.text(right.label.toUpperCase(), margin + colWidth + 20, y);
      }

      y += 11;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(29, 27, 24);
      doc.text(leftLines, margin, y);
      if (right) {
        doc.text(rightLines, margin + colWidth + 20, y);
      }

      y += maxLines * 12 + 8;
    }
  };

  const drawDivider = () => {
    doc.setDrawColor(216, 205, 186);
    doc.setLineWidth(0.7);
    doc.line(margin, y, pageWidth - margin, y);
    y += 16;
  };

  // Section 1: Contact Information
  drawSectionHeading('Contact Information');
  drawTwoColFields([
    { label: 'Name', value: data.name },
    { label: 'Phone', value: data.phone },
    { label: 'Email', value: data.email || 'Not provided' },
    { label: 'State & Language', value: `${data.state || '—'} (${data.language})` },
  ]);
  drawDivider();

  // Section 2: Accident & Care Overview
  drawSectionHeading('Accident & Care Overview');
  drawTwoColFields([
    { label: 'Your Role in the Accident', value: data.role },
    { label: 'When It Happened', value: data.when },
    { label: 'Apparent Fault', value: data.fault },
    { label: 'Attorney Representation', value: data.represented },
  ]);

  // Full-width Care row
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(75, 70, 63);
  doc.text('MEDICAL CARE SO FAR', margin, y);
  y += 11;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(29, 27, 24);
  const careLines = doc.splitTextToSize(data.care || 'Not specified', contentWidth);
  doc.text(careLines, margin, y);
  y += careLines.length * 12 + 10;

  // Section 3: Additional Details (optional)
  if (data.detailRows.length > 0 && y < pageHeight - 170) {
    drawDivider();
    drawSectionHeading('Additional Details Provided');
    drawTwoColFields(data.detailRows);
  }

  // Section 4: Attached Documents (optional)
  if (data.documentRows.length > 0 && y < pageHeight - 110) {
    drawDivider();
    drawSectionHeading('Documents Attached');
    drawTwoColFields(data.documentRows);
  }

  // Footer Notice
  const footerY = Math.max(y + 10, pageHeight - 72);
  doc.setDrawColor(216, 205, 186);
  doc.setLineWidth(0.7);
  doc.line(margin, footerY - 12, pageWidth - margin, footerY - 12);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(29, 27, 24);
  doc.text(`Personal Record — Free and private case review (${data.id})`, margin, footerY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(75, 70, 63);
  const disclaimer =
    'Evaluate My Injury is not a law firm and does not provide legal advice. Submitting information does not create an attorney-client relationship with us or with any attorney. Any independent participating attorney who contacts you will identify themselves first, and there is no obligation to hire anyone.';
  const disclaimerLines = doc.splitTextToSize(disclaimer, contentWidth);
  doc.text(disclaimerLines, margin, footerY + 12);

  doc.save(`Evaluate-My-Injury-Summary-${data.id}.pdf`);
}
