import jsPDF from "jspdf";

interface AnalysisData {
  overall_score: number;
  ats_score: number;
  skills_score: number;
  experience_score: number;
  education_score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  skills_found: string[];
  missing_skills: string[];
  summary?: string;
  file_name?: string;
}

export const downloadReportPDF = (analysis: AnalysisData) => {
  const doc = new jsPDF();
  let yPosition = 20;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const lineHeight = 7;

  // Title
  doc.setFontSize(20);
  doc.text("Resume Analysis Report", margin, yPosition);
  yPosition += 12;

  // Date
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, margin, yPosition);
  yPosition += 10;

  // Separator
  doc.setDrawColor(200);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += 8;

  // Scores Section
  doc.setFontSize(14);
  doc.setTextColor(0);
  doc.text("Overall Scores", margin, yPosition);
  yPosition += 8;

  const scores = [
    { label: "Overall Score", value: analysis.overall_score },
    { label: "ATS Score", value: analysis.ats_score },
    { label: "Skills Score", value: analysis.skills_score },
    { label: "Experience Score", value: analysis.experience_score },
    { label: "Education Score", value: analysis.education_score },
  ];

  doc.setFontSize(11);
  scores.forEach((score) => {
    doc.text(`${score.label}: ${score.value}/100`, margin + 5, yPosition);
    yPosition += 6;
  });

  yPosition += 5;

  // Check if we need a new page
  if (yPosition > pageHeight - 40) {
    doc.addPage();
    yPosition = 20;
  }

  // Summary
  if (analysis.summary) {
    doc.setFontSize(12);
    doc.text("Summary", margin, yPosition);
    yPosition += 6;
    doc.setFontSize(10);
    const summaryLines = doc.splitTextToSize(analysis.summary, pageWidth - 2 * margin);
    doc.text(summaryLines, margin, yPosition);
    yPosition += summaryLines.length * lineHeight + 5;
  }

  // Check page break
  if (yPosition > pageHeight - 40) {
    doc.addPage();
    yPosition = 20;
  }

  // Strengths
  doc.setFontSize(12);
  doc.text("Strengths", margin, yPosition);
  yPosition += 6;
  doc.setFontSize(10);
  analysis.strengths.forEach((strength) => {
    const lines = doc.splitTextToSize(`• ${strength}`, pageWidth - 2 * margin - 5);
    doc.text(lines, margin + 5, yPosition);
    yPosition += lines.length * lineHeight;
  });
  yPosition += 3;

  // Check page break
  if (yPosition > pageHeight - 40) {
    doc.addPage();
    yPosition = 20;
  }

  // Weaknesses
  doc.setFontSize(12);
  doc.text("Weaknesses", margin, yPosition);
  yPosition += 6;
  doc.setFontSize(10);
  analysis.weaknesses.forEach((weakness) => {
    const lines = doc.splitTextToSize(`• ${weakness}`, pageWidth - 2 * margin - 5);
    doc.text(lines, margin + 5, yPosition);
    yPosition += lines.length * lineHeight;
  });
  yPosition += 3;

  // Check page break
  if (yPosition > pageHeight - 40) {
    doc.addPage();
    yPosition = 20;
  }

  // Skills Found
  doc.setFontSize(12);
  doc.text("Skills Found", margin, yPosition);
  yPosition += 6;
  doc.setFontSize(10);
  const skillsFoundText = analysis.skills_found.join(", ");
  const skillsFoundLines = doc.splitTextToSize(skillsFoundText, pageWidth - 2 * margin);
  doc.text(skillsFoundLines, margin, yPosition);
  yPosition += skillsFoundLines.length * lineHeight + 3;

  // Check page break
  if (yPosition > pageHeight - 40) {
    doc.addPage();
    yPosition = 20;
  }

  // Missing Skills
  doc.setFontSize(12);
  doc.text("Missing Skills", margin, yPosition);
  yPosition += 6;
  doc.setFontSize(10);
  const missingSkillsText = analysis.missing_skills.join(", ");
  const missingSkillsLines = doc.splitTextToSize(missingSkillsText, pageWidth - 2 * margin);
  doc.text(missingSkillsLines, margin, yPosition);
  yPosition += missingSkillsLines.length * lineHeight + 3;

  // Check page break
  if (yPosition > pageHeight - 40) {
    doc.addPage();
    yPosition = 20;
  }

  // Suggestions
  doc.setFontSize(12);
  doc.text("Improvement Suggestions", margin, yPosition);
  yPosition += 6;
  doc.setFontSize(10);
  analysis.suggestions.forEach((suggestion, index) => {
    const lines = doc.splitTextToSize(
      `${index + 1}. ${suggestion}`,
      pageWidth - 2 * margin - 5
    );
    doc.text(lines, margin + 5, yPosition);
    yPosition += lines.length * lineHeight;

    // Check page break
    if (yPosition > pageHeight - 20) {
      doc.addPage();
      yPosition = 20;
    }
  });

  // Generate filename
  const fileName = analysis.file_name
    ? analysis.file_name.replace(".pdf", "").replace(".txt", "")
    : "resume-analysis";

  // Save the PDF
  doc.save(`${fileName}_analysis_report.pdf`);
};
