"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { toPng } from "html-to-image";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaCamera,
  FaDownload,
  FaUser,
  FaWhatsapp,
  FaTrashAlt,
  FaShareAlt,
  FaCheck,
  FaBriefcase,
  FaSearchPlus,
  FaSearchMinus,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { EVENT } from "@/config/event";

const EXPORT_SIZE = 1080;
const MAX_ZOOM = 2.5;

export default function DPPage() {
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [userImage, setUserImage] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const dpRef = useRef(null);
  const photoRef = useRef(null);
  const fileInputRef = useRef(null);
  const dragRef = useRef({ startX: 0, startY: 0, posX: 0, posY: 0, limit: 0 });

  // Pan boundary clamp for photo zoom
  const panLimit = (z) => ((photoRef.current?.offsetWidth || 0) * (z - 1)) / 2;
  const clamp = (v, limit) => Math.max(-limit, Math.min(limit, v));

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload a valid image file (PNG or JPEG).");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Image file must be under 10MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setUserImage(reader.result);
      setZoom(1);
      setPosition({ x: 0, y: 0 });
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

  // Drag interaction for photo repositioning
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

  const generateDataUrl = async () => {
    if (!dpRef.current) return null;
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const node = dpRef.current;
    return await toPng(node, {
      cacheBust: true,
      pixelRatio: EXPORT_SIZE / node.offsetWidth,
      backgroundColor: "#FFF9F0",
    });
  };

  const onDownload = async () => {
    if (!name.trim()) {
      toast.warn("Please enter your name first");
      return;
    }
    setIsGenerating(true);
    const loadId = toast.loading("Generating your high-resolution DP...");
    try {
      const dataUrl = await generateDataUrl();
      if (!dataUrl) throw new Error("Could not capture DP");

      const link = document.createElement("a");
      const cleanName = name.trim().replace(/[^a-zA-Z0-9\u0600-\u06FF]+/g, "-");
      link.download = `Ba-Hunar-Ba-Ikhtiyar-DP-${cleanName || "Attendee"}.png`;
      link.href = dataUrl;
      link.click();
      toast.update(loadId, {
        render: "DP downloaded successfully! 🌸",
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

  const shareToWhatsApp = async () => {
    if (!name.trim()) {
      toast.warn("Please enter your name first");
      return;
    }

    const shareText = `Assalam-o-Alaikum! 🌸\n\nI'm attending *Ba Hunar Ba Ikhtiyar (با ہنر با اختیار)* — Free AI Masterclass for Women organized by Bantva Memon Jamat & Rise N Shine.\n\n📅 Sunday, 15 November 2026 • 3:30 PM\n📍 Hoor Bai Hajiani Bantva Memon Community Hall\n\nMake your customized DP here: ${window.location.origin}/dp`;

    // Try Web Share API with file attachment if supported
    if (navigator.share) {
      try {
        setIsGenerating(true);
        const dataUrl = await generateDataUrl();
        if (dataUrl) {
          const res = await fetch(dataUrl);
          const blob = await res.blob();
          const file = new File([blob], "ba-hunar-attendee-dp.png", { type: "image/png" });

          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: "Ba Hunar Ba Ikhtiyar Attendee DP",
              text: shareText,
            });
            toast.success("Shared successfully!");
            setIsGenerating(false);
            return;
          }
        }
      } catch (e) {
        // Fallback to text link share
      } finally {
        setIsGenerating(false);
      }
    }

    // Standard WhatsApp text link fallback
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
  };

  const initials = name.trim()
    ? name
        .trim()
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "★";

  return (
    <div className="min-h-screen bg-[#FFF9F0] text-[#3D2233] flex flex-col overflow-x-clip selection:bg-[#E9D7EB] selection:text-[#69083F]">
      <Navbar showBack />
      <ToastContainer position="top-center" theme="light" autoClose={2500} hideProgressBar />

      <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 space-y-2">
          <span className="badge-burgundy">Live Attendee DP Generator</span>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-black text-[#69083F] uppercase tracking-wide">
            Make Your Event DP
          </h1>
          <p className="text-xs sm:text-sm text-[#3D2233]/80 max-w-lg mx-auto">
            Personalize your attendance badge with your name and optional photo. Photo upload is optional — you can also generate an elegant name-only DP.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* PREVIEW CANVAS CONTAINER (1:1 Aspect Ratio) */}
          <div className="lg:col-span-6 w-full max-w-[460px] mx-auto lg:sticky lg:top-24">
            <div
              style={{ containerType: "inline-size" }}
              className="w-full drop-shadow-2xl rounded-[32px] overflow-hidden"
            >
              <div
                ref={dpRef}
                className="relative w-full aspect-square overflow-hidden flex flex-col justify-between select-none"
                style={{
                  background: [
                    "radial-gradient(circle at 85% 15%, rgba(233, 215, 235, 0.75) 0%, transparent 45%)",
                    "radial-gradient(circle at 15% 85%, rgba(215, 221, 200, 0.6) 0%, transparent 45%)",
                    "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #FFF9F0 60%, #F4E4EB 100%)",
                  ].join(", "),
                  border: "1.2cqw solid #D5A14A",
                  borderRadius: "5cqw",
                  padding: "4.5cqw 4.5cqw 4cqw",
                }}
              >
                {/* Decorative Silk Curves & Gold Edging */}
                <div
                  className="absolute pointer-events-none inset-[1cqw] rounded-[4cqw]"
                  style={{ border: "0.25cqw dashed rgba(213, 161, 74, 0.5)" }}
                />

                {/* Top Corner Ribbon: Free Masterclass */}
                <div
                  className="absolute text-center font-bold uppercase text-[#FFF9F0]"
                  style={{
                    top: "3.5cqw",
                    right: "-11cqw",
                    width: "40cqw",
                    transform: "rotate(45deg)",
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: "2cqw",
                    letterSpacing: "0.1em",
                    padding: "0.7cqw 0",
                    background: "linear-gradient(90deg, #69083F, #4D052E)",
                    border: "0.2cqw solid #D5A14A",
                    boxShadow: "0 0.8cqw 2cqw rgba(61,34,51,0.25)",
                  }}
                >
                  Free Masterclass
                </div>

                {/* TOP HEADER: Both Logos + Programme Title */}
                <div className="relative flex items-center justify-between w-full z-10">
                  <div className="flex items-center" style={{ gap: "2cqw" }}>
                    {/* BMJ Logo */}
                    <div
                      className="rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0 shadow-sm"
                      style={{
                        width: "10cqw",
                        height: "10cqw",
                        border: "0.4cqw solid #D5A14A",
                        padding: "0.4cqw",
                      }}
                    >
                      <Image
                        src={EVENT.assets.bmjLogo}
                        alt="BMJ"
                        width={120}
                        height={120}
                        priority
                        className="object-contain"
                      />
                    </div>

                    {/* Rise N Shine Logo */}
                    <div
                      className="rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0 shadow-sm"
                      style={{
                        width: "10cqw",
                        height: "10cqw",
                        border: "0.4cqw solid #D5A14A",
                      }}
                    >
                      <Image
                        src={EVENT.assets.riseNShineLogo}
                        alt="Rise N Shine"
                        width={120}
                        height={120}
                        priority
                        className="object-cover"
                      />
                    </div>

                    <div style={{ lineHeight: 1.15 }}>
                      <p
                        style={{
                          fontSize: "2.4cqw",
                          fontFamily: "Plus Jakarta Sans, sans-serif",
                          letterSpacing: "0.08em",
                        }}
                        className="font-bold uppercase text-[#69083F]"
                      >
                        Bantva Memon Jamat &amp; Rise N Shine
                      </p>
                      <p
                        style={{
                          fontSize: "4.8cqw",
                          fontFamily: "Playfair Display, serif",
                        }}
                        className="font-black text-[#3D2233]"
                      >
                        Ba Hunar <span className="text-[#69083F]">Ba Ikhtiyar</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* CENTER AREA: Photo Circle or Monogram Card */}
                <div className="relative flex flex-col items-center w-full my-auto z-10">
                  {/* Outer Photo Glow */}
                  <div className="relative" style={{ marginBottom: "3.5cqw" }}>
                    <div
                      ref={photoRef}
                      onPointerDown={startDrag}
                      className="relative rounded-full overflow-hidden flex items-center justify-center shadow-lg"
                      style={{
                        width: "38cqw",
                        height: "38cqw",
                        border: "1cqw solid #D5A14A",
                        background: userImage
                          ? "#F4E4EB"
                          : "linear-gradient(135deg, #FAF2F6 0%, #E9D7EB 100%)",
                        boxShadow: "0 1cqw 4cqw rgba(105, 8, 63, 0.18)",
                        cursor: userImage ? (isDragging ? "grabbing" : "grab") : "pointer",
                        touchAction: userImage ? "none" : "auto",
                      }}
                      onClick={() => !userImage && fileInputRef.current?.click()}
                    >
                      {userImage ? (
                        <Image
                          src={userImage}
                          alt="Attendee photo"
                          fill
                          unoptimized
                          draggable={false}
                          className="object-cover pointer-events-none"
                          style={{
                            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
                          }}
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center p-3 text-[#69083F]">
                          <span
                            style={{
                              fontSize: "12cqw",
                              fontFamily: "Playfair Display, serif",
                              lineHeight: 1,
                            }}
                            className="font-black text-[#69083F]"
                          >
                            {initials}
                          </span>
                          <span
                            style={{
                              fontSize: "2.2cqw",
                              letterSpacing: "0.08em",
                              marginTop: "0.5cqw",
                            }}
                            className="font-bold uppercase text-[#69083F]/80"
                          >
                            {name.trim() ? "Honored Attendee" : "Click to Add Photo"}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* I'm Attending Pill Badge */}
                    <div
                      className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full font-black uppercase text-[#FFF9F0] shadow-md"
                      style={{
                        bottom: "-2.4cqw",
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                        fontSize: "2.4cqw",
                        letterSpacing: "0.1em",
                        padding: "0.8cqw 3.5cqw",
                        background: "linear-gradient(90deg, #69083F, #4D052E)",
                        border: "0.3cqw solid #D5A14A",
                      }}
                    >
                      ★ I&apos;m Attending ★
                    </div>
                  </div>

                  {/* Urdu Programme Subtitle Banner */}
                  <div
                    className="flex items-center justify-center rounded-xl"
                    style={{
                      background: "rgba(215, 221, 200, 0.7)",
                      border: "0.2cqw solid #D7DDC8",
                      padding: "0.4cqw 3cqw",
                      marginBottom: "1.2cqw",
                    }}
                  >
                    <span
                      dir="rtl"
                      className="font-urdu font-bold text-[#3D2233]"
                      style={{ fontSize: "3cqw" }}
                    >
                      <bdi className="font-sans font-black text-[#69083F]">AI</bdi> سے آمدنی تک
                    </span>
                  </div>

                  {/* Attendee Name */}
                  <h2
                    className="text-[#69083F] font-black uppercase text-center truncate max-w-[90%]"
                    style={{
                      fontFamily: "Playfair Display, serif",
                      fontSize: "5.8cqw",
                      lineHeight: 1.15,
                    }}
                  >
                    {name.trim() || "Your Name"}
                  </h2>

                  {/* Designation / Tag */}
                  <p
                    className="text-[#3D2233] font-bold uppercase text-center truncate max-w-[90%]"
                    style={{
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      fontSize: "2.8cqw",
                      letterSpacing: "0.12em",
                      marginTop: "0.4cqw",
                    }}
                  >
                    {designation.trim() || "Participant / Attendee"}
                  </p>
                </div>

                {/* BOTTOM FOOTER: Date, Time & Venue Bar */}
                <div
                  className="relative rounded-2xl flex items-center justify-between text-[#3D2233] z-10 shadow-sm"
                  style={{
                    background: "rgba(255, 255, 255, 0.95)",
                    border: "0.3cqw solid #D5A14A",
                    padding: "1.8cqw 3.5cqw",
                  }}
                >
                  <div style={{ lineHeight: 1.2 }}>
                    <p
                      style={{ fontSize: "2.4cqw" }}
                      className="font-extrabold text-[#69083F] uppercase tracking-wide"
                    >
                      Sunday, 15 November 2026 • 3:30 PM
                    </p>
                    <p
                      style={{ fontSize: "2.1cqw" }}
                      className="font-semibold text-[#3D2233]/85 truncate"
                    >
                      Hoor Bai Hajiani Bantva Memon Community Hall
                    </p>
                  </div>
                  <div
                    className="rounded-full bg-[#E9D7EB] text-[#69083F] font-black uppercase shrink-0"
                    style={{
                      fontSize: "2cqw",
                      padding: "0.8cqw 2.2cqw",
                      border: "0.2cqw solid #D5A14A",
                    }}
                  >
                    Zero to Pro
                  </div>
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-[#3D2233]/70 mt-3 font-medium">
              Preview updates in real-time • Ready for $1080 \times 1080$ square export
            </p>
          </div>

          {/* FORM CONTROLS */}
          <div className="lg:col-span-6 space-y-6">
            <div className="panel-luxury p-6 sm:p-8 rounded-3xl border border-[#D5A14A]/40 space-y-6">
              <div>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#69083F]">
                  Attendee Information
                </h2>
                <p className="text-xs text-[#3D2233]/80 mt-1">
                  Enter your details to appear on your event badge.
                </p>
              </div>

              {/* Name Input (Required) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#69083F]">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-[#69083F]/60">
                    <FaUser />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Fatima Memon or فاطمہ میمن"
                    maxLength={40}
                    className="w-full pl-10 pr-4 py-3 bg-[#FFFFFF] border border-[#D5A14A]/40 rounded-xl text-sm font-semibold text-[#3D2233] placeholder:text-[#3D2233]/40 focus:outline-none focus:ring-2 focus:ring-[#69083F] focus:border-transparent transition-all"
                  />
                </div>
                <p className="text-[11px] text-[#3D2233]/60">
                  Supports English and Urdu script.
                </p>
              </div>

              {/* Designation Input (Optional) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#69083F]">
                  About You (Optional)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-[#69083F]/60">
                    <FaBriefcase />
                  </div>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Student, Homemaker, Entrepreneur"
                    maxLength={40}
                    className="w-full pl-10 pr-4 py-3 bg-[#FFFFFF] border border-[#D5A14A]/40 rounded-xl text-sm font-semibold text-[#3D2233] placeholder:text-[#3D2233]/40 focus:outline-none focus:ring-2 focus:ring-[#69083F] focus:border-transparent transition-all"
                  />
                </div>
                {/* Quick preset chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["Student", "Homemaker", "Entrepreneur", "Freelancer", "Teacher"].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDesignation(preset)}
                      className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FAF2F6] hover:bg-[#E9D7EB] text-[#69083F] border border-[#D5A14A]/30 transition-colors"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo Upload Area (Optional) */}
              <div className="space-y-2 pt-2 border-t border-[#D5A14A]/20">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#69083F]">
                    Photo (Optional)
                  </label>
                  {userImage && (
                    <button
                      type="button"
                      onClick={removePhoto}
                      className="text-xs text-red-600 font-bold hover:underline flex items-center gap-1"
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
                    className="border-2 border-dashed border-[#D5A14A]/50 bg-[#FAF2F6]/60 hover:bg-[#E9D7EB]/40 rounded-2xl p-6 text-center cursor-pointer transition-colors space-y-2"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#FFF9F0] border border-[#D5A14A] text-[#69083F] flex items-center justify-center mx-auto text-lg shadow-sm">
                      <FaCamera />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#69083F]">
                        Click to upload your photo
                      </p>
                      <p className="text-[11px] text-[#3D2233]/70">
                        PNG or JPEG up to 10MB • Handled entirely locally in your browser
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="panel-sage p-4 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#3D2233] flex items-center gap-1.5">
                        <FaCheck className="text-emerald-600 text-xs" /> Photo loaded
                      </span>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-xs font-bold text-[#69083F] underline"
                      >
                        Change photo
                      </button>
                    </div>

                    {/* Zoom slider */}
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
                    <p className="text-[10px] text-[#3D2233]/70 italic">
                      Tip: Drag the photo in the preview circle to adjust its position.
                    </p>
                  </div>
                )}
                <p className="text-[11px] text-[#3D2233]/70 italic">
                  Privacy note: For sisters preferring not to share a photo, a refined name-only DP will be created automatically.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4 border-t border-[#D5A14A]/20">
                <button
                  type="button"
                  onClick={onDownload}
                  disabled={isGenerating}
                  className="btn-burgundy w-full py-4 text-sm font-bold flex items-center justify-center gap-2"
                >
                  <FaDownload />
                  <span>{isGenerating ? "Preparing DP..." : "Download DP (1080 × 1080)"}</span>
                </button>

                <button
                  type="button"
                  onClick={shareToWhatsApp}
                  disabled={isGenerating}
                  className="btn-whatsapp w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2"
                >
                  <FaWhatsapp className="text-lg" />
                  <span>Share on WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
