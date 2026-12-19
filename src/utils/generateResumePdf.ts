import { jsPDF } from 'jspdf';
import {
  CERTIFICATES,
  EDUCATION,
  FULL_SKILL_INDEX,
  PRIMARY_EXPERIENCE,
  PROFILE,
  PROJECTS,
  SUPPORTING_EXPERIENCE,
} from '../data/profile';

function pdfSafe(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2014/g, ' - ')
    .replace(/\u2013/g, '-');
}

export function downloadResumePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 54;
  const topMargin = 56;
  const maxWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 56;

  let y = topMargin;

  const addPageFooter = (pageNum: number) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor('#7A7067');
    doc.text(pdfSafe(`${PROFILE.name}  ·  https://hardenburgh.me`), marginX, pageHeight - 28);
    const pageLabel = `Page ${pageNum}`;
    const labelW = doc.getTextWidth(pageLabel);
    doc.text(pageLabel, pageWidth - marginX - labelW, pageHeight - 28);
  };

  let currentPage = 1;

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      addPageFooter(currentPage);
      doc.addPage();
      currentPage += 1;
      y = topMargin;
    }
  };

  const drawRule = (spacingBefore = 12, spacingAfter = 24) => {
    y += spacingBefore;
    doc.setDrawColor('#D8D0C5');
    doc.setLineWidth(0.75);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += spacingAfter;
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(64);
    if (y > topMargin + 4) {
      y += 22;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor('#181615');
    doc.text(title.toUpperCase(), marginX, y);
    y += 7;
    doc.setDrawColor('#2563EB');
    doc.setLineWidth(1.25);
    doc.line(marginX, y, marginX + 32, y);
    y += 20;
  };

  const drawWrappedText = (
    text: string,
    x: number,
    width: number,
    fontSize: number,
    color: string,
    fontStyle: 'normal' | 'bold' = 'normal',
    lineHeight = 1.52,
  ) => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color);
    const lines: string[] = doc.splitTextToSize(pdfSafe(text), width);
    const step = fontSize * lineHeight;
    for (const line of lines) {
      ensureSpace(step);
      doc.text(line, x, y);
      y += step;
    }
  };

  // Masthead
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(21);
  doc.setTextColor('#181615');
  doc.text(pdfSafe(PROFILE.name), marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor('#2563EB');
  const siteUrl = 'https://hardenburgh.me';
  const siteUrlWidth = doc.getTextWidth(siteUrl);
  doc.textWithLink(siteUrl, pageWidth - marginX - siteUrlWidth, y - 4, { url: siteUrl });

  y += 21;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor('#2563EB');
  doc.text(pdfSafe(PROFILE.headline), marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor('#5E5650');
  const githubLabel = 'github.com/escher-lab';
  const githubWidth = doc.getTextWidth(githubLabel);
  doc.textWithLink(githubLabel, pageWidth - marginX - githubWidth, y, { url: PROFILE.githubUrl });

  y += 18;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.25);
  doc.setTextColor('#433D39');
  doc.text(
    pdfSafe(`${PROFILE.location}  |  ${PROFILE.email}  |  +1 (646) 854-9335`),
    marginX,
    y,
  );

  drawRule(14, 24);

  // Summary
  drawWrappedText(PROFILE.intro, marginX, maxWidth, 9.75, '#2E2926', 'normal', 1.54);
  y += 8;

  // Experience
  drawSectionHeading('Experience');
  for (const role of PRIMARY_EXPERIENCE) {
    ensureSpace(88);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.75);
    doc.setTextColor('#181615');
    doc.text(pdfSafe(`${role.title} · ${role.company}`), marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.75);
    doc.setTextColor('#5E5650');
    const periodText = pdfSafe(role.period);
    const periodW = doc.getTextWidth(periodText);
    doc.text(periodText, pageWidth - marginX - periodW, y);
    y += 18;

    drawWrappedText(role.summary, marginX, maxWidth, 9.25, '#433D39', 'normal', 1.5);
    y += 7;

    for (const outcome of role.outcomes) {
      ensureSpace(28);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.25);
      doc.setTextColor('#2563EB');
      doc.text('-', marginX + 4, y);
      drawWrappedText(outcome, marginX + 16, maxWidth - 16, 9.25, '#2E2926', 'normal', 1.48);
      y += 5;
    }
    y += 16;
  }

  // Supporting Experience
  ensureSpace(64);
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor('#5E5650');
  doc.text('ADVISORY & WRITING', marginX, y);
  y += 18;

  for (const item of SUPPORTING_EXPERIENCE) {
    ensureSpace(32);
    drawWrappedText(
      `${item.title}, ${item.organization} (${item.period}) - ${item.summary}`,
      marginX,
      maxWidth,
      9,
      '#433D39',
      'normal',
      1.48,
    );
    y += 6;
  }

  // Expertise
  drawSectionHeading('Expertise');
  for (const group of FULL_SKILL_INDEX) {
    ensureSpace(44);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.75);
    doc.setTextColor('#181615');
    doc.text(pdfSafe(group.category), marginX, y);
    y += 16;
    drawWrappedText(group.items.join(' · '), marginX, maxWidth, 9, '#433D39', 'normal', 1.5);
    y += 12;
  }

  // Education
  drawSectionHeading('Education');
  for (const edu of EDUCATION) {
    ensureSpace(34);
    drawWrappedText(
      `${edu.title} (${edu.year}) - ${edu.detail}`,
      marginX,
      maxWidth,
      9.25,
      '#181615',
      'normal',
      1.5,
    );
    y += 7;
  }
  y += 9;
  for (const cert of CERTIFICATES) {
    ensureSpace(30);
    drawWrappedText(
      `${cert.title} (${cert.year}) - ${cert.detail}`,
      marginX,
      maxWidth,
      9,
      '#433D39',
      'normal',
      1.48,
    );
    y += 6;
  }

  // Projects
  drawSectionHeading('Projects');
  for (const project of PROJECTS) {
    ensureSpace(38);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor('#181615');
    const prefix = pdfSafe(`${project.name} (${project.stack.join(' / ')})`);
    doc.text(prefix, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.75);
    doc.setTextColor('#2563EB');
    const urlLabel = project.url.replace('https://', '');
    const urlW = doc.getTextWidth(urlLabel);
    doc.textWithLink(urlLabel, pageWidth - marginX - urlW, y, { url: project.url });
    y += 16;

    drawWrappedText(project.tagline, marginX, maxWidth, 9, '#433D39', 'normal', 1.48);
    y += 11;
  }

  addPageFooter(currentPage);
  doc.save('Ian-Hardenburgh-Resume.pdf');
}
