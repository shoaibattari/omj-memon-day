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
  FaCheck,
  FaBriefcase,
  FaSearchPlus,
  FaSearchMinus,
  FaInfoCircle,
  FaSearch,
  FaCheckCircle,
  FaIdCard,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { EVENT } from "@/config/event";

const EXPORT_WIDTH = 1080;
const MAX_ZOOM = 2.5;

export default function PassPage() {
  // WhatsApp Search state
  const [phoneInput, setPhoneInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [foundAttendees, setFoundAttendees] = useState([]);
  const [selectedAttendee, setSelectedAttendee] = useState(null);

  // Pass customization state
  const [name, setName] = useState("");
  const [passId, setPassId] = useState("");
  const [area, setArea] = useState("");
  const [designation, setDesignation] = useState("");
  const [userImage, setUserImage] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const passRef = useRef(null);
  const photoRef = useRef(null);
  const fileInputRef = useRef(null);
  const dragRef = useRef({ startX: 0, startY: 0, posX: 0, posY: 0, limit: 0 });

  const panLimit = (z) => ((photoRef.current?.offsetWidth || 0) * (z - 1)) / 2;
  const clamp = (v, limit) => Math.max(-limit, Math.min(limit, v));

  // Search attendee by phone number
  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    const trimmed = phoneInput.trim();
    if (!trimmed) {
      setSearchError("برائے مہربانی اپنا واٹس ایپ نمبر درج کریں۔ (Please enter your WhatsApp number)");
      return;
    }

    setIsSearching(true);
    setSearchError("");
    setFoundAttendees([]);

    try {
      const res = await fetch(`/api/verify-pass?phone=${encodeURIComponent(trimmed)}`);
      const data = await res.json();

      if (!res.ok || !data.success) {
        setSearchError(data.message || "اس واٹس ایپ نمبر پر کوئی رجسٹریشن نہیں ملی۔");
        toast.error(data.message || "No registration found for this number.");
        setSelectedAttendee(null);
        setName("");
        setPassId("");
        setArea("");
      } else {
        if (data.attendees.length === 1) {
          // Exactly 1 attendee found: auto-select
          selectAttendee(data.attendees[0]);
          toast.success(`خوش آمدید ${data.attendees[0].name}! آپ کی رجسٹریشن تصدیق شدہ ہے۔`);
        } else {
          // Multiple attendees found: show selection list
          setFoundAttendees(data.attendees);
          toast.info(`اس نمبر پر ${data.attendees.length} رجسٹریشنز ملی ہیں۔ برائے مہربانی اپنا نام منتخب کریں۔`);
        }
      }
    } catch (err) {
      console.error(err);
      setSearchError("سرچ کرنے میں دشواری پیش آئی۔ برائے مہربانی دوبارہ کوشش کریں۔");
    } finally {
      setIsSearching(false);
    }
  };

  const selectAttendee = (att) => {
    setSelectedAttendee(att);
    setName(att.name || "");
    setPassId(att.id || "");
    setArea(att.area || "");
    setFoundAttendees([]);
    setSearchError("");
  };

  const handleResetSearch = () => {
    setSelectedAttendee(null);
    setName("");
    setPassId("");
    setArea("");
    setDesignation("");
    setUserImage(null);
    setFoundAttendees([]);
    setPhoneInput("");
    setSearchError("");
  };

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

  const generateDataUrl = async () => {
    if (!passRef.current) return null;
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const node = passRef.current;
    return await toPng(node, {
      cacheBust: true,
      pixelRatio: EXPORT_WIDTH / node.offsetWidth,
      backgroundColor: "#FFF9F0",
    });
  };

  const onDownload = async () => {
    if (!selectedAttendee || !name.trim()) {
      toast.warn("برائے مہربانی پہلے اپنا واٹس ایپ نمبر درج کر کے رجسٹریشن ویریفائی کریں۔");
      return;
    }
    setIsGenerating(true);
    const loadId = toast.loading("Generating your verified Entry Pass...");
    try {
      const dataUrl = await generateDataUrl();
      if (!dataUrl) throw new Error("Could not capture pass");

      const link = document.createElement("a");
      const cleanName = name.trim().replace(/[^a-zA-Z0-9\u0600-\u06FF]+/g, "-");
      link.download = `Ba-Hunar-Entry-Pass-${passId || "BMJ"}-${cleanName || "Attendee"}.png`;
      link.href = dataUrl;
      link.click();
      toast.update(loadId, {
        render: "Entry Pass downloaded successfully! 🎟️",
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
    if (!selectedAttendee || !name.trim()) {
      toast.warn("برائے مہربانی پہلے اپنا رجسٹرڈ واٹس ایپ نمبر درج کریں۔");
      return;
    }

    const shareText = `Assalam-o-Alaikum! 🌸\n\nI have generated my Official Entry Pass for *Ba Hunar Ba Ikhtiyar (با ہنر با اختیار)*!\n\n🎟️ *Pass ID*: ${passId}\n👤 *Attendee*: ${name}\n📅 *Date*: Sunday, 15 November 2026 • 3:30 PM\n📍 *Venue*: Hoor Bai Hajiani Bantva Memon Community Hall\n\nGenerate your verified Entry Pass here: ${window.location.origin}/pass`;

    if (navigator.share) {
      try {
        setIsGenerating(true);
        const dataUrl = await generateDataUrl();
        if (dataUrl) {
          const res = await fetch(dataUrl);
          const blob = await res.blob();
          const file = new File([blob], `ba-hunar-pass-${passId}.png`, { type: "image/png" });

          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: "Ba Hunar Ba Ikhtiyar Entry Pass",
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
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="badge-burgundy">Official Registered Attendees</span>
            <span className="badge-gold">🔒 Registrations Closed</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-black text-[#69083F] uppercase tracking-wide">
            Verified Entry Pass
          </h1>
          <p className="text-xs sm:text-sm text-[#3D2233]/80 max-w-xl mx-auto">
            آفیشل رجسٹریشنز مکمل ہو چکی ہیں۔ اگر آپ پہلے سے رجسٹرڈ ہیں تو اپنا رجسٹرڈ واٹس ایپ نمبر درج کر کے اپنا تصدیق شدہ انٹری پاس حاصل کریں۔
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* PASS PREVIEW CONTAINER */}
          <div className="lg:col-span-6 w-full max-w-[480px] mx-auto lg:sticky lg:top-24">
            <div
              style={{ containerType: "inline-size" }}
              className="w-full drop-shadow-2xl rounded-[32px] overflow-hidden"
            >
              <div
                ref={passRef}
                className="relative w-full overflow-hidden flex flex-col justify-between select-none"
                style={{
                  background: [
                    "radial-gradient(ellipse at 85% 15%, rgba(233, 215, 235, 0.8) 0%, transparent 50%)",
                    "radial-gradient(ellipse at 15% 85%, rgba(215, 221, 200, 0.7) 0%, transparent 50%)",
                    "radial-gradient(circle at 50% 50%, #FFFFFF 0%, #FFF9F0 70%, #F4E4EB 100%)",
                  ].join(", "),
                  border: "1.2cqw solid #D5A14A",
                  borderRadius: "5cqw",
                  padding: "4.5cqw",
                }}
              >
                {/* Decorative Dashed Inner Border */}
                <div
                  className="absolute pointer-events-none inset-[1cqw] rounded-[4cqw]"
                  style={{ border: "0.25cqw dashed rgba(213, 161, 74, 0.55)" }}
                />

                {/* Top Banner: Organizers & Pass ID Badge */}
                <div className="relative flex items-center justify-between w-full z-10 pb-3 border-b border-[#D5A14A]/30">
                  <div className="flex items-center" style={{ gap: "2cqw" }}>
                    <div
                      className="rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0 shadow-sm"
                      style={{
                        width: "9cqw",
                        height: "9cqw",
                        border: "0.35cqw solid #D5A14A",
                        padding: "0.35cqw",
                      }}
                    >
                      <Image
                        src={EVENT.assets.bmjLogo}
                        alt="BMJ"
                        width={100}
                        height={100}
                        priority
                        className="object-contain"
                      />
                    </div>
                    <div
                      className="rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0 shadow-sm"
                      style={{
                        width: "9cqw",
                        height: "9cqw",
                        border: "0.35cqw solid #D5A14A",
                      }}
                    >
                      <Image
                        src={EVENT.assets.riseNShineLogo}
                        alt="Rise N Shine"
                        width={100}
                        height={100}
                        priority
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p
                        style={{ fontSize: "2.1cqw" }}
                        className="font-bold uppercase tracking-wider text-[#69083F]"
                      >
                        Bantva Memon Jamat &amp; Rise N Shine
                      </p>
                      <p
                        style={{ fontSize: "3.2cqw" }}
                        className="font-black text-[#3D2233]"
                      >
                        Official Entry Pass
                      </p>
                    </div>
                  </div>

                  <div
                    className="rounded-full bg-[#69083F] text-[#FFF9F0] font-black uppercase shrink-0 shadow-sm"
                    style={{
                      fontSize: "2.3cqw",
                      padding: "0.8cqw 2.8cqw",
                      border: "0.3cqw solid #D5A14A",
                    }}
                  >
                    {passId ? passId : "BMJ-PASS"}
                  </div>
                </div>

                {/* Event Name Header */}
                <div className="relative text-center my-3 z-10">
                  <h3
                    dir="rtl"
                    className="font-urdu font-black text-[#69083F]"
                    style={{ fontSize: "5.5cqw", lineHeight: 1.6 }}
                  >
                    {EVENT.titleUrdu}
                  </h3>
                  <p
                    className="font-serif-luxury font-black uppercase text-[#3D2233]"
                    style={{ fontSize: "4.4cqw", lineHeight: 1.1 }}
                  >
                    {EVENT.titleEnglish}
                  </p>
                  <p
                    className="font-bold text-[#69083F] uppercase tracking-wider"
                    style={{ fontSize: "2.3cqw", marginTop: "0.4cqw" }}
                  >
                    {EVENT.eventLabel} • {EVENT.mainHeading}
                  </p>
                </div>

                {/* Attendee Profile Row */}
                <div
                  className="relative rounded-2xl flex items-center p-3 my-2 z-10 shadow-sm"
                  style={{
                    background: "rgba(255, 255, 255, 0.95)",
                    border: "0.3cqw solid #D5A14A",
                    gap: "3.5cqw",
                  }}
                >
                  {/* Photo or Monogram */}
                  <div
                    ref={photoRef}
                    onPointerDown={startDrag}
                    className="relative rounded-full overflow-hidden flex items-center justify-center shrink-0 shadow-md"
                    style={{
                      width: "22cqw",
                      height: "22cqw",
                      border: "0.6cqw solid #D5A14A",
                      background: userImage
                        ? "#F4E4EB"
                        : "linear-gradient(135deg, #FAF2F6 0%, #E9D7EB 100%)",
                      cursor: userImage ? (isDragging ? "grabbing" : "grab") : "pointer",
                      touchAction: userImage ? "none" : "auto",
                    }}
                    onClick={() => !userImage && fileInputRef.current?.click()}
                  >
                    {userImage ? (
                      <Image
                        src={userImage}
                        alt="Attendee"
                        fill
                        unoptimized
                        draggable={false}
                        className="object-cover pointer-events-none"
                        style={{
                          transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
                        }}
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-1 text-[#69083F]">
                        <span
                          style={{ fontSize: "8cqw", fontFamily: "Playfair Display, serif" }}
                          className="font-black"
                        >
                          {initials}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Name, Designation & Pass ID */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p
                        style={{ fontSize: "2cqw" }}
                        className="font-bold uppercase tracking-wider text-[#69083F]"
                      >
                        Verified Attendee
                      </p>
                      {passId && (
                        <span
                          style={{ fontSize: "1.9cqw" }}
                          className="font-extrabold text-[#69083F] bg-[#FAF2F6] px-2 py-0.5 rounded-md border border-[#D5A14A]/40"
                        >
                          ID: {passId}
                        </span>
                      )}
                    </div>
                    <h2
                      style={{ fontSize: "4.8cqw", fontFamily: "Playfair Display, serif" }}
                      className="font-black text-[#3D2233] truncate"
                    >
                      {name.trim() || "Attendee Name"}
                    </h2>
                    <p
                      style={{ fontSize: "2.4cqw" }}
                      className="font-bold text-[#69083F] uppercase tracking-wide truncate mt-0.5"
                    >
                      {designation.trim() || (area ? `Participant (${area})` : "Official Participant")}
                    </p>
                  </div>
                </div>

                {/* Event Schedule Info Grid */}
                <div
                  className="grid grid-cols-2 gap-2 my-2 text-left z-10"
                  style={{ fontSize: "2.2cqw" }}
                >
                  <div className="p-2.5 rounded-xl border border-[#D5A14A]/30 bg-[#FFFFFF]/90">
                    <p className="font-bold text-[#69083F] uppercase text-[2cqw]">Date &amp; Time</p>
                    <p className="font-extrabold text-[#3D2233]">Sunday, 15 Nov 2026</p>
                    <p className="text-[#3D2233]/80">3:30 PM (PKT)</p>
                  </div>

                  <div className="p-2.5 rounded-xl border border-[#D5A14A]/30 bg-[#FFFFFF]/90">
                    <p className="font-bold text-[#69083F] uppercase text-[2cqw]">Onsite Venue</p>
                    <p className="font-extrabold text-[#3D2233] truncate">Hoor Bai Hajiani Hall</p>
                    <p className="text-[#3D2233]/80 truncate">Bantva Memon Jamat</p>
                  </div>
                </div>

                {/* Pass Verified Seal Notice */}
                <div
                  className="rounded-xl p-2.5 text-center z-10 mt-1"
                  style={{
                    background: "rgba(215, 221, 200, 0.75)",
                    border: "0.2cqw solid #D7DDC8",
                  }}
                >
                  <p
                    style={{ fontSize: "1.9cqw" }}
                    className="font-bold text-[#3D2233] leading-tight"
                  >
                    ✦ Official Verified Pass • Please present this pass upon arrival at the hall.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-[#3D2233]/70 mt-3 font-medium">
              Save your pass on your mobile device for entrance
            </p>
          </div>

          {/* FORM CONTROLS */}
          <div className="lg:col-span-6 space-y-6">
            {/* STEP 1: WhatsApp Verification Card */}
            <div className="panel-luxury p-6 sm:p-8 rounded-3xl border border-[#D5A14A]/40 space-y-5">
              <div>
                <span className="badge-burgundy text-[11px]">Step 1: Verification</span>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#69083F] mt-1">
                  Search Registered Number
                </h2>
                <p className="text-xs text-[#3D2233]/80 mt-1">
                  Enter the WhatsApp number used during registration.
                </p>
              </div>

              {!selectedAttendee ? (
                <form onSubmit={handleSearch} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#69083F]">
                      WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-emerald-600 text-lg">
                        <FaWhatsapp />
                      </div>
                      <input
                        type="text"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        placeholder="e.g. 03213982147 or 0300-1234567"
                        className="w-full pl-11 pr-4 py-3.5 bg-[#FFFFFF] border border-[#D5A14A]/40 rounded-xl text-sm font-semibold text-[#3D2233] placeholder:text-[#3D2233]/40 focus:outline-none focus:ring-2 focus:ring-[#69083F] focus:border-transparent transition-all shadow-xs"
                      />
                    </div>
                  </div>

                  {searchError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold leading-relaxed flex items-start gap-2">
                      <FaInfoCircle className="text-red-500 text-base shrink-0 mt-0.5" />
                      <span>{searchError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSearching}
                    className="btn-burgundy w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <FaSearch />
                    <span>{isSearching ? "Searching Records..." : "Search & Verify Pass"}</span>
                  </button>
                </form>
              ) : (
                <div className="panel-sage p-4 rounded-2xl space-y-3 border border-[#D7DDC8]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                      <FaCheckCircle className="text-emerald-600 text-base" /> Registration Verified
                    </span>
                    <button
                      type="button"
                      onClick={handleResetSearch}
                      className="text-xs font-bold text-[#69083F] underline hover:text-[#4D052E]"
                    >
                      Change Number
                    </button>
                  </div>
                  <div className="bg-white/90 p-3 rounded-xl border border-[#D5A14A]/30 text-xs space-y-1">
                    <p className="text-sm font-black text-[#3D2233]">{name}</p>
                    <p className="text-[#69083F] font-bold">Pass ID: {passId}</p>
                    {area && <p className="text-[#3D2233]/70">Area: {area}</p>}
                  </div>
                </div>
              )}

              {/* Multiple Attendees Selector */}
              {foundAttendees.length > 1 && !selectedAttendee && (
                <div className="space-y-3 pt-3 border-t border-[#D5A14A]/20 animate-in fade-in">
                  <p className="text-xs font-bold text-[#69083F]">
                    Found {foundAttendees.length} Registrations for this number. Select the attendee:
                  </p>
                  <div className="space-y-2">
                    {foundAttendees.map((att) => (
                      <div
                        key={att.id}
                        onClick={() => selectAttendee(att)}
                        className="p-3.5 rounded-2xl bg-white border-2 border-[#D5A14A]/40 hover:border-[#69083F] cursor-pointer transition-all flex items-center justify-between gap-3 shadow-xs"
                      >
                        <div>
                          <p className="text-sm font-black text-[#3D2233]">{att.name}</p>
                          <p className="text-xs font-bold text-[#69083F]">Pass ID: {att.id}</p>
                          {att.area && <p className="text-[11px] text-[#3D2233]/70">Area: {att.area}</p>}
                        </div>
                        <button
                          type="button"
                          className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#69083F] text-[#FFF9F0] shrink-0"
                        >
                          Select Pass →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* STEP 2: Customization (Active after attendee is selected) */}
            {selectedAttendee && (
              <div className="panel-luxury p-6 sm:p-8 rounded-3xl border border-[#D5A14A]/40 space-y-6 animate-in fade-in duration-300">
                <div>
                  <span className="badge-gold text-[11px]">Step 2: Personalize</span>
                  <h2 className="font-serif-luxury text-2xl font-bold text-[#69083F] mt-1">
                    Pass Details &amp; Photo
                  </h2>
                  <p className="text-xs text-[#3D2233]/80 mt-1">
                    Name and Pass ID are locked from official records. You can add a photo and designation.
                  </p>
                </div>

                {/* Fixed Name (Read-Only) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#69083F]">
                      Full Name (Official Record)
                    </label>
                    <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                      <FaCheck className="text-[10px]" /> Verified
                    </span>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-[#69083F]/60">
                      <FaUser />
                    </div>
                    <input
                      type="text"
                      value={name}
                      readOnly
                      disabled
                      className="w-full pl-10 pr-4 py-3 bg-[#FAF2F6] border border-[#D5A14A]/40 rounded-xl text-sm font-bold text-[#3D2233] cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Fixed Pass ID */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#69083F]">
                    Assigned Pass ID
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-[#69083F]/60">
                      <FaIdCard />
                    </div>
                    <input
                      type="text"
                      value={passId}
                      readOnly
                      disabled
                      className="w-full pl-10 pr-4 py-3 bg-[#FAF2F6] border border-[#D5A14A]/40 rounded-xl text-sm font-black text-[#69083F] cursor-not-allowed"
                    />
                  </div>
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

                {/* Photo Input (Optional) */}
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
                          Click to add a photo to your pass
                        </p>
                        <p className="text-[11px] text-[#3D2233]/70">
                          PNG or JPEG up to 10MB • Processed locally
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
                  <p className="text-[11px] text-[#3D2233]/70 italic">
                    Privacy note: If no photo is uploaded, a dignified monogram pass will be created.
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
                    <span>{isGenerating ? "Preparing Pass..." : "Download Verified Entry Pass"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={shareToWhatsApp}
                    disabled={isGenerating}
                    className="btn-whatsapp w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <FaWhatsapp className="text-lg" />
                    <span>Share Pass on WhatsApp</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
