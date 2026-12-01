"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { toPng } from "html-to-image";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaCamera,
  FaDownload,
  FaPrint,
  FaWhatsapp,
  FaTrashAlt,
  FaCheck,
  FaCheckCircle,
  FaClock,
  FaSearch,
  FaIdCard,
  FaUser,
  FaUsers,
  FaGraduationCap,
  FaSearchPlus,
  FaSearchMinus,
  FaInfoCircle,
  FaExclamationTriangle,
  FaExclamationCircle,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { EVENT } from "@/config/event";

const EXPORT_WIDTH = 1080;
const MAX_ZOOM = 2.5;

function formatStudentId(rawId) {
  const clean = String(rawId || "").trim();
  if (!clean) return "BMJ-AI-00000";
  if (clean.toUpperCase().startsWith("BMJ-AI-")) return clean.toUpperCase();
  return `BMJ-AI-${clean}`;
}

function formatFullName(name, guardianName) {
  const n = String(name || "").trim();
  const g = String(guardianName || "").trim();
  if (!n) return "STUDENT NAME";
  if (!g) return n;
  if (n.toLowerCase().includes(g.toLowerCase())) return n;
  return `${n} ${g}`;
}

function isApprovedStatus(status) {
  return String(status || "").trim().toLowerCase() === "approved";
}

export default function CourseStatusPage() {
  // Search & Lookup State
  const [phoneInput, setPhoneInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [matchedStudents, setMatchedStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Compulsory Photo Upload & Positioning State
  const [userImage, setUserImage] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const cardRef = useRef(null);
  const photoRef = useRef(null);
  const fileInputRef = useRef(null);
  const dragRef = useRef({ startX: 0, startY: 0, posX: 0, posY: 0, limit: 0 });

  const panLimit = (z) => ((photoRef.current?.offsetWidth || 0) * (z - 1)) / 2;
  const clamp = (v, limit) => Math.max(-limit, Math.min(limit, v));

  // Lookup student(s) by WhatsApp number
  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    const trimmed = phoneInput.trim();
    if (!trimmed) {
      setSearchError(
        "برائے مہربانی اپنا واٹس ایپ نمبر درج کریں۔ (Please enter your registered WhatsApp number)"
      );
      return;
    }

    setIsSearching(true);
    setSearchError("");
    setMatchedStudents([]);
    setSelectedStudent(null);

    try {
      const res = await fetch(`/api/course-status?phone=${encodeURIComponent(trimmed)}`);
      const data = await res.json();

      if (!res.ok || !data.success) {
        const msg =
          data.message ||
          "اس واٹس ایپ نمبر پر کوئی کورس رجسٹریشن نہیں ملی۔";
        setSearchError(msg);
        toast.error(msg);
      } else {
        setMatchedStudents(data.students);
        if (data.students.length === 1) {
          selectStudent(data.students[0]);
        } else {
          toast.info(
            `اس نمبر پر ${data.students.length} اسٹوڈنٹس کا ریکارڈ ملا ہے۔ برائے مہربانی اپنا نام منتخب کریں۔`
          );
        }
      }
    } catch (err) {
      console.error(err);
      setSearchError(
        "ریکارڈ چیک کرنے میں دشواری پیش آئی۔ برائے مہربانی دوبارہ کوشش کریں۔"
      );
    } finally {
      setIsSearching(false);
    }
  };

  const selectStudent = (student) => {
    setSelectedStudent(student);
    setSearchError("");
    setUserImage(null);
    setZoom(1);
    setPosition({ x: 0, y: 0 });
    if (fileInputRef.current) fileInputRef.current.value = "";

    if (isApprovedStatus(student.status)) {
      toast.success(`Approved! Welcome ${student.name}. Please upload your photo to generate your ID Card.`);
    } else {
      toast.warn(`Status Pending for ${student.name}. Please contact Management.`);
    }
  };

  const handleResetSearch = () => {
    setSelectedStudent(null);
    setMatchedStudents([]);
    setPhoneInput("");
    setSearchError("");
    setUserImage(null);
    setZoom(1);
    setPosition({ x: 0, y: 0 });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Compulsory Photo Handlers
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file (PNG or JPEG).");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Photo must be under 10MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setUserImage(reader.result);
      setZoom(1);
      setPosition({ x: 0, y: 0 });
      toast.success("Photo added! Your Student ID Card is ready to download.");
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setUserImage(null);
    setZoom(1);
    setPosition({ x: 0, y: 0 });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleZoomChange = (z) => {
    const newZoom = Math.min(MAX_ZOOM, Math.max(1, z));
    setZoom(newZoom);
    const limit = panLimit(newZoom);
    setPosition((p) => ({ x: clamp(p.x, limit), y: clamp(p.y, limit) }));
  };

  const startDrag = (e) => {
    if (!userImage) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      posX: position.x,
      posY: position.y,
      limit: panLimit(zoom),
    };
    setIsDragging(true);
  };

  const onDrag = useCallback((e) => {
    const d = dragRef.current;
    setPosition({
      x: clamp(d.posX + e.clientX - d.startX, d.limit),
      y: clamp(d.posY + e.clientY - d.startY, d.limit),
    });
  }, []);

  const endDrag = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    if (!isDragging) return;
    window.addEventListener("pointermove", onDrag);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    return () => {
      window.removeEventListener("pointermove", onDrag);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
  }, [isDragging, onDrag, endDrag]);

  const requireApprovedWithPhoto = () => {
    if (!selectedStudent || !isApprovedStatus(selectedStudent.status)) {
      toast.warn("Only Approved students can create a Student ID Card.");
      return false;
    }
    if (!userImage) {
      toast.error(
        "برائے مہربانی کارڈ ڈاؤن لوڈ کرنے سے پہلے اپنی تصویر اپلوڈ کریں۔ (Photo upload is required)"
      );
      fileInputRef.current?.click();
      return false;
    }
    return true;
  };

  // Export Card as Sharp 1080x1080 Square PNG
  const generateDataUrl = async () => {
    if (!cardRef.current) return null;
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const node = cardRef.current;
    return await toPng(node, {
      cacheBust: true,
      pixelRatio: EXPORT_WIDTH / node.offsetWidth,
      backgroundColor: "#EFE1F5",
    });
  };

  const onDownload = async () => {
    if (!requireApprovedWithPhoto()) return;

    setIsGenerating(true);
    const loadId = toast.loading("Generating your 1080×1080 Student ID Card...");
    try {
      const dataUrl = await generateDataUrl();
      if (!dataUrl) throw new Error("Could not capture card");

      const formattedId = formatStudentId(selectedStudent.studentId);
      const cleanName = selectedStudent.name
        .trim()
        .replace(/[^a-zA-Z0-9\u0600-\u06FF]+/g, "-");

      const link = document.createElement("a");
      link.download = `Student-ID-Card-${formattedId}-${cleanName || "Student"}.png`;
      link.href = dataUrl;
      link.click();

      toast.update(loadId, {
        render: "Student ID Card downloaded successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
    } catch (err) {
      console.error(err);
      toast.update(loadId, {
        render: "Download failed. Please try again.",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const onPrint = () => {
    if (!requireApprovedWithPhoto()) return;
    window.print();
  };

  const shareToWhatsApp = async () => {
    if (!requireApprovedWithPhoto()) return;
    const formattedId = formatStudentId(selectedStudent.studentId);
    const displayName = formatFullName(selectedStudent.name, selectedStudent.guardianName);
    const groupValue = selectedStudent.group || selectedStudent.classroom || "Assigned Group";

    const shareText = `Assalam-o-Alaikum! 🌸\n\nMy admission for *Ba Hunar Ba Ikhtiyar — AI Se Aamdani Tak (2-Month Online AI Course)* is *Approved*!\n\n🎓 *Student ID*: ${formattedId}\n👤 *Name*: ${displayName}\n👥 *Group*: ${groupValue}\n👩‍🏫 *Trainer*: Ms. Saba Vayani\n\nCheck your status & create your Student ID Card here: ${window.location.origin}/course-status`;

    if (navigator.share) {
      try {
        setIsGenerating(true);
        const dataUrl = await generateDataUrl();
        if (dataUrl) {
          const res = await fetch(dataUrl);
          const blob = await res.blob();
          const file = new File([blob], `student-card-${formattedId}.png`, {
            type: "image/png",
          });

          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: "BMJ Student ID Card — AI Se Aamdani Tak",
              text: shareText,
            });
            toast.success("Shared successfully!");
            setIsGenerating(false);
            return;
          }
        }
      } catch {
        // Fallback to WhatsApp link below
      } finally {
        setIsGenerating(false);
      }
    }

    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
  };

  const approved = selectedStudent && isApprovedStatus(selectedStudent.status);
  const formattedId = selectedStudent ? formatStudentId(selectedStudent.studentId) : "BMJ-AI-10001";
  const displayName = selectedStudent
    ? formatFullName(selectedStudent.name, selectedStudent.guardianName)
    : "STUDENT NAME";
  const groupLabel = selectedStudent
    ? selectedStudent.group || selectedStudent.classroom || "Assigned Group"
    : "AI-Group-01";

  return (
    <div className="min-h-screen bg-[#FFF9F0] text-[#3D2233] flex flex-col overflow-x-clip selection:bg-[#E9D7EB] selection:text-[#69083F]">
      <div className="no-print">
        <Navbar />
      </div>
      <ToastContainer position="top-center" theme="light" autoClose={2500} hideProgressBar />

      {/* Print Stylesheet */}
      <style jsx global>{`
        @media print {
          body {
            background: #ffffff !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .no-print,
          .Toastify {
            display: none !important;
          }
          .print-card-area {
            width: 100% !important;
            max-width: 580px !important;
            margin: 24px auto !important;
            box-shadow: none !important;
          }
        }
      `}</style>

      <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header */}
        <div className="no-print text-center mb-8 sm:mb-10 space-y-2.5">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="badge-burgundy">
              <FaGraduationCap className="text-xs" /> 2-Month Online AI Course
            </span>
            <span className="badge-gold">Ba Hunar Ba Ikhtiyar • AI Se Aamdani Tak</span>
          </div>

          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-black text-[#69083F] uppercase tracking-wide">
            Course Enrollment Status
          </h1>

          <p className="text-xs sm:text-sm text-[#3D2233]/80 max-w-xl mx-auto leading-relaxed">
            اپنا رجسٹرڈ واٹس ایپ نمبر درج کر کے کورس ایڈمیشن کا اسٹیٹس (Approved / Pending) چیک کریں۔
            اسٹیٹس Approved ہونے پر اپنی تصویر اپلوڈ کر کے اسٹوڈنٹ آئی ڈی کارڈ حاصل کریں۔
          </p>
        </div>

        {/* STEP 1: WHATSAPP NUMBER VERIFICATION */}
        <div className="no-print max-w-2xl mx-auto mb-10">
          <div className="panel-luxury p-6 sm:p-8 border border-[#D5A14A]/45 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="badge-burgundy text-[11px]">Step 1: Verify Enrollment</span>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#69083F] mt-1">
                  Enter Registered WhatsApp Number
                </h2>
              </div>

              {(selectedStudent || matchedStudents.length > 0) && (
                <button
                  type="button"
                  onClick={handleResetSearch}
                  className="text-xs font-bold text-[#69083F] underline hover:text-[#4D052E] cursor-pointer"
                >
                  Search Another Number
                </button>
              )}
            </div>

            <form onSubmit={handleSearch} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-emerald-600 text-lg">
                    <FaWhatsapp />
                  </div>
                  <input
                    type="text"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="e.g. 03213427387 or 3213427387"
                    className="w-full pl-11 pr-4 py-3.5 bg-white border border-[#D5A14A]/50 rounded-xl text-sm font-semibold text-[#3D2233] placeholder:text-[#3D2233]/40 focus:outline-none focus:ring-2 focus:ring-[#69083F] focus:border-transparent transition-all"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSearching}
                  className="btn-burgundy py-3.5 px-6 text-sm font-bold flex items-center justify-center gap-2 shrink-0"
                >
                  <FaSearch />
                  <span>{isSearching ? "Checking..." : "Check Status"}</span>
                </button>
              </div>

              {searchError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold leading-relaxed flex items-start gap-2">
                  <FaInfoCircle className="text-red-500 text-base shrink-0 mt-0.5" />
                  <span>{searchError}</span>
                </div>
              )}
            </form>

            {/* Multiple Students Selector (when same WhatsApp number has >1 records) */}
            {matchedStudents.length > 1 && (
              <div className="space-y-3 pt-4 border-t border-[#D5A14A]/25">
                <p className="text-xs font-bold text-[#69083F]">
                  اس واٹس ایپ نمبر پر {matchedStudents.length} رجسٹریشنز ملی ہیں۔ برائے مہربانی اپنا نام منتخب کریں:
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {matchedStudents.map((st) => {
                    const isApp = isApprovedStatus(st.status);
                    const isSelected = selectedStudent?.studentId === st.studentId;
                    const stGroup = st.group || st.classroom;
                    return (
                      <button
                        key={st.studentId}
                        type="button"
                        onClick={() => selectStudent(st)}
                        className={`text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${isSelected
                          ? "bg-[#FAF2F6] border-[#69083F] shadow-md"
                          : "bg-white border-[#D5A14A]/40 hover:border-[#69083F]"
                          }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-black text-[#3D2233] truncate">
                            {formatFullName(st.name, st.guardianName)}
                          </p>
                          <p className="text-xs font-bold text-[#69083F]">
                            {formatStudentId(st.studentId)}
                          </p>
                          {stGroup && (
                            <p className="text-[11px] text-[#3D2233]/70">
                              Group: {stGroup}
                            </p>
                          )}
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 border ${isApp
                            ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                            : "bg-amber-50 text-amber-700 border-amber-300"
                            }`}
                        >
                          {isApp ? "Approved" : "Pending"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RESULT SECTION: PENDING STATUS */}
        {selectedStudent && !approved && (
          <div className="max-w-xl mx-auto panel-luxury p-7 sm:p-10 border-2 border-amber-400/70 text-center space-y-5 animate-in fade-in duration-300">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 border-2 border-amber-400 text-amber-600 flex items-center justify-center text-3xl shadow-sm">
              <FaClock />
            </div>

            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300">
                <FaExclamationTriangle className="text-[11px]" /> Status: Pending
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-black text-[#3D2233] pt-1">
                {displayName}
              </h2>
              <p className="text-xs font-bold text-[#69083F]">
                Student ID: {formattedId}
                {selectedStudent.group || selectedStudent.classroom
                  ? ` • Group: ${selectedStudent.group || selectedStudent.classroom}`
                  : ""}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/90 border border-amber-200 space-y-2 text-sm text-amber-950 font-medium leading-relaxed">
              <p className="font-bold text-base text-[#69083F]">
                Please Contact Management
              </p>
              <p className="text-xs sm:text-sm">
                Your enrollment status is currently <strong>Pending</strong>. Student ID Card generation will be enabled once your verification &amp; fee approval are completed by Management.
              </p>
              <p dir="rtl" className="text-xs sm:text-sm font-semibold text-[#3D2233] pt-1">
                آپ کا ایڈمیشن اسٹیٹس ابھی زیرِ غور (Pending) ہے۔ تصدیق اور اپروول کے لیے برائے مہربانی مینجمنٹ سے رابطہ کریں۔
              </p>
            </div>

            {EVENT.links.whatsappCommunityUrl && (
              <div className="pt-1">
                <a
                  href={EVENT.links.whatsappCommunityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp inline-flex items-center justify-center gap-2 text-xs sm:text-sm py-3 px-6"
                >
                  <FaWhatsapp className="text-base" />
                  <span>Join Official WhatsApp Community</span>
                </a>
              </div>
            )}
          </div>
        )}

        {/* RESULT SECTION: APPROVED STATUS -> 1:1 SQUARE STUDENT ID CARD STUDIO */}
        {selectedStudent && approved && (
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start animate-in fade-in duration-300">
            {/* LEFT: 1:1 SQUARE STUDENT ID CARD PREVIEW (MATCHES UPLOADED SQUARE MOCKUP) */}
            <div className="lg:col-span-6 w-full max-w-[520px] mx-auto lg:sticky lg:top-24 print-card-area">
              <div
                style={{ containerType: "inline-size" }}
                className="w-full drop-shadow-2xl rounded-[28px] overflow-hidden"
              >
                <div
                  ref={cardRef}
                  className="relative w-full overflow-hidden select-none flex flex-col justify-between"
                  style={{
                    aspectRatio: "1 / 1",
                    background: [
                      "radial-gradient(ellipse at 15% 20%, rgba(255, 250, 253, 0.96) 0%, transparent 55%)",
                      "radial-gradient(ellipse at 85% 80%, rgba(226, 200, 235, 0.9) 0%, transparent 55%)",
                      "linear-gradient(135deg, #FAF2FB 0%, #EFE1F5 50%, #E6CEF0 100%)",
                    ].join(", "),
                    border: "0.75cqw solid #D5A14A",
                    borderRadius: "3cqw",
                  }}
                >
                  {/* Subtle Circuit-Board Corner Lines */}
                  <svg
                    viewBox="0 0 800 800"
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
                    preserveAspectRatio="none"
                  >
                    <g stroke="#9B6BA5" strokeWidth="1.4" fill="none">
                      <polyline points="0,255 95,255 125,220 190,220" />
                      <circle cx="194" cy="220" r="3.5" fill="#9B6BA5" />
                      <polyline points="0,295 75,295 105,330 165,330" />
                      <circle cx="169" cy="330" r="3.5" fill="#9B6BA5" />
                      <polyline points="800,245 705,245 675,215 615,215" />
                      <circle cx="611" cy="215" r="3.5" fill="#9B6BA5" />
                      <polyline points="800,285 720,285 690,315 630,315" />
                      <circle cx="626" cy="315" r="3.5" fill="#9B6BA5" />
                    </g>
                  </svg>

                  {/* Bottom Right Burgundy & Gold Corner Swoosh */}
                  <div
                    className="absolute -bottom-[7cqw] -right-[7cqw] pointer-events-none"
                    style={{
                      width: "34cqw",
                      height: "15cqw",
                      background: "linear-gradient(135deg, #7A104B 0%, #4D052E 100%)",
                      borderTop: "1cqw solid #D5A14A",
                      borderRadius: "60% 0 0 0",
                      transform: "rotate(-14deg)",
                    }}
                  />

                  {/* TOP HEADER BAR: BMJ LOGO | BANTVA MEMON JAMAT + RISE N SHINE | RISE N SHINE LOGO */}
                  <div
                    className="relative z-10 flex items-center justify-between bg-white/95"
                    style={{ padding: "1.6cqw 3cqw 1.4cqw 3cqw" }}
                  >
                    {/* BMJ Logo + Vertical Divider */}
                    <div className="flex items-center" style={{ gap: "1.8cqw" }}>
                      <div
                        className="relative shrink-0 flex items-center justify-center"
                        style={{ width: "15cqw", height: "11cqw" }}
                      >
                        <Image
                          src={EVENT.assets.bmjLogo}
                          alt="Bantva Memon Jamat"
                          fill
                          priority
                          className="object-contain"
                        />
                      </div>
                      <span
                        className="block bg-[#D5A14A]"
                        style={{ width: "0.24cqw", height: "8cqw" }}
                      />
                    </div>

                    {/* Center Organizers Title */}
                    <div className="text-center flex-1 px-1.5">
                      <p
                        className="font-serif-luxury font-black text-[#4D052E] uppercase leading-tight"
                        style={{ fontSize: "3.1cqw" }}
                      >
                        BANTVA MEMON JAMAT (REGISTERED)
                      </p>
                      <div className="flex items-center justify-center gap-1.5 mt-1">
                        <span
                          className="block h-[0.22cqw] bg-[#D5A14A]"
                          style={{ width: "4.5cqw" }}
                        />
                        <span
                          className="inline-block rounded-full bg-[#FCF4E4] border border-[#D5A14A] text-[#4D052E] font-bold italic whitespace-nowrap"
                          style={{
                            fontSize: "2.1cqw",
                            padding: "0.35cqw 2.4cqw",
                          }}
                        >
                          In collaboration with{" "}
                          <span className="font-black not-italic">RISE N SHINE</span>
                        </span>
                        <span
                          className="block h-[0.22cqw] bg-[#D5A14A]"
                          style={{ width: "4.5cqw" }}
                        />
                      </div>
                    </div>

                    {/* Rise N Shine Logo */}
                    <div
                      className="relative shrink-0 rounded-full overflow-hidden border border-[#D5A14A] shadow-xs"
                      style={{ width: "11cqw", height: "11cqw" }}
                    >
                      <Image
                        src={EVENT.assets.riseNShineLogo}
                        alt="Rise N Shine"
                        fill
                        priority
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* BURGUNDY BANNER RIBBON: STUDENT ID CARD */}
                  <div
                    className="relative z-10 flex items-center justify-center gap-3"
                    style={{
                      background: "linear-gradient(90deg, #4D052E 0%, #69083F 50%, #4D052E 100%)",
                      borderTop: "0.4cqw solid #D5A14A",
                      borderBottom: "0.4cqw solid #D5A14A",
                      padding: "1.1cqw 3cqw",
                    }}
                  >
                    <span
                      className="block bg-[#D5A14A]"
                      style={{ width: "13cqw", height: "0.28cqw" }}
                    />
                    <h2
                      className="font-black uppercase text-white tracking-[0.1em] leading-none"
                      style={{ fontSize: "4.4cqw" }}
                    >
                      STUDENT ID CARD
                    </h2>
                    <span
                      className="block bg-[#D5A14A]"
                      style={{ width: "13cqw", height: "0.28cqw" }}
                    />
                  </div>

                  {/* MAIN BODY AREA */}
                  <div
                    className="relative z-10 flex-1 flex flex-col justify-between"
                    style={{ padding: "1.8cqw 3.4cqw 2cqw 3.4cqw" }}
                  >
                    {/* CENTERED COURSE CAPSULE WITH GOLDEN SUNBURSTS */}
                    <div className="flex items-center justify-center" style={{ gap: "1.8cqw" }}>
                      {/* Left Golden Burst */}
                      <div className="flex flex-col items-end gap-[0.5cqw] text-[#D5A14A]">
                        <span className="block w-[2.2cqw] h-[0.35cqw] bg-[#D5A14A] rotate-12 rounded-full" />
                        <span className="block w-[2.8cqw] h-[0.4cqw] bg-[#D5A14A] rounded-full" />
                        <span className="block w-[2.2cqw] h-[0.35cqw] bg-[#D5A14A] -rotate-12 rounded-full" />
                      </div>

                      <div
                        className="text-center rounded-full shadow-xs flex-1 max-w-[68cqw]"
                        style={{
                          background: "linear-gradient(180deg, #FFFDF8 0%, #FAF0DD 100%)",
                          border: "0.35cqw solid #D5A14A",
                          padding: "0.9cqw 2.4cqw",
                        }}
                      >
                        <p
                          className="font-black italic uppercase text-[#4D052E] leading-tight tracking-wide"
                          style={{ fontSize: "3.4cqw" }}
                        >
                          BA HUNAR BA IKHTIYAR
                        </p>
                        <div className="my-[0.4cqw] flex justify-center">
                          <span
                            className="inline-block rounded-full text-white font-black italic uppercase tracking-wider"
                            style={{
                              background: "linear-gradient(90deg, #69083F 0%, #4D052E 100%)",
                              fontSize: "2.5cqw",
                              padding: "0.35cqw 3.5cqw",
                            }}
                          >
                            AI SE AAMDANI TAK
                          </span>
                        </div>
                        <p
                          className="font-black uppercase text-[#4D052E] tracking-wider"
                          style={{ fontSize: "2.1cqw" }}
                        >
                          2-MONTH ONLINE AI COURSE
                        </p>
                      </div>

                      {/* Right Golden Burst */}
                      <div className="flex flex-col items-start gap-[0.5cqw] text-[#D5A14A]">
                        <span className="block w-[2.2cqw] h-[0.35cqw] bg-[#D5A14A] -rotate-12 rounded-full" />
                        <span className="block w-[2.8cqw] h-[0.4cqw] bg-[#D5A14A] rounded-full" />
                        <span className="block w-[2.2cqw] h-[0.35cqw] bg-[#D5A14A] rotate-12 rounded-full" />
                      </div>
                    </div>

                    {/* MIDDLE ROW: PHOTO BOX (LEFT) + NAME / STUDENT ID / GROUP (RIGHT) */}
                    <div className="flex items-stretch my-[1.4cqw]" style={{ gap: "2.8cqw" }}>
                      {/* Photo Box */}
                      <div
                        ref={photoRef}
                        onPointerDown={startDrag}
                        onClick={() => !userImage && fileInputRef.current?.click()}
                        className="relative shrink-0 overflow-hidden flex flex-col items-center justify-center shadow-sm"
                        style={{
                          width: "28cqw",
                          height: "31cqw",
                          borderRadius: "2.4cqw",
                          border: "0.4cqw solid #D5A14A",
                          background: userImage
                            ? "#F4E4EB"
                            : "linear-gradient(180deg, #FDF8FD 0%, #EFE0F4 100%)",
                          cursor: userImage ? (isDragging ? "grabbing" : "grab") : "pointer",
                          touchAction: userImage ? "none" : "auto",
                        }}
                      >
                        {userImage ? (
                          <Image
                            src={userImage}
                            alt="Student Photo"
                            fill
                            unoptimized
                            draggable={false}
                            className="object-cover pointer-events-none"
                            style={{
                              transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
                            }}
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-between w-full h-full pt-[2cqw] pb-[1.2cqw]">
                            <svg
                              viewBox="0 0 120 128"
                              className="w-[74%] h-auto"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M60 12C39 12 24 27 24 49C24 64 16 86 10 108C25 117 42 121 60 121C78 121 95 117 110 108C104 86 96 64 96 49C96 27 81 12 60 12Z"
                                fill="#B890BD"
                              />
                              <ellipse cx="60" cy="48" rx="19" ry="23" fill="#EFE1F2" />
                              <path
                                d="M36 53C38 71 48 83 60 87C72 83 82 71 84 53C87 69 92 86 97 104C85 110 73 113 60 113C47 113 35 110 23 104C28 86 33 69 36 53Z"
                                fill="#C6A2CB"
                              />
                              <path
                                d="M41 72C48 79 56 84 68 89"
                                stroke="#EFE1F2"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                              />
                            </svg>
                            <span
                              className="font-black uppercase tracking-wider text-[#69083F]"
                              style={{ fontSize: "2.3cqw" }}
                            >
                              UPLOAD PHOTO *
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Right Info Stack: STUDENT NAME, STUDENT ID, GROUP */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between" style={{ gap: "1.6cqw" }}>
                        {/* STUDENT NAME */}
                        <div
                          className="rounded-xl flex items-center shadow-xs flex-1"
                          style={{
                            background: "#FFFDF9",
                            border: "0.32cqw solid #D5A14A",
                            padding: "1.2cqw 2.4cqw",
                          }}
                        >
                          <p
                            className="font-black uppercase text-[#4D052E] truncate w-full leading-none"
                            style={{ fontSize: "3.7cqw", letterSpacing: "0.02em" }}
                          >
                            {displayName}
                          </p>
                        </div>

                        {/* STUDENT ID */}
                        <div
                          className="rounded-xl overflow-hidden flex items-center shadow-xs"
                          style={{
                            background: "#FFFDF9",
                            border: "0.32cqw solid #D5A14A",
                          }}
                        >
                          <div
                            className="font-black uppercase text-[#4D052E] shrink-0"
                            style={{
                              width: "36%",
                              background: "#E7D5EC",
                              padding: "1.1cqw 1.6cqw",
                              fontSize: "2.3cqw",
                            }}
                          >
                            STUDENT ID
                          </div>
                          <div
                            className="font-black text-[#4D052E] uppercase tracking-wide truncate"
                            style={{
                              padding: "1.1cqw 1.8cqw",
                              fontSize: "2.7cqw",
                            }}
                          >
                            {formattedId}
                          </div>
                        </div>

                        {/* GROUP */}
                        <div
                          className="rounded-xl overflow-hidden flex items-center shadow-xs"
                          style={{
                            background: "#FFFDF9",
                            border: "0.32cqw solid #D5A14A",
                          }}
                        >
                          <div
                            className="font-black uppercase text-[#4D052E] shrink-0"
                            style={{
                              width: "36%",
                              background: "#E7D5EC",
                              padding: "1.1cqw 1.6cqw",
                              fontSize: "2.3cqw",
                            }}
                          >
                            GROUP
                          </div>
                          <div
                            className="font-black text-[#4D052E] truncate"
                            style={{
                              padding: "1.1cqw 1.8cqw",
                              fontSize: "2.6cqw",
                            }}
                          >
                            {groupLabel}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* STATUS PILLS: REGISTERED STUDENT | LIVE ONLINE */}
                    <div
                      className="flex items-center justify-center my-[0.6cqw]"
                      style={{ gap: "2.4cqw" }}
                    >
                      <div
                        className="rounded-full flex items-center overflow-hidden shadow-xs"
                        style={{
                          background: "#FFFDF9",
                          border: "0.3cqw solid #D5A14A",
                          paddingRight: "2.2cqw",
                          gap: "1.3cqw",
                        }}
                      >
                        <span
                          className="flex items-center justify-center bg-[#69083F] text-white"
                          style={{
                            padding: "0.85cqw 1.5cqw",
                            fontSize: "2.6cqw",
                          }}
                        >
                          <FaGraduationCap />
                        </span>
                        <span
                          className="font-black italic uppercase text-[#4D052E] whitespace-nowrap"
                          style={{ fontSize: "2.35cqw" }}
                        >
                          REGISTERED STUDENT
                        </span>
                      </div>

                      <span
                        className="block bg-[#D5A14A] shrink-0"
                        style={{ width: "0.24cqw", height: "3.8cqw" }}
                      />

                      <div
                        className="rounded-full text-white font-black italic uppercase tracking-wider shadow-xs whitespace-nowrap"
                        style={{
                          background: "linear-gradient(90deg, #69083F 0%, #4D052E 100%)",
                          border: "0.28cqw solid #D5A14A",
                          padding: "0.8cqw 2.8cqw",
                          fontSize: "2.35cqw",
                        }}
                      >
                        LIVE ONLINE
                      </div>
                    </div>

                    {/* LARGE BURGUNDY TRAINER BANNER (MATCHING SQUARE MOCKUP) */}
                    <div
                      className="rounded-2xl text-center shadow-md my-[0.8cqw]"
                      style={{
                        background: "linear-gradient(135deg, #5C0636 0%, #3E0324 100%)",
                        border: "0.4cqw solid #D5A14A",
                        padding: "1.1cqw 2cqw 1.3cqw 2cqw",
                      }}
                    >
                      <div className="flex items-center justify-center gap-2 mb-[0.2cqw]">
                        <span
                          className="block bg-[#D5A14A]"
                          style={{ width: "12cqw", height: "0.2cqw" }}
                        />
                        <span
                          className="font-black italic uppercase text-white tracking-[0.2em]"
                          style={{ fontSize: "2.2cqw" }}
                        >
                          TRAINER
                        </span>
                        <span
                          className="block bg-[#D5A14A]"
                          style={{ width: "12cqw", height: "0.2cqw" }}
                        />
                      </div>
                      <p
                        className="font-black italic text-[#FFF4DC] leading-tight tracking-tight"
                        style={{ fontSize: "6.4cqw" }}
                      >
                        Ms. Saba Vayani
                      </p>
                    </div>

                    {/* POWERED BY FOOTER */}
                    <div className="flex items-center justify-center gap-2 mt-[0.4cqw]">
                      <span
                        className="block bg-[#D5A14A]"
                        style={{ width: "12cqw", height: "0.2cqw" }}
                      />
                      <p
                        className="font-black italic text-[#4D052E] tracking-wide"
                        style={{ fontSize: "2.2cqw" }}
                      >
                        Powered by Bantva Youth Wing
                      </p>
                      <span
                        className="block bg-[#D5A14A]"
                        style={{ width: "12cqw", height: "0.2cqw" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <p className="no-print text-center text-xs text-[#3D2233]/70 mt-3 font-medium">
                Square 1080 × 1080 Student ID Card • Upload your photo to download or print
              </p>
            </div>

            {/* RIGHT: VERIFIED DETAILS, COMPULSORY PHOTO UPLOAD & EXPORT ACTIONS */}
            <div className="no-print lg:col-span-6 space-y-6">
              <div className="panel-luxury p-6 sm:p-7 border border-[#D5A14A]/45 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                    <FaCheckCircle className="text-emerald-600" /> Status: Approved
                  </span>
                  <span className="text-xs font-black text-[#69083F]">
                    {formattedId}
                  </span>
                </div>

                {/* Locked Verified Student Details */}
                <div className="space-y-3 pt-1">
                  <div className="space-y-1">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#69083F]">
                      Student Name (Verified)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-[#69083F]/60">
                        <FaUser />
                      </div>
                      <input
                        type="text"
                        value={displayName}
                        readOnly
                        disabled
                        className="w-full pl-10 pr-4 py-2.5 bg-[#FAF2F6] border border-[#D5A14A]/40 rounded-xl text-sm font-bold text-[#3D2233] cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#69083F]">
                        Student ID
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-[#69083F]/60">
                          <FaIdCard />
                        </div>
                        <input
                          type="text"
                          value={formattedId}
                          readOnly
                          disabled
                          className="w-full pl-9 pr-3 py-2.5 bg-[#FAF2F6] border border-[#D5A14A]/40 rounded-xl text-xs font-black text-[#69083F] cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#69083F]">
                        Group
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-[#69083F]/60">
                          <FaUsers />
                        </div>
                        <input
                          type="text"
                          value={groupLabel}
                          readOnly
                          disabled
                          className="w-full pl-9 pr-3 py-2.5 bg-[#FAF2F6] border border-[#D5A14A]/40 rounded-xl text-xs font-bold text-[#3D2233] cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compulsory Photo Upload */}
                <div className="space-y-2 pt-3 border-t border-[#D5A14A]/20">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#69083F]">
                      Student Photo <span className="text-red-600">* (Required)</span>
                    </label>
                    {userImage && (
                      <button
                        type="button"
                        onClick={removePhoto}
                        className="text-xs text-red-600 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <FaTrashAlt className="text-[10px]" /> Remove photo
                      </button>
                    )}
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                  {!userImage ? (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-[#69083F]/50 bg-[#FAF2F6] hover:bg-[#E9D7EB]/50 rounded-2xl p-5 text-center cursor-pointer transition-colors space-y-2"
                    >
                      <div className="w-11 h-11 rounded-full bg-[#69083F] border-2 border-[#D5A14A] text-[#FFF9F0] flex items-center justify-center mx-auto text-lg shadow-sm">
                        <FaCamera />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-black text-[#69083F]">
                          Upload Your Photo to Enable Card Download *
                        </p>
                        <p className="text-[11px] text-[#3D2233]/75">
                          PNG or JPEG up to 10MB • Processed locally in your browser
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="panel-sage p-4 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#3D2233] flex items-center gap-1.5">
                          <FaCheck className="text-emerald-600 text-xs" /> Photo uploaded (drag image to adjust)
                        </span>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="text-xs font-bold text-[#69083F] underline cursor-pointer"
                        >
                          Change
                        </button>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-semibold text-[#3D2233]">
                          <span>Zoom</span>
                          <span>{Math.round(zoom * 100)}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FaSearchMinus className="text-xs text-[#69083F]" />
                          <input
                            type="range"
                            min="1"
                            max={MAX_ZOOM}
                            step="0.05"
                            value={zoom}
                            onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
                            className="w-full accent-[#69083F] cursor-pointer"
                          />
                          <FaSearchPlus className="text-xs text-[#69083F]" />
                        </div>
                      </div>
                    </div>
                  )}

                  {!userImage && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-2">
                      <FaExclamationCircle className="text-amber-600 shrink-0 text-sm" />
                      <span>Photo is compulsory. Please upload your photo first to download your Student ID Card.</span>
                    </div>
                  )}
                </div>

                {/* Download / Print / Share Buttons */}
                <div className="space-y-3 pt-4 border-t border-[#D5A14A]/20">
                  <button
                    type="button"
                    onClick={onDownload}
                    disabled={isGenerating}
                    className={`btn-burgundy w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2 ${!userImage ? "opacity-60" : ""
                      }`}
                  >
                    <FaDownload />
                    <span>{isGenerating ? "Preparing Card..." : "Download Student ID Card (PNG)"}</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={onPrint}
                      className={`btn-gold-outline py-3 px-4 text-xs font-bold flex items-center justify-center gap-2 ${!userImage ? "opacity-60" : ""
                        }`}
                    >
                      <FaPrint />
                      <span>Print / PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={shareToWhatsApp}
                      disabled={isGenerating}
                      className={`btn-whatsapp py-3 px-4 text-xs font-bold flex items-center justify-center gap-2 ${!userImage ? "opacity-60" : ""
                        }`}
                    >
                      <FaWhatsapp className="text-base" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}
