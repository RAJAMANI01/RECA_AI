
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Upload,
  FileText,
  File,
  FileCheck2,
  X,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Fingerprint,
  LoaderCircle,
} from "lucide-react";

import API from "../api";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function UploadResume() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  const inputRef = useRef(null);
  const navigate = useNavigate();

  const previewUrl = useMemo(() => {
    if (!selectedFile || !selectedFile.name.toLowerCase().endsWith(".pdf")) {
      return null;
    }

    return URL.createObjectURL(selectedFile);
  }, [selectedFile]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function validateFile(file) {
    setError("");
    setMessage("");

    if (!file) return;

    const extension = file.name.split(".").pop().toLowerCase();
    const allowedExtensions = ["pdf", "docx"];

    if (!allowedExtensions.includes(extension)) {
      setError("Invalid file format. Please select a PDF or DOCX file.");
      return;
    }

    if (file.size === 0) {
      setError("This file is empty. Please select another resume.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size exceeds 10 MB. Please upload a smaller resume.");
      return;
    }

    setSelectedFile(file);
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    validateFile(file);

    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);

    const file = event.dataTransfer.files?.[0];
    validateFile(file);
  }

  function removeFile() {
    if (uploading) return;

    setSelectedFile(null);
    setError("");
    setMessage("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  async function handleContinue() {
    if (!selectedFile || uploading) return;

    setError("");
    setMessage("");

    let currentUser;

    try {
      currentUser = JSON.parse(
        localStorage.getItem("recai_demo_user")
      );
    } catch {
      currentUser = null;
    }

    if (!currentUser?.id) {
      setError("User session not found. Please login again.");
      return;
    }

    const formData = new FormData();

    formData.append("file", selectedFile);
    formData.append("user_id", String(currentUser.id));

    try {
      setUploading(true);
      setMessage(
        "Uploading and analyzing your resume. Please wait..."
      );

      const response = await API.post(
        "/upload-resume",
        formData
      );

      const result = response.data;

      if (!result.resume_id || !result.resume_data) {
        throw new Error("Invalid resume analysis response.");
      }

      localStorage.setItem(
        "recai_resume_id",
        String(result.resume_id)
      );

      localStorage.setItem(
        "recai_resume_data",
        JSON.stringify(result.resume_data)
      );

      localStorage.setItem(
        "recai_resume_filename",
        result.filename || selectedFile.name
      );

      setMessage("Resume analyzed successfully!");

      navigate("/avatar-setup");

    } catch (uploadError) {
      console.error("Resume upload error:", uploadError);

      const errorMessage =
        uploadError.response?.data?.detail ||
        uploadError.message ||
        "Unable to upload your resume. Please try again.";

      setError(errorMessage);
      setMessage("");

    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#090b0a] text-white">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-lime-400/10 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[130px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/[0.07] bg-[#090b0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300 text-black">
              <Fingerprint size={23} />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-wide">
                RECA<span className="text-lime-300">_AI</span>
              </h1>

              <p className="text-[9px] tracking-[0.25em] text-gray-500">
                YOUR DIGITAL IDENTITY
              </p>
            </div>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-lime-300"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-6 py-12 sm:py-16">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/[0.07] px-4 py-2">
            <Sparkles size={14} className="text-lime-300" />

            <span className="text-xs font-medium text-lime-200">
              LET'S BUILD YOUR DIGITAL IDENTITY
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Upload your{" "}
            <span className="text-lime-300">resume.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
            Start with your existing resume. RECA_AI will use it as the
            foundation for your interactive professional identity.
          </p>

        </div>

        {/* Progress */}
        <div className="mx-auto mt-12 flex max-w-xl items-center justify-center">

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-lime-300 text-black">
              <Upload size={17} />
            </div>

            <span className="text-xs font-semibold text-lime-300 sm:text-sm">
              Upload
            </span>
          </div>

          <div className="mx-3 h-px flex-1 bg-white/10" />

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-gray-500">
              <FileText size={16} />
            </div>

            <span className="text-xs text-gray-500 sm:text-sm">
              Profile
            </span>
          </div>

          <div className="mx-3 h-px flex-1 bg-white/10" />

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-gray-500">
              <Sparkles size={16} />
            </div>

            <span className="text-xs text-gray-500 sm:text-sm">
              Avatar
            </span>
          </div>

        </div>

        {/* Upload Card */}
        <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-white/10 bg-[#111511]/90 p-5 shadow-2xl shadow-black/30 sm:p-9">

          <div className="mb-7">
            <h3 className="text-xl font-bold">Your resume</h3>

            <p className="mt-2 text-sm text-gray-500">
              Upload your latest professional resume.
            </p>
          </div>

          {/* File Input */}
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            className="hidden"
            disabled={uploading}
          />

          {!selectedFile ? (

            <div
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              className={`flex min-h-72 flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-12 text-center transition ${
                dragging
                  ? "border-lime-300 bg-lime-300/10"
                  : "border-white/15 bg-white/[0.02] hover:border-lime-300/50 hover:bg-lime-300/[0.03]"
              }`}
            >

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-lime-300/20 bg-lime-300/10">
                <Upload size={29} className="text-lime-300" />
              </div>

              <h4 className="text-lg font-bold">
                Drag and drop your resume here
              </h4>

              <p className="mt-3 text-sm text-gray-500">
                or select a file from your computer
              </p>

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="mt-7 flex items-center gap-2 rounded-full bg-lime-300 px-7 py-3 font-bold text-black transition hover:bg-lime-200"
              >
                <FileText size={17} />
                Browse Files
              </button>

              <p className="mt-6 text-xs text-gray-500">
                Supported formats: PDF, DOCX
              </p>

              <p className="mt-1 text-xs text-gray-600">
                Maximum file size: 10 MB
              </p>

            </div>

          ) : (

            <div className="rounded-2xl border border-lime-300/25 bg-lime-300/[0.04] p-5">

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div className="flex min-w-0 items-center gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-lime-300/10">
                    {selectedFile.name.toLowerCase().endsWith(".pdf") ? (
                      <FileText size={26} className="text-lime-300" />
                    ) : (
                      <File size={26} className="text-lime-300" />
                    )}
                  </div>

                  <div className="min-w-0">

                    <div className="flex items-center gap-2">
                      <h4 className="truncate font-bold">
                        {selectedFile.name}
                      </h4>

                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-lime-300"
                      />
                    </div>

                    <p className="mt-1 text-xs text-gray-500">
                      {formatFileSize(selectedFile.size)} ·{" "}
                      {selectedFile.name.split(".").pop().toUpperCase()}
                    </p>

                    <p className="mt-1 text-xs text-lime-300">
                      Selected on this device
                    </p>

                  </div>
                </div>

                <div className="flex shrink-0 gap-2">

                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={uploading}
                    className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:border-lime-300/40 hover:text-lime-300 disabled:opacity-40"
                  >
                    <RefreshCw size={14} />
                    Replace
                  </button>

                  <button
                    type="button"
                    onClick={removeFile}
                    disabled={uploading}
                    aria-label="Remove selected resume"
                    className="rounded-lg border border-red-400/20 p-2 text-red-400 transition hover:bg-red-400/10 disabled:opacity-40"
                  >
                    <X size={17} />
                  </button>

                </div>

              </div>

              {/* PDF Preview */}
              {selectedFile.name.toLowerCase().endsWith(".pdf") && (

                <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-white">

                  <div className="flex items-center justify-between bg-[#1a201a] px-4 py-3">

                    <span className="text-xs font-semibold text-gray-300">
                      PDF Preview
                    </span>

                    <FileCheck2 size={16} className="text-lime-300" />

                  </div>

                  <iframe
                    title="Resume PDF Preview"
                    src={previewUrl}
                    className="h-[420px] w-full bg-white"
                  />

                </div>
              )}

              {/* DOCX Preview Message */}
              {!selectedFile.name.toLowerCase().endsWith(".pdf") && (

                <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">

                  <FileText size={22} className="shrink-0 text-lime-300" />

                  <p className="text-xs leading-6 text-gray-400">
                    Your Word document is selected. It will be processed by
                    the backend after you continue.
                  </p>

                </div>
              )}

            </div>
          )}

          {/* Error */}
          {error && (

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.06] p-4">

              <AlertCircle
                size={19}
                className="mt-0.5 shrink-0 text-red-400"
              />

              <p className="text-sm leading-6 text-red-300">
                {error}
              </p>

            </div>
          )}

          {/* Message */}
          {message && (

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-lime-300/20 bg-lime-300/[0.06] p-4">

              {uploading ? (
                <LoaderCircle
                  size={19}
                  className="mt-0.5 shrink-0 animate-spin text-lime-300"
                />
              ) : (
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-lime-300"
                />
              )}

              <p className="text-sm leading-6 text-lime-200">
                {message}
              </p>

            </div>
          )}

          {/* Security */}
          <div className="mt-7 flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">

            <ShieldCheck
              size={20}
              className="mt-0.5 shrink-0 text-lime-300"
            />

            <div>

              <h4 className="text-sm font-semibold">
                Your information matters
              </h4>

              <p className="mt-1 text-xs leading-6 text-gray-500">
                Your resume is sent to the RECA_AI backend for text extraction
                and AI analysis. Only information found in your uploaded
                resume should be used to build your professional profile.
              </p>

            </div>

          </div>

          {/* Continue */}
          <div className="mt-8 flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">

            <Link
              to="/"
              className="flex items-center gap-2 text-sm text-gray-500 transition hover:text-white"
            >
              <ArrowLeft size={16} />
              Back
            </Link>

            <button
              type="button"
              disabled={!selectedFile || uploading}
              onClick={handleContinue}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-lime-300 px-8 py-4 font-bold text-black transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >

              {uploading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Analyzing Resume...
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight size={18} />
                </>
              )}

            </button>

          </div>

        </div>

        <p className="mt-8 text-center text-xs text-gray-600">
          RECA_AI · Your Resume. Your Digital Identity.
        </p>

      </main>
    </div>
  );
}

export default UploadResume;
