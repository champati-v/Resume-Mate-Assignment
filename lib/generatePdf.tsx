import jsPDF from "jspdf";
import { FormData } from "../types/form";

export function generatePDF(formData: FormData) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });

  doc.setFontSize(18);
  doc.text(`${formData.name} Details`, 40, 60);

  doc.setFontSize(12);
  let y = 100;
  doc.text(`Name: ${formData.name || "-"}`, 40, y); y += 18;
  doc.text(`Email: ${formData.email || "-"}`, 40, y); y += 18;
  doc.text(`Phone: ${formData.phone || "-"}`, 40, y); y += 18;
  doc.text(`Position: ${formData.position || "-"}`, 40, y); y += 24;

  const desc = `Description: ${formData.description || "-"}`;
  const split = doc.splitTextToSize(desc, 500);
  doc.text(split, 40, y);

  doc.save(`${formData.name}-details.pdf`);
}
