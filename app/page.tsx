"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { generatePDF } from "../lib/generatePdf";
import { User2Icon, MailIcon, PhoneCall, BriefcaseBusinessIcon, Eye, DownloadIcon, Undo2Icon } from "lucide-react";

export default function HomePage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    description: "",
  });

  const [downloading, setDownloading] = useState(false);

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      position: "",
      description: "",
    });
    sessionStorage.removeItem("formData");
  }

  useEffect(() => {
    const saved = sessionStorage.getItem("formData");
    if (saved) {
      setForm(JSON.parse(saved));
    }
  }, []);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});


  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }


  function validate() {
    let newErrors: { [key: string]: string } = {};
    if (!form.name) newErrors.name = "Name is required";
    if (!form.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = "Valid email required";
    if (form.phone.replace(/\D/g, "").length < 10) newErrors.phone = "Please enter a valid phone number (atleast 10 digits)";
    if (!form.position) newErrors.position = "Position is required";
    if (!form.description) newErrors.description = "Description is required";
    return newErrors;
  }

  function handleView() {
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      sessionStorage.setItem("formData", JSON.stringify(form));
      router.push("/preview");
    }
  }

  function handleDownload() {
    try{
      setDownloading(true);
      const newErrors = validate();
      setErrors(newErrors);
      if (Object.keys(newErrors).length === 0) {
        generatePDF(form);
      }
    } catch (error) {
      console.error("Download failed", error);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full px-4 md:px-0 max-w-xl space-y-5">
        <h1 className="text-center text-3xl font-bold">Add Your Details</h1>
        <InputField
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. John Doe"
          icon={<User2Icon size={16} />}
          error={errors.name}
        />

        <InputField
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="e.g. johndoe@example.com"
          icon={<MailIcon size={16} />}
          error={errors.email}
        />

        <InputField
          label="Phone"
          name="phone"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value.replace(/\D/g, "") }) 
          }
          placeholder="e.g. (220) 222-20002"
          icon={<PhoneCall size={16} />}
          error={errors.phone}
        />

        <InputField
          label="Position"
          name="position"
          value={form.position}
          onChange={handleChange}
          placeholder="e.g. Junior Front end Developer"
          icon={<BriefcaseBusinessIcon size={16} />}
          error={errors.position}
        />

        <div>
          <label className="block font-semibold">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="e.g. Work experiences"
              className="mt-1 block w-full border rounded px-3 py-2 min-h-[80px] resize-vertical"
            />
          {errors.description && <p className="text-red-500 text-sm">*{errors.description}</p>}
        </div>

        <div className="flex flex-col md:flex-row gap-3 mt-6">
          <button
            onClick={handleView}
            className="cursor-pointer flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded bg-gradient-to-r from-green-600 to-green-900 text-white"
          >
            <Eye size={16} />
            VIEW PDF
          </button>

          <button
            onClick={handleDownload}
            className="cursor-pointer flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded border text-white bg-gradient-to-r from-green-600 to-green-900"
          >
            <DownloadIcon size={16} />
            {downloading ? "DOWNLOADING..." : "DOWNLOAD PDF"}
          </button>
        </div>

        <div className="flex justify-center">
          <button onClick={resetForm} className="cursor-pointer flex items-center justify-center gap-1 text-center text-sm text-gray-600 underline">
            Reset Form <Undo2Icon size={16} />  
          </button>
        </div>
      </div>
    </div>
  );
}

function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  icon,
  error,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  icon: React.ReactNode;
  error?: string;
}) {
  return (
    <div>
      <label className="block font-semibold">{label}</label>
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center px-3 text-gray-400">
          {icon}
        </span>
        <input
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="pl-10 mt-1 block w-full border rounded px-3 py-2"
        />
      </div>
      {error && <p className="text-red-500 text-sm">*{error}</p>}
    </div>
  );
}
