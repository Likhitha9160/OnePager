
import pptxgen from "pptxgenjs";
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from "docx";
import { ResumeProcessingResult } from "../types";

export const downloadPPT = (result: ResumeProcessingResult) => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";

  result.slides.forEach((slideData, idx) => {
    const slide = pres.addSlide();
    
    // Background & Bar
    slide.background = { color: "FFFFFF" };
    slide.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: '100%', h: 0.8, fill: { color: "0F172A" } });
    
    // Title
    slide.addText(slideData.title, {
      x: 0.5, y: 0.2, w: 8, h: 0.4,
      fontSize: 28, bold: true, color: "FFFFFF",
    });

    // Bullets - Professional spacing
    const bulletPoints = slideData.bullets.map(b => ({ 
        text: b, 
        options: { bullet: true, indent: 20, fontSize: 18, color: "334155" } 
    }));
    
    slide.addText(bulletPoints, {
      x: 0.6, y: 1.2, w: 8.8, h: 3.8,
      valign: "top",
      lineSpacing: 26
    });

    // Subtitle / Candidate Info
    slide.addText(`PROFESSIONAL PROFILE • ${result.metadata.jobTitle}`, {
        x: 0.5, y: 5.15, w: 8, fontSize: 9, color: "3B82F6", bold: true
    });
  });

  pres.writeFile({ fileName: `Executive_Profile_${result.metadata.jobTitle.replace(/\s+/g, '_')}.pptx` });
};

export const downloadMaskedDOCX = async (result: ResumeProcessingResult) => {
  const doc = new Document({
    sections: [{
      properties: {},
      children: [
        new Paragraph({
          text: "CONFIDENTIAL CANDIDATE DOSSIER",
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "IDENTITY REDACTED FOR PRIVACY", bold: true, color: "FF0000", size: 24 }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 }
        }),
        new Paragraph({
          children: [
            new TextRun({ text: `Primary Role: ${result.metadata.jobTitle}`, bold: true, size: 28 }),
            new TextRun({ text: ` | Verified Experience: ${result.metadata.experienceYears}`, break: 1 }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 }
        }),
        new Paragraph({ text: "EXECUTIVE SUMMARY", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),
        new Paragraph({ text: result.maskedContent.summary, spacing: { after: 400 } }),
        
        new Paragraph({ text: "REDACTED PROFESSIONAL EXPERIENCE", heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } }),
        ...result.maskedContent.experience.flatMap(exp => [
          new Paragraph({
            children: [
              new TextRun({ text: exp.role, bold: true, size: 26 }),
              new TextRun({ text: ` | ${exp.companyType}`, italics: true, color: "666666" }),
            ],
            spacing: { before: 300, after: 100 }
          }),
          ...exp.highlights.map(h => new Paragraph({
            text: h,
            bullet: { level: 0 },
            spacing: { after: 100 }
          }))
        ])
      ],
    }],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `CONFIDENTIAL_${result.metadata.jobTitle.replace(/\s+/g, '_')}_Profile.docx`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
