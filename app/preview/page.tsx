"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { generatePDF } from "../../lib/generatePdf";
import type { FormData } from "../../types/form";
import { ArrowLeft, Download } from "lucide-react";

export default function PreviewPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData | null>(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("formData");
      if (raw) setFormData(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to read sessionStorage", e);
    }
  }, []);

  async function handleDownload() {
    setDownloading(true);

    try {
      if (formData) {
        generatePDF(formData);
      }
    } catch (e) {
      console.error("Download failed", e);
    } finally {
      setDownloading(false);
    }
  }

  if (!formData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-lg font-semibold">No data to preview</h2>
        <p className="mt-2 text-sm text-gray-600">Please fill the form first.</p>
        <button
          onClick={() => router.push("/")}
          className="cursor-pointer mt-4 px-4 py-2 rounded text-white bg-gradient-to-r from-green-600 to-green-900"
        >
          Back to form
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">

      <div className="w-full max-w-2xl mb-4">
        <button
          onClick={() => router.push("/")}
          className="flex items-center text-gray-700 hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>


      <div className="w-full max-w-2xl bg-white border shadow-md rounded-md p-6">
        <div className="space-y-4">
          <Row label="Name:" value={formData.name} />
          <Row label="Email:" value={formData.email} />
          <Row label="Phone Number:" value={formData.phone} />
          <Row label="Position:" value={formData.position} />
          <Row
            label="Description:"
            value={formData.description}
            multiline = {true}
          />
        </div>
      </div>

      <button
        onClick={handleDownload}
        className="cursor-pointer mt-6 w-full max-w-2xl flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-gradient-to-r from-green-600 to-green-900 text-white text-lg font-medium hover:bg-green-800"
      >
        <Download className="h-5 w-5" />
        {downloading ? "DOWNLOADING..." : "DOWNLOAD PDF"}
      </button>
    </div>
  );
}


function Row({ label, value, multiline }: { label: string; value: string; multiline?: boolean }) {
  return (
    <div className="flex items-start">
      <span className="w-40 font-semibold">{label}</span>
      <span className={`text-gray-700 ${multiline ? "whitespace-pre-wrap" : ""}`}>
        {value || "-"}
      </span>
    </div>
  );
}
