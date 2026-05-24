"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Language = "en" | "zh" | "vi";
type SubmitStatus = "idle" | "loading" | "success" | "error";

const CONTENT: Record<
  Language,
  {
    nav: { product: string; roi: string; dashboard: string; contact: string };
    hero: {
      eyebrow: string;
      title1: string;
      title2: string;
      subtitle: string;
      cta: string;
      ctaGhost: string;
    };
    pillars: { title: string; items: { label: string; desc: string }[] };
    roi: {
      eyebrow: string;
      title: string;
      subtitle: string;
      bill: string;
      size: string;
      industry: string;
      peak: string;
      analyze: string;
      result: string;
      solarCap: string;
      battery: string;
      annual: string;
      payback: string;
      chartTitle: string;
      monthlyTitle: string;
    };
    dashboard: { eyebrow: string; title: string; subtitle: string };
    media: {
      eyebrow: string;
      title: string;
      subtitle: string;
      caption: string;
      items: { label: string; desc: string }[];
    };
    storage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      caption: string;
      items: { label: string; desc: string }[];
    };
    lead: {
      eyebrow: string;
      title: string;
      subtitle: string;
      name: string;
      company: string;
      email: string;
      phone: string;
      submit: string;
      submitting: string;
      success: string;
      error: string;
      fieldsRequired: string;
      invalidEmail: string;
      directContact: string;
      directPhone: string;
      directEmail: string;
    };
    footer: { tagline: string; rights: string };
    industries: string[];
  }
> = {
  en: {
    nav: { product: "Platform", roi: "ROI", dashboard: "Intelligence", contact: "Contact" },
    hero: {
      eyebrow: "Vietnam Industrial Energy Intelligence",
      title1: "Power the",
      title2: "next factory.",
      subtitle:
        "Solar. Storage. AI orchestration. One platform for industrial-scale energy intelligence across Vietnam.",
      cta: "Analyze My Factory",
      ctaGhost: "Explore Platform",
    },
    pillars: {
      title: "An integrated energy stack",
      items: [
        { label: "Rooftop Solar", desc: "Industrial-grade PV designed for Vietnam's irradiance profile." },
        { label: "Battery Storage", desc: "Industrial BESS for peak shaving, backup resilience, and tariff optimization." },
        { label: "AI Orchestration", desc: "Real-time load dispatching across solar, battery, and grid." },
        { label: "Smart Grid Ready", desc: "EVN-compliant interconnection and demand-response capable." },
      ],
    },
    roi: {
      eyebrow: "ROI Engine",
      title: "Calculate your factory's energy future.",
      subtitle: "Enter four numbers. Get an investment-grade analysis in seconds.",
      bill: "Monthly Bill (USD)",
      size: "Factory Size (m²)",
      industry: "Industry",
      peak: "Peak Demand (kW)",
      analyze: "Run Analysis",
      result: "Recommended Configuration",
      solarCap: "Solar Capacity",
      battery: "Battery Storage",
      annual: "Annual Savings",
      payback: "Payback Period",
      chartTitle: "5-Year Cumulative Savings",
      monthlyTitle: "Monthly Energy Flow",
    },
    dashboard: {
      eyebrow: "Intelligence Layer",
      title: "Live energy intelligence.",
      subtitle: "A unified control center for solar generation, battery state, and AI-driven load forecasting.",
    },
    media: {
      eyebrow: "Industrial Solar PV",
      title: "Rooftop solar for factories.",
      subtitle:
        "Turn unused roof area into a measurable energy asset with PV capacity sizing, tariff analysis, and investment payback modeling.",
      caption: "Factory roof area → PV capacity → annual generation → electricity savings → investment payback.",
      items: [
        { label: "Roof Area Analysis", desc: "Estimate usable roof area and translate it into installable PV capacity." },
        { label: "PV System Design", desc: "Model generation, self-consumption, export limits, and grid-ready deployment." },
        { label: "ROI Baseline", desc: "Connect solar output to tariff savings, CAPEX, payback, and financing scenarios." },
      ],
    },
    storage: {
      eyebrow: "BESS + EMS",
      title: "Battery storage and energy control.",
      subtitle:
        "Industrial BESS and EMS reduce peak demand, increase solar self-consumption, and improve resilience during grid instability.",
      caption: "BESS stores solar energy, supports critical loads, and optimizes factory demand charges.",
      items: [
        { label: "BESS Sizing", desc: "Estimate kWh and kW requirements from peak demand, load shape, and backup targets." },
        { label: "Peak Shaving", desc: "Discharge stored energy during expensive demand periods to reduce monthly costs." },
        { label: "EMS Dashboard", desc: "Monitor solar, battery, grid import, and factory load in one control layer." },
      ],
    },
    lead: {
      eyebrow: "Proposal",
      title: "Request your factory proposal.",
      subtitle: "Our engineering team will respond within 24 hours.",
      name: "Full Name",
      company: "Company",
      email: "Work Email",
      phone: "WhatsApp / Phone",
      submit: "Request Proposal",
      submitting: "Sending...",
      success: "Inquiry received. Our team will contact you within 24 hours.",
      error: "Submission failed. Please retry or email us directly.",
      fieldsRequired: "Please fill in name, company, and email.",
      invalidEmail: "Please enter a valid email address.",
      directContact: "Contact",
      directPhone: "Mobile",
      directEmail: "Email",
    },
    footer: {
      tagline: "Industrial energy intelligence for Vietnam's next decade.",
      rights: "All rights reserved.",
    },
    industries: ["CNC Manufacturing", "Plastic Injection", "Cold Storage", "Metal Processing", "Chemical Factory"],
  },
  zh: {
    nav: { product: "平台", roi: "投報", dashboard: "智能中心", contact: "聯繫" },
    hero: {
      eyebrow: "越南工業能源智能平台",
      title1: "驅動下一座",
      title2: "智慧工廠。",
      subtitle: "太陽能。儲能。AI 調度。一個平台，整合越南工業級能源智能。",
      cta: "分析我的工廠",
      ctaGhost: "探索平台",
    },
    pillars: {
      title: "整合式能源堆疊",
      items: [
        { label: "屋頂太陽能", desc: "為越南日照條件量身設計的工業級光電系統。" },
        { label: "儲能系統", desc: "工業 BESS，用於削峰、備援與電價成本最佳化。" },
        { label: "AI 調度", desc: "即時調度太陽能、儲能與電網負載。" },
        { label: "智慧電網就緒", desc: "EVN 合規併網，支援需量反應。" },
      ],
    },
    roi: {
      eyebrow: "ROI 引擎",
      title: "計算您工廠的能源未來。",
      subtitle: "輸入四個數字。數秒內取得投資級分析。",
      bill: "月電費 (USD)",
      size: "廠房面積 (m²)",
      industry: "產業類別",
      peak: "尖峰需量 (kW)",
      analyze: "執行分析",
      result: "建議系統配置",
      solarCap: "太陽能容量",
      battery: "儲能容量",
      annual: "年度節省",
      payback: "回本年限",
      chartTitle: "五年累積節省",
      monthlyTitle: "月度能源流",
    },
    dashboard: {
      eyebrow: "智能層",
      title: "即時能源智能。",
      subtitle: "整合太陽能發電、儲能狀態與 AI 負載預測的統一控制中心。",
    },
    media: {
      eyebrow: "工業太陽能 PV",
      title: "工廠屋頂太陽能投資分析。",
      subtitle: "把閒置屋頂面積轉成可量化的能源資產，估算可裝設容量、發電量、電費節省與投資回收期。",
      caption: "屋頂可用面積 → PV 可裝設容量 → 年發電量 → 電費節省 → 投資回收期。",
      items: [
        { label: "屋頂面積分析", desc: "估算可用屋頂面積，轉換成可安裝太陽能容量。" },
        { label: "PV 系統設計", desc: "模擬發電量、自發自用比例、併網限制與施工可行性。" },
        { label: "ROI 基準", desc: "把太陽能發電量連到電價、CAPEX、payback 與融資情境。" },
      ],
    },
    storage: {
      eyebrow: "BESS + EMS",
      title: "工業儲能與能源控制。",
      subtitle: "工業 BESS 與 EMS 可降低尖峰需量、提高太陽能自用率，並在電網不穩時提升供電韌性。",
      caption: "BESS 儲存太陽能，支援關鍵負載，並最佳化工廠尖峰需量成本。",
      items: [
        { label: "BESS 容量估算", desc: "依尖峰需量、負載曲線與備援目標估算 kWh / kW 需求。" },
        { label: "削峰控制", desc: "在高成本尖峰時段放電，降低每月需量與用電成本。" },
        { label: "EMS 儀表板", desc: "整合太陽能、儲能、電網輸入與工廠負載監控。" },
      ],
    },
    lead: {
      eyebrow: "提案",
      title: "索取您的工廠提案。",
      subtitle: "我們的工程團隊將於 24 小時內回覆。",
      name: "姓名",
      company: "公司",
      email: "公司 Email",
      phone: "WhatsApp / 電話",
      submit: "索取提案",
      submitting: "傳送中...",
      success: "已收到您的詢價，我們將在 24 小時內聯繫您。",
      error: "送出失敗，請重試或直接 Email 聯繫我們。",
      fieldsRequired: "請填寫姓名、公司、Email。",
      invalidEmail: "請輸入有效的 Email 地址。",
      directContact: "聯絡人",
      directPhone: "手機",
      directEmail: "Email",
    },
    footer: {
      tagline: "為越南下一個十年打造的工業能源智能。",
      rights: "版權所有。",
    },
    industries: ["CNC 加工", "塑料射出", "冷鏈冷凍", "金屬加工", "化工廠"],
  },
  vi: {
    nav: { product: "Nền tảng", roi: "ROI", dashboard: "Trung tâm", contact: "Liên hệ" },
    hero: {
      eyebrow: "Nền tảng năng lượng công nghiệp Việt Nam",
      title1: "Tiếp năng lượng",
      title2: "cho nhà máy.",
      subtitle:
        "Điện mặt trời. Lưu trữ. AI điều phối. Một nền tảng năng lượng công nghiệp cho Việt Nam.",
      cta: "Phân tích nhà máy",
      ctaGhost: "Khám phá nền tảng",
    },
    pillars: {
      title: "Hệ sinh thái năng lượng tích hợp",
      items: [
        { label: "Điện mặt trời mái", desc: "Hệ PV công nghiệp tối ưu cho bức xạ Việt Nam." },
        { label: "Lưu trữ pin", desc: "BESS công nghiệp cho cắt đỉnh, dự phòng và tối ưu chi phí điện." },
        { label: "AI điều phối", desc: "Điều phối tải thời gian thực giữa PV, pin và lưới." },
        { label: "Kết nối lưới", desc: "Tuân thủ EVN, hỗ trợ điều chỉnh nhu cầu." },
      ],
    },
    roi: {
      eyebrow: "Bộ máy ROI",
      title: "Tính tương lai năng lượng nhà máy.",
      subtitle: "Bốn con số. Phân tích cấp đầu tư trong vài giây.",
      bill: "Hóa đơn tháng (USD)",
      size: "Diện tích nhà máy (m²)",
      industry: "Ngành",
      peak: "Công suất đỉnh (kW)",
      analyze: "Chạy phân tích",
      result: "Cấu hình đề xuất",
      solarCap: "Công suất PV",
      battery: "Dung lượng pin",
      annual: "Tiết kiệm/năm",
      payback: "Thời gian hoàn vốn",
      chartTitle: "Tiết kiệm tích lũy 5 năm",
      monthlyTitle: "Dòng năng lượng tháng",
    },
    dashboard: {
      eyebrow: "Tầng trí tuệ",
      title: "Trí tuệ năng lượng thời gian thực.",
      subtitle: "Trung tâm điều khiển hợp nhất cho PV, pin và dự báo tải AI.",
    },
    media: {
      eyebrow: "Solar PV công nghiệp",
      title: "Phân tích đầu tư điện mặt trời mái nhà máy.",
      subtitle:
        "Biến diện tích mái chưa sử dụng thành tài sản năng lượng có thể đo lường bằng mô hình công suất, sản lượng, tiết kiệm điện và hoàn vốn.",
      caption: "Diện tích mái → công suất PV → sản lượng năm → tiết kiệm điện → thời gian hoàn vốn.",
      items: [
        { label: "Phân tích diện tích mái", desc: "Ước tính diện tích mái khả dụng và công suất PV có thể lắp đặt." },
        { label: "Thiết kế hệ PV", desc: "Mô phỏng sản lượng, tự dùng, giới hạn nối lưới và khả năng triển khai." },
        { label: "Nền tảng ROI", desc: "Kết nối sản lượng PV với giá điện, CAPEX, hoàn vốn và kịch bản tài chính." },
      ],
    },
    storage: {
      eyebrow: "BESS + EMS",
      title: "Lưu trữ pin công nghiệp và điều khiển năng lượng.",
      subtitle:
        "BESS và EMS công nghiệp giúp giảm công suất đỉnh, tăng tự dùng điện mặt trời và cải thiện độ bền khi lưới không ổn định.",
      caption: "BESS lưu trữ năng lượng mặt trời, hỗ trợ tải quan trọng và tối ưu chi phí công suất đỉnh.",
      items: [
        { label: "Tính dung lượng BESS", desc: "Ước tính kWh / kW theo công suất đỉnh, hồ sơ tải và mục tiêu dự phòng." },
        { label: "Cắt đỉnh", desc: "Xả pin trong khung giờ chi phí cao để giảm chi phí điện hàng tháng." },
        { label: "EMS dashboard", desc: "Giám sát PV, pin, nhập lưới và tải nhà máy trong một lớp điều khiển." },
      ],
    },
    lead: {
      eyebrow: "Đề xuất",
      title: "Nhận đề xuất nhà máy.",
      subtitle: "Đội ngũ kỹ sư sẽ phản hồi trong 24 giờ.",
      name: "Họ và tên",
      company: "Công ty",
      email: "Email công việc",
      phone: "WhatsApp / Điện thoại",
      submit: "Yêu cầu đề xuất",
      submitting: "Đang gửi...",
      success: "Đã nhận yêu cầu. Chúng tôi sẽ liên hệ trong 24 giờ.",
      error: "Gửi thất bại. Vui lòng thử lại hoặc email trực tiếp.",
      fieldsRequired: "Vui lòng điền tên, công ty và email.",
      invalidEmail: "Vui lòng nhập email hợp lệ.",
      directContact: "Người liên hệ",
      directPhone: "Di động",
      directEmail: "Email",
    },
    footer: {
      tagline: "Trí tuệ năng lượng công nghiệp cho thập kỷ tới của Việt Nam.",
      rights: "Bảo lưu mọi quyền.",
    },
    industries: ["Gia công CNC", "Nhựa phun ép", "Kho lạnh", "Gia công kim loại", "Nhà máy hóa chất"],
  },
};

const CONTACT_PERSON = "Joseph Lee";
const CONTACT_PHONE = "0908 421 410";
const CONTACT_EMAIL = "eatfisher@gmail.com";

const MEDIA_IMAGES = [
  {
    src: "https://images.pexels.com/photos/32992781/pexels-photo-32992781.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Rooftop solar installation",
  },
  {
    src: "https://images.pexels.com/photos/20269502/pexels-photo-20269502.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Crew installing solar panels on a roof",
  },
  {
    src: "https://images.pexels.com/photos/35237908/pexels-photo-35237908.jpeg?auto=compress&cs=tinysrgb&w=1400",
    alt: "Worker installing residential rooftop solar panels",
  },
];

const BESS_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80",
    alt: "Industrial power infrastructure",
  },
  {
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80",
    alt: "Industrial energy equipment",
  },
  {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    alt: "Energy analytics dashboard",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const toNum = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

const fmtUSD = (value: number) =>
  value >= 1000 ? `$${(value / 1000).toFixed(0)}k` : `$${value.toFixed(0)}`;

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: EASE },
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [monthlyBill, setMonthlyBill] = useState("");
  const [factorySize, setFactorySize] = useState("");
  const [industry, setIndustry] = useState("");
  const [peakDemand, setPeakDemand] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const roiRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const t = CONTENT[language];

  const resetContactStatus = () => {
    if (status === "error") {
      setStatus("idle");
      setStatusMsg("");
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const roi = useMemo(() => {
    const bill = toNum(monthlyBill);
    const peak = toNum(peakDemand);
    const solarKW = bill * 0.012;
    const batteryKWH = peak * 1.2;
    const annualSavings = bill * 12 * 0.26;
    const totalInvest = solarKW * 850 + batteryKWH * 220;
    const paybackYears = annualSavings > 0 ? totalInvest / annualSavings : 0;
    const seasonal = [0.85, 0.88, 0.95, 1.02, 1.1, 1.15, 1.18, 1.16, 1.08, 1, 0.92, 0.88];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyAvg = annualSavings / 12;

    return {
      solarKW,
      batteryKWH,
      annualSavings,
      paybackYears,
      chart: Array.from({ length: 5 }, (_, index) => ({
        year: String(2026 + index),
        savings: Math.round(
          Array.from({ length: index + 1 }).reduce<number>(
            (sum, _unused, yearIndex) => sum + annualSavings * Math.pow(1.06, yearIndex),
            0,
          ),
        ),
      })),
      monthlyChart: months.map((month, index) => ({
        month,
        solar: Math.round(monthlyAvg * seasonal[index] * 0.7),
        grid: Math.round(monthlyAvg * seasonal[index] * 0.3),
      })),
    };
  }, [monthlyBill, peakDemand]);

  const submitLead = async () => {
    if (!name.trim() || !company.trim() || !email.trim()) {
      setStatus("error");
      setStatusMsg(t.lead.fieldsRequired);
      return;
    }

    if (!isValidEmail(email)) {
      setStatus("error");
      setStatusMsg(t.lead.invalidEmail);
      return;
    }

    setStatus("loading");
    setStatusMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          bill: toNum(monthlyBill),
          factorySize: toNum(factorySize),
          peakDemand: toNum(peakDemand),
          industry,
          roi: {
            solarKW: Number(roi.solarKW.toFixed(1)),
            batteryKWH: Number(roi.batteryKWH.toFixed(1)),
            annualSavings: Number(roi.annualSavings.toFixed(0)),
            paybackYears: Number(roi.paybackYears.toFixed(1)),
          },
          language,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setStatus("success");
      setStatusMsg(t.lead.success);
    } catch (error) {
      console.error("[submitLead]", error);
      setStatus("error");
      setStatusMsg(t.lead.error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white antialiased selection:bg-white selection:text-black">
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "border-b border-white/5 bg-black/70 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-12">
          <div className="flex items-center gap-3">
            <LogoMark />
            <span className="hidden text-sm font-medium tracking-wide md:inline">
              VIETNAM ENERGY INTELLIGENCE
            </span>
          </div>

          <div className="hidden items-center gap-8 lg:flex">
            <NavLink href="#ecosystem">{t.nav.product}</NavLink>
            <NavLink href="#roi">{t.nav.roi}</NavLink>
            <NavLink href="#dashboard">{t.nav.dashboard}</NavLink>
            <NavLink href="#contact">{t.nav.contact}</NavLink>
          </div>

          <div className="flex items-center gap-2">
            {(["en", "zh", "vi"] as const).map((lng) => (
              <button
                key={lng}
                onClick={() => setLanguage(lng)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  language === lng ? "bg-white text-black" : "text-gray-400 hover:text-white"
                }`}
              >
                {lng === "en" ? "EN" : lng === "zh" ? "中" : "VI"}
              </button>
            ))}
            <button
              aria-label="Toggle menu"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/10 lg:hidden"
            >
              {mobileNavOpen ? (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
                  <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="border-t border-white/5 bg-black/90 px-5 py-4 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1">
              {[
                { href: "#ecosystem", label: t.nav.product },
                { href: "#roi", label: t.nav.roi },
                { href: "#dashboard", label: t.nav.dashboard },
                { href: "#contact", label: t.nav.contact },
              ].map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section ref={heroRef} className="relative flex min-h-[740px] items-start overflow-hidden pb-20 pt-28 sm:min-h-screen sm:items-center sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.15),_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(34,211,238,0.08),_transparent_60%)]" />
          <EnergyGridBackdrop />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-5 max-w-[18rem] text-[11px] font-medium uppercase tracking-[0.32em] text-cyan-300/70 sm:max-w-none sm:text-xs sm:tracking-[0.4em]"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="max-w-5xl text-[3.15rem] font-semibold leading-[0.98] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {t.hero.title1}
            <br />
            <span className="bg-gradient-to-r from-white via-white to-cyan-200 bg-clip-text text-transparent">
              {t.hero.title2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:mt-8 sm:text-lg md:text-xl"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
            className="mt-9 flex flex-col gap-3 sm:mt-12 sm:flex-row"
          >
            <button
              onClick={() => roiRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-medium text-black transition-all duration-300 hover:bg-gray-100 hover:shadow-[0_0_40px_rgba(255,255,255,0.25)]"
            >
              {t.hero.cta}
              <Arrow />
            </button>
            <a
              href="#platform"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-8 py-4 text-base font-medium text-white backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/[0.05]"
            >
              {t.hero.ctaGhost}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 sm:bottom-10"
        >
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-white/60"
            />
          </div>
        </motion.div>
      </section>

      <section id="ecosystem" className="relative border-t border-white/5 px-5 py-16 sm:px-6 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="mb-10 max-w-4xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.32em] text-cyan-300/70 sm:tracking-[0.4em]">
              {t.media.eyebrow}
            </p>
            <h2 className="max-w-3xl text-[2rem] font-semibold leading-tight tracking-tight sm:text-4xl md:text-6xl">
              {t.media.title}
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-gray-400 md:text-lg">
              {t.media.subtitle}
            </p>
          </motion.div>

          <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {MEDIA_IMAGES.map((image, index) => (
              <EnergyPhotoCard
                key={image.src}
                image={image}
                label={t.media.items[index].label}
                desc={t.media.items[index].desc}
                delay={index * 0.08}
              />
            ))}
          </div>

          <motion.p {...fadeUp} className="mt-8 max-w-5xl text-xl leading-relaxed text-white/85 sm:mt-10 sm:text-3xl">
            {t.media.caption}
          </motion.p>
        </div>
      </section>

      <section id="bess" className="relative border-t border-white/5 px-5 py-16 sm:px-6 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="mb-10 max-w-4xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.32em] text-cyan-300/70 sm:tracking-[0.4em]">
              {t.storage.eyebrow}
            </p>
            <h2 className="max-w-4xl text-[2rem] font-semibold leading-tight tracking-tight sm:text-4xl md:text-6xl">
              {t.storage.title}
            </h2>
            <p className="mt-6 max-w-4xl text-base leading-relaxed text-gray-400 md:text-lg">
              {t.storage.subtitle}
            </p>
          </motion.div>

          <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {BESS_IMAGES.map((image, index) => (
              <EnergyPhotoCard
                key={image.src}
                image={image}
                label={t.storage.items[index].label}
                desc={t.storage.items[index].desc}
                delay={index * 0.08}
              />
            ))}
          </div>

          <motion.p {...fadeUp} className="mt-8 max-w-5xl text-xl leading-relaxed text-white/85 sm:mt-10 sm:text-3xl">
            {t.storage.caption}
          </motion.p>
        </div>
      </section>

      <section id="platform" className="relative border-t border-white/5 px-5 py-16 sm:px-6 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="mb-10 max-w-3xl sm:mb-20">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-cyan-300/70">Platform</p>
            <h2 className="text-[2rem] font-semibold leading-tight tracking-tight sm:text-4xl md:text-6xl">
              {t.pillars.title}
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {t.pillars.items.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: EASE, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8 backdrop-blur-sm transition-all duration-500 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10 transition-all group-hover:bg-cyan-500/10 group-hover:ring-cyan-400/30">
                  <PillarIcon index={index} />
                </div>
                <h3 className="mb-3 text-lg font-semibold">{item.label}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{item.desc}</p>
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="roi" ref={roiRef} className="relative border-t border-white/5 px-5 py-16 sm:px-6 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="mb-10 text-left sm:mb-16 sm:text-center">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-cyan-300/70">
              {t.roi.eyebrow}
            </p>
            <h2 className="mb-5 text-[2rem] font-semibold leading-tight tracking-tight sm:mb-6 sm:text-4xl md:text-6xl">
              {t.roi.title}
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-gray-400 sm:mx-auto sm:text-lg">{t.roi.subtitle}</p>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 backdrop-blur-xl sm:p-8 md:p-12"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <PremiumInput type="number" placeholder={t.roi.bill} value={monthlyBill} onChange={setMonthlyBill} />
              <PremiumInput type="number" placeholder={t.roi.size} value={factorySize} onChange={setFactorySize} />
              <PremiumSelect placeholder={t.roi.industry} value={industry} onChange={setIndustry} options={t.industries} />
              <PremiumInput type="number" placeholder={t.roi.peak} value={peakDemand} onChange={setPeakDemand} />
            </div>

            <div className="mt-6 text-center sm:mt-10">
              <button
                onClick={() => {
                  if (toNum(monthlyBill) > 0 && toNum(peakDemand) > 0) {
                    setShowResult(true);
                  }
                }}
                disabled={toNum(monthlyBill) === 0 || toNum(peakDemand) === 0}
                className="group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-white px-10 py-4 text-base font-medium text-black transition-all duration-300 hover:bg-gray-100 hover:shadow-[0_0_50px_rgba(255,255,255,0.3)] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none sm:w-auto"
              >
                {t.roi.analyze}
                <Arrow />
              </button>
            </div>
          </motion.div>

          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="mt-10"
            >
              <div className="mb-10 text-center">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.4em] text-cyan-300/70">Output</p>
                <h3 className="text-3xl font-semibold md:text-4xl">{t.roi.result}</h3>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <KpiCard label={t.roi.solarCap} value={roi.solarKW.toFixed(0)} unit="kW" delay={0} />
                <KpiCard label={t.roi.battery} value={roi.batteryKWH.toFixed(0)} unit="kWh" delay={0.08} />
                <KpiCard label={t.roi.annual} value={`$${roi.annualSavings.toFixed(0)}`} unit="" delay={0.16} accent />
                <KpiCard label={t.roi.payback} value={roi.paybackYears.toFixed(1)} unit="yrs" delay={0.24} />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
                className="mt-6 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent p-8 backdrop-blur-sm"
              >
                <div className="mb-6 flex items-center justify-between">
                  <h4 className="text-xl font-semibold">{t.roi.chartTitle}</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="inline-block h-2 w-2 rounded-full bg-cyan-400" />
                    USD
                  </div>
                </div>
                <div className="h-[340px]">
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                    minWidth={0}
                    initialDimension={{ width: 800, height: 340 }}
                  >
                    <AreaChart data={roi.chart} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.5} />
                          <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="year" stroke="#666" tick={{ fill: "#888", fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis stroke="#666" tick={{ fill: "#888", fontSize: 12 }} tickFormatter={(value) => fmtUSD(Number(value))} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          background: "rgba(0,0,0,0.9)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: 16,
                          backdropFilter: "blur(12px)",
                          color: "#fff",
                        }}
                        formatter={(value) => [`$${Number(value).toLocaleString()}`, "Savings"]}
                      />
                      <Area type="monotone" dataKey="savings" stroke="#22d3ee" strokeWidth={2} fill="url(#savingsGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </section>

      <section id="dashboard" className="relative overflow-hidden border-t border-white/5 px-5 py-16 sm:px-6 sm:py-32 lg:px-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(34,211,238,0.05),_transparent_70%)]" />
        </div>

        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="mb-10 max-w-3xl sm:mb-16">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-cyan-300/70">
              {t.dashboard.eyebrow}
            </p>
            <h2 className="mb-5 text-[2rem] font-semibold leading-tight tracking-tight sm:mb-6 sm:text-4xl md:text-6xl">
              {t.dashboard.title}
            </h2>
            <p className="text-base leading-relaxed text-gray-400 sm:text-lg">{t.dashboard.subtitle}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-4 backdrop-blur-2xl sm:p-6 md:p-10"
          >
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="space-y-4 lg:col-span-1">
                <LiveStat label="Solar Generation" value={`${roi.solarKW.toFixed(0)} kW`} sub="real-time" accent="cyan" />
                <LiveStat
                  label="Battery State"
                  value={`${Math.min(94, Math.max(20, Math.round(roi.batteryKWH / 4)))}%`}
                  sub="SoC"
                  accent="green"
                />
                <LiveStat label="Grid Import" value="--" sub="kW" accent="white" />
                <EnergyFlow />
              </div>

              <div className="lg:col-span-2">
                <div className="rounded-3xl border border-white/10 bg-black/40 p-4 backdrop-blur-sm sm:p-6">
                  <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <h4 className="text-lg font-semibold">{t.roi.monthlyTitle}</h4>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <LegendDot className="bg-cyan-400" label="Solar" />
                      <LegendDot className="bg-white/40" label="Grid" />
                    </div>
                  </div>
                  <div className="h-[260px] sm:h-[320px]">
                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                      minWidth={0}
                      initialDimension={{ width: 800, height: 320 }}
                    >
                      <BarChart data={roi.monthlyChart} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                        <CartesianGrid stroke="#ffffff08" vertical={false} />
                        <XAxis dataKey="month" stroke="#666" tick={{ fill: "#888", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis stroke="#666" tick={{ fill: "#888", fontSize: 11 }} tickFormatter={(value) => fmtUSD(Number(value))} axisLine={false} tickLine={false} />
                        <Tooltip
                          cursor={{ fill: "rgba(255,255,255,0.03)" }}
                          contentStyle={{
                            background: "rgba(0,0,0,0.9)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: 16,
                            color: "#fff",
                          }}
                        />
                        <Bar dataKey="solar" stackId="a" fill="#22d3ee" radius={[0, 0, 0, 0]} />
                        <Bar dataKey="grid" stackId="a" fill="rgba(255,255,255,0.25)" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="relative border-t border-white/5 px-5 py-16 sm:px-6 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <motion.div {...fadeUp} className="mb-10 text-left sm:mb-12 sm:text-center">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.4em] text-cyan-300/70">
              {t.lead.eyebrow}
            </p>
            <h2 className="mb-5 text-[2rem] font-semibold leading-tight tracking-tight sm:mb-6 sm:text-4xl md:text-6xl">
              {t.lead.title}
            </h2>
            <p className="text-base leading-relaxed text-gray-400 sm:text-lg">{t.lead.subtitle}</p>
            <div className="mt-6 flex flex-col items-start justify-center gap-3 rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-gray-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3 sm:border-0 sm:bg-transparent sm:p-0">
              <span>
                {t.lead.directContact}: {CONTACT_PERSON}
              </span>
              <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="transition-colors hover:text-white">
                {t.lead.directPhone}: {CONTACT_PHONE}
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-white">
                {t.lead.directEmail}: {CONTACT_EMAIL}
              </a>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 backdrop-blur-xl sm:p-8 md:p-12"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <PremiumInput type="text" placeholder={`${t.lead.name} *`} value={name} onChange={(v) => { setName(v); resetContactStatus(); }} autoComplete="name" />
              <PremiumInput type="text" placeholder={`${t.lead.company} *`} value={company} onChange={(v) => { setCompany(v); resetContactStatus(); }} autoComplete="organization" />
              <PremiumInput type="email" placeholder={`${t.lead.email} *`} value={email} onChange={(v) => { setEmail(v); resetContactStatus(); }} autoComplete="email" />
              <PremiumInput type="tel" placeholder={t.lead.phone} value={phone} onChange={(v) => { setPhone(v); resetContactStatus(); }} autoComplete="tel" />
            </div>

            <div className="mt-6 text-center sm:mt-10">
              <button
                onClick={submitLead}
                disabled={status === "loading"}
                className="group inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-white px-10 py-4 text-base font-medium text-black transition-all duration-300 hover:bg-gray-100 hover:shadow-[0_0_50px_rgba(255,255,255,0.3)] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none sm:w-auto"
              >
                {status === "loading" ? t.lead.submitting : t.lead.submit}
                {status !== "loading" && <Arrow />}
              </button>
            </div>

            {status !== "idle" && status !== "loading" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className={`mt-6 rounded-2xl border px-5 py-4 text-center text-sm backdrop-blur-sm ${
                  status === "success"
                    ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-300"
                    : "border-red-500/20 bg-red-500/5 text-red-300"
                }`}
                role="status"
                aria-live="polite"
              >
                {statusMsg}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/5 px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <LogoMark />
              <div>
                <div className="text-sm font-medium">Vietnam Energy Intelligence</div>
                <div className="text-xs text-gray-500">{t.footer.tagline}</div>
                <div className="mt-2 flex flex-col gap-1 text-xs text-gray-500 sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-1">
                  <span>{CONTACT_PERSON}</span>
                  <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="hover:text-white">{CONTACT_PHONE}</a>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">{CONTACT_EMAIL}</a>
                </div>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              © {new Date().getFullYear()} · {t.footer.rights}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-sm font-medium text-gray-400 transition-colors hover:text-white">
      {children}
    </a>
  );
}

function LogoMark() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-white/20 to-white/5 ring-1 ring-white/10">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none" aria-hidden>
        <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 12l8-5M12 12l-8-5M12 12v10" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" aria-hidden>
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PremiumInput({
  type,
  placeholder,
  value,
  onChange,
  autoComplete,
}: {
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
}) {
  return (
    <input
      type={type}
      inputMode={type === "number" ? "numeric" : undefined}
      min={type === "number" ? 0 : undefined}
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      autoComplete={autoComplete}
      className="min-h-14 w-full rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4 text-base text-white outline-none transition-all duration-300 placeholder:text-gray-500 hover:border-white/20 focus:border-cyan-400/50 focus:bg-white/[0.04] focus:shadow-[0_0_30px_rgba(34,211,238,0.1)] sm:px-5"
    />
  );
}

function EnergyPhotoCard({
  image,
  label,
  desc,
  delay,
}: {
  image: { src: string; alt: string };
  label: string;
  desc: string;
  delay: number;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: EASE, delay }}
      className="group w-[82vw] shrink-0 snap-center overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] md:w-auto"
    >
      <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[16/11]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 768px) 33vw, 82vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
          <figcaption className="text-lg font-semibold text-white">{label}</figcaption>
          <p className="mt-2 text-sm leading-relaxed text-white/75">{desc}</p>
        </div>
      </div>
    </motion.figure>
  );
}

function PremiumSelect({
  placeholder,
  value,
  onChange,
  options,
}: {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div className="group relative">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`min-h-14 w-full appearance-none rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4 text-base outline-none transition-all duration-300 hover:border-white/20 focus:border-cyan-400/50 focus:bg-white/[0.04] sm:px-5 [&>option]:bg-black ${value === "" ? "text-gray-500" : "text-white"}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <svg viewBox="0 0 12 12" className="pointer-events-none absolute right-5 top-1/2 h-3 w-3 -translate-y-1/2 text-gray-400" fill="none" aria-hidden>
        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function KpiCard({
  label,
  value,
  unit,
  delay,
  accent,
}: {
  label: string;
  value: string;
  unit: string;
  delay: number;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      className={`group relative overflow-hidden rounded-3xl border p-5 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] sm:p-6 ${
        accent
          ? "border-cyan-400/20 bg-gradient-to-b from-cyan-500/[0.08] to-cyan-500/[0.01]"
          : "border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent hover:border-white/20"
      }`}
    >
      <p className="mb-4 text-xs uppercase tracking-wider text-gray-500">{label}</p>
      <div className="flex items-baseline gap-1">
        <h3 className={`text-3xl font-semibold tracking-tight sm:text-4xl ${accent ? "text-cyan-100" : ""}`}>{value}</h3>
        {unit && <span className="text-base text-gray-500">{unit}</span>}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}

function LiveStat({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  accent: "cyan" | "green" | "white";
}) {
  const dotColor = accent === "cyan" ? "bg-cyan-400" : accent === "green" ? "bg-emerald-400" : "bg-white";

  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm sm:p-5">
      <div className="mb-2 flex items-center justify-between gap-4">
        <span className="text-xs uppercase tracking-wider text-gray-500">{label}</span>
        <span className="flex items-center gap-1.5 text-[10px] text-gray-500">
          <span className={`relative inline-block h-1.5 w-1.5 rounded-full ${dotColor}`}>
            <span className={`absolute inset-0 animate-ping rounded-full ${dotColor} opacity-60`} />
          </span>
          LIVE
        </span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-semibold">{value}</span>
        <span className="text-xs text-gray-500">{sub}</span>
      </div>
    </div>
  );
}

function LegendDot({ className, label }: { className: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`inline-block h-2 w-2 rounded-full ${className}`} />
      {label}
    </div>
  );
}

function EnergyFlow() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur-sm">
      <div className="mb-4 text-xs uppercase tracking-wider text-gray-500">Energy Flow</div>
      <svg viewBox="0 0 280 120" className="w-full" aria-hidden>
        <g transform="translate(20,60)">
          <circle r="18" fill="rgba(34,211,238,0.1)" stroke="#22d3ee" strokeWidth="1" />
          <text textAnchor="middle" y="4" fill="#22d3ee" fontSize="9" fontWeight="500">
            PV
          </text>
        </g>
        <g transform="translate(140,60)">
          <circle r="22" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <text textAnchor="middle" y="4" fill="#fff" fontSize="9" fontWeight="500">
            BESS
          </text>
        </g>
        <g transform="translate(260,60)">
          <circle r="18" fill="rgba(52,211,153,0.1)" stroke="#34d399" strokeWidth="1" />
          <text textAnchor="middle" y="4" fill="#34d399" fontSize="9" fontWeight="500">
            LOAD
          </text>
        </g>
        <path d="M 38 60 L 118 60" stroke="#22d3ee" strokeWidth="1" strokeDasharray="3 4" opacity="0.6">
          <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="1.2s" repeatCount="indefinite" />
        </path>
        <path d="M 162 60 L 242 60" stroke="#34d399" strokeWidth="1" strokeDasharray="3 4" opacity="0.6">
          <animate attributeName="stroke-dashoffset" from="0" to="-14" dur="1.2s" repeatCount="indefinite" />
        </path>
      </svg>
    </div>
  );
}

function PillarIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
        <rect x="3" y="6" width="18" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 12h18M9 6v12M15 6v12" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
        <rect x="3" y="7" width="16" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M21 10v4M7 11v2M11 11v2M15 11v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M12 4v3M12 17v3M4 12h3M17 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <path d="M12 3L4 8v8l8 5 8-5V8l-8-5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 12L4 8M12 12l8-4M12 12v9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function EnergyGridBackdrop() {
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-[0.15]"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="gridLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
          <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[120, 240, 360, 480, 600, 720].map((y) => (
        <line key={y} x1="0" y1={y} x2="1200" y2={y} stroke="url(#gridLine)" strokeWidth="0.5" />
      ))}
      {[150, 300, 450, 600, 750, 900, 1050].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="800" stroke="url(#gridLine)" strokeWidth="0.5" />
      ))}
      <circle cx="300" cy="240" r="2" fill="#22d3ee">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="750" cy="480" r="2" fill="#22d3ee">
        <animate attributeName="opacity" values="1;0.3;1" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="450" cy="600" r="2" fill="#22d3ee">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="2.5s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
