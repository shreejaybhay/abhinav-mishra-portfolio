"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
    NAV_LINKS,
    ABOUT_METRICS,
    JOURNEY_ITEMS,
    VENTURES,
} from "@/data/portfolioData";

function ArrowUpRight({ className = "w-4 h-4" }) {
    return (
        <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className={className}
            aria-hidden="true"
        >
            <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" />
        </svg>
    );
}

export default function Portfolio() {
    const [activeNav, setActiveNav] = useState("home");
    const [activeVenture, setActiveVenture] = useState("thalassic");
    const [copiedField, setCopiedField] = useState(null);
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        subject: "General Inquiry",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const sections = NAV_LINKS.map((item) => document.getElementById(item.id));
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveNav(entry.target.id);
                    }
                });
            },
            { rootMargin: "-35% 0px -55% 0px" }
        );

        sections.forEach((sec) => sec && observer.observe(sec));
        return () => observer.disconnect();
    }, []);

    const handleCopy = (value, field) => {
        navigator.clipboard.writeText(value);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 1800);
    };

    const handleJumpToVenture = (key) => {
        setActiveVenture(key);
        document.getElementById("ventures")?.scrollIntoView({ behavior: "smooth" });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormState({
                name: "",
                email: "",
                subject: "General Inquiry",
                message: "",
            });
        }, 3500);
    };

    const currentVenture = VENTURES[activeVenture];

    return (
        <div className="min-h-screen bg-[#F2EFE9] text-[#111110]">
            {/* ================= STICKY EDITORIAL NAVBAR ================= */}
            <header className="sticky top-0 z-50 bg-[#F2EFE9]/95 backdrop-blur-sm">
                <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24">
                    <div className="h-[74px] flex items-center justify-between">
                        <div className="flex items-center gap-10 lg:gap-16">
                            <a
                                href="#home"
                                className="font-syne font-bold text-[26px] tracking-[-0.04em] leading-none text-[#111110]"
                            >
                                am.
                            </a>
                            <span className="hidden md:inline-block font-mono text-[10px] tracking-[0.14em] uppercase text-[#2D2D2A]">
                                INDEPENDENT MIND. SHARED AMBITION.
                            </span>
                        </div>

                        <nav className="flex items-center gap-6 sm:gap-10 lg:gap-14">
                            {NAV_LINKS.map((link) => {
                                const isActive = activeNav === link.id;
                                return (
                                    <a
                                        key={link.id}
                                        href={`#${link.id}`}
                                        onClick={() => setActiveNav(link.id)}
                                        className={`relative py-1 text-[13.5px] font-medium transition-colors ${isActive
                                                ? "text-[#111110]"
                                                : "text-[#2D2D2A] hover:text-[#1434CB]"
                                            }`}
                                    >
                                        {link.label}
                                        <span
                                            className={`absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#1434CB] transition-transform duration-300 origin-left ${isActive ? "scale-x-100" : "scale-x-0"
                                                }`}
                                        />
                                    </a>
                                );
                            })}
                        </nav>
                    </div>
                    <div className="h-px w-full bg-[#111110]" />
                </div>
            </header>

            {/* ================= 01 / FULL-VIEWPORT HERO SECTION ================= */}
            <section
                id="home"
                className="min-h-[calc(100svh-75px)] flex flex-col justify-between pt-6 md:pt-8 pb-6"
            >
                <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24 flex-1 flex flex-col justify-between">
                    {/* Top Metadata Kicker */}
                    <p className="font-mono text-[10.5px] tracking-[0.15em] uppercase text-[#2D2D2A] animate-fade-up">
                        DIRECTOR &amp; FOUNDER &nbsp;/&nbsp; MUMBAI, INDIA
                    </p>

                    {/* Main 12-Column Split Centered Vertically */}
                    <div className="my-auto py-8 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                        {/* Left Typography Column */}
                        <div
                            className="lg:col-span-7 animate-fade-up"
                            style={{ animationDelay: "80ms" }}
                        >
                            <h1 className="font-syne font-bold text-[clamp(3.75rem,7.5vw,7.25rem)] leading-[0.93] tracking-[-0.035em] text-[#111110]">
                                Abhinav
                                <br />
                                Mishra.
                            </h1>

                            <p className="font-serif italic text-[clamp(2.4rem,4.2vw,4rem)] leading-[1.05] tracking-[-0.01em] text-[#1434CB] mt-6 md:mt-8">
                                Ideas into
                                <br />
                                real-world impact.
                            </p>

                            <p className="font-sans font-semibold text-[14px] md:text-[15px] text-[#111110] mt-8 md:mt-10">
                                Director &amp; Founder, Sapphire Infotech Solutions
                            </p>

                            <p className="font-sans text-[16px] md:text-[18px] leading-[1.55] text-[#262624] max-w-[460px] mt-3">
                                Connecting people, industries, and opportunities through
                                technology-driven solutions.
                            </p>

                            <div className="mt-8 md:mt-10">
                                <a
                                    href="#contact"
                                    className="group inline-flex items-center justify-between w-[236px] bg-[#1434CB] hover:bg-[#0F27A1] text-white px-6 py-[18px] text-[13.5px] font-medium transition-colors duration-200 rounded-none"
                                >
                                    <span>Get In Touch</span>
                                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                            </div>
                        </div>

                        {/* Right Portrait Column */}
                        <div
                            className="lg:col-span-5 flex flex-col lg:items-end animate-fade-up"
                            style={{ animationDelay: "160ms" }}
                        >
                            <div className="w-full max-w-[540px]">
                                <div className="relative w-full aspect-[4/4.5] max-h-[64svh] bg-[#DFDDD6] overflow-hidden border-b-[5px] border-[#1434CB]">
                                    <span className="absolute top-5 left-5 z-10 font-mono text-[10px] tracking-[0.14em] uppercase text-[#2D2D2A]">
                                        AM — 01
                                    </span>

                                    <Image
                                        src="/images/abhinav.png"
                                        alt="Abhinav Mishra — Director and Founder"
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 42vw"
                                        className="object-cover object-top"
                                    />
                                </div>

                                <p className="mt-3.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#2D2D2A]">
                                    PEOPLE. INDUSTRY. POSSIBILITY.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Hero Index Bar */}
                    <div className="pt-4 border-t border-[#111110] flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-[#2D2D2A]">
                        <span>01 / INTRODUCTION</span>
                        <a
                            href="#about"
                            className="hover:text-[#1434CB] transition-colors"
                        >
                            SCROLL TO EXPLORE ↓
                        </a>
                    </div>
                </div>
            </section>

            {/* ================= 02 / ABOUT & JOURNEY ================= */}
            <section id="about" className="py-24 md:py-32">
                <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        <div className="lg:col-span-5">
                            <p className="font-mono text-[10.5px] tracking-[0.15em] uppercase text-[#1434CB] mb-4">
                                02 / ABOUT ME
                            </p>
                            <h2 className="font-syne font-bold text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02] tracking-[-0.03em]">
                                Building across{" "}
                                <span className="font-serif italic font-normal text-[#1434CB]">
                                    maritime, fintech &amp; tech.
                                </span>
                            </h2>
                        </div>

                        <div className="lg:col-span-7 space-y-8">
                            <p className="text-[17px] md:text-[19px] leading-[1.65] text-[#262624]">
                                I&apos;m Abhinav Mishra—Founder of{" "}
                                <strong className="font-semibold text-[#111110]">
                                    Sapphire Infotech Solutions
                                </strong>{" "}
                                and Director of{" "}
                                <strong className="font-semibold text-[#111110]">HPAY</strong>.
                                Passionate about technology, innovation, and sustainable
                                business growth, I combine expertise in{" "}
                                <strong className="font-semibold text-[#111110]">
                                    AI, machine learning, and digital transformation
                                </strong>{" "}
                                to build high-trust industry partnerships across the maritime
                                and financial sectors.
                            </p>

                            <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#111110]">
                                {ABOUT_METRICS.map((item) => (
                                    <div
                                        key={item.label}
                                        className="p-5 md:p-6 border-r border-b border-[#111110] bg-[#F2EFE9]"
                                    >
                                        <p className="font-syne font-bold text-[22px] md:text-[26px] leading-tight text-[#111110]">
                                            {item.value}
                                        </p>
                                        <p className="mt-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#555550]">
                                            {item.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Career Timeline Ledger */}
                    <div className="mt-24">
                        <div className="flex items-end justify-between pb-4 border-b border-[#111110]">
                            <p className="font-mono text-[10.5px] tracking-[0.15em] uppercase text-[#2D2D2A]">
                                03 / CHRONOLOGY &amp; MILESTONES
                            </p>
                            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#555550]">
                                2018 — PRESENT
                            </span>
                        </div>

                        <div className="divide-y divide-[#111110]/20 border-b border-[#111110]">
                            {JOURNEY_ITEMS.map((item) => (
                                <div
                                    key={item.title}
                                    className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-7 items-baseline transition-colors hover:bg-[#E7E4DC]/60 px-2 -mx-2"
                                >
                                    <div className="md:col-span-3 font-mono text-[11px] tracking-[0.12em] uppercase text-[#1434CB]">
                                        {item.period}
                                    </div>
                                    <div className="md:col-span-3">
                                        <h3 className="font-syne font-bold text-[20px] tracking-[-0.02em] text-[#111110]">
                                            {item.title}
                                        </h3>
                                        <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#555550] mt-1">
                                            {item.role}
                                        </p>
                                    </div>
                                    <div className="md:col-span-5 text-[15px] leading-[1.6] text-[#2D2D2A]">
                                        {item.summary}
                                    </div>
                                    <div className="md:col-span-1 flex md:justify-end">
                                        {item.ventureKey && (
                                            <button
                                                type="button"
                                                onClick={() => handleJumpToVenture(item.ventureKey)}
                                                className="inline-flex items-center gap-1 font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#111110] hover:text-[#1434CB] cursor-pointer"
                                            >
                                                Details
                                                <ArrowUpRight className="w-3.5 h-3.5" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 04 / VENTURES (INVERTED OBSIDIAN BLOCK) ================= */}
            <section
                id="ventures"
                className="bg-[#0C0C0B] text-[#F2EFE9] py-24 md:py-32"
            >
                <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/20">
                        <div>
                            <p className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#5B7CFF] mb-3">
                                04 / FLAGSHIP VENTURES
                            </p>
                            <h2 className="font-syne font-bold text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[0.98] tracking-[-0.03em]">
                                Organizations &amp;{" "}
                                <span className="font-serif italic font-normal text-[#5B7CFF]">
                                    Impact.
                                </span>
                            </h2>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {Object.entries(VENTURES).map(([key, venture]) => {
                                const isSelected = activeVenture === key;
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => setActiveVenture(key)}
                                        className={`px-5 py-3 font-mono text-[11px] tracking-[0.12em] uppercase border transition-colors cursor-pointer ${isSelected
                                                ? "bg-[#1434CB] border-[#1434CB] text-white"
                                                : "bg-transparent border-white/20 text-white/75 hover:border-white hover:text-white"
                                            }`}
                                    >
                                        {venture.index} / {venture.name}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-5 space-y-8">
                            <div>
                                <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-white/60">
                                    {currentVenture.tag}
                                </p>
                                <h3 className="mt-3 font-syne font-bold text-[clamp(1.85rem,3vw,2.7rem)] leading-[1.06] tracking-[-0.02em]">
                                    {currentVenture.name}
                                </h3>
                                <p className="mt-5 text-[16px] leading-[1.7] text-white/80">
                                    {currentVenture.overview}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 border-t border-l border-white/20">
                                {currentVenture.stats.map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="p-5 border-r border-b border-white/20"
                                    >
                                        <p className="font-syne font-bold text-[24px] md:text-[28px] text-white">
                                            {stat.value}
                                        </p>
                                        <p className="mt-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-white/55">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
                            {currentVenture.columns.map((col) => (
                                <div
                                    key={col.heading}
                                    className={`border border-white/20 p-7 md:p-8 ${currentVenture.columns.length === 1 ? "md:col-span-2" : ""
                                        }`}
                                >
                                    <h4 className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#5B7CFF] pb-4 border-b border-white/15">
                                        {col.heading}
                                    </h4>
                                    <ul className="mt-6 space-y-4">
                                        {col.items.map((point, idx) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-4 text-[15px] leading-[1.6] text-white/85"
                                            >
                                                <span className="font-mono text-[11px] text-white/40 pt-1">
                                                    0{idx + 1}
                                                </span>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= 05 / CONTACT SECTION ================= */}
            <section id="contact" className="py-24 md:py-32">
                <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
                        <div className="lg:col-span-5 flex flex-col justify-between">
                            <div>
                                <p className="font-mono text-[10.5px] tracking-[0.15em] uppercase text-[#1434CB] mb-4">
                                    05 / CONTACT
                                </p>
                                <h2 className="font-syne font-bold text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[0.98] tracking-[-0.03em]">
                                    Let&apos;s build{" "}
                                    <span className="font-serif italic font-normal text-[#1434CB]">
                                        something lasting.
                                    </span>
                                </h2>
                                <p className="mt-6 text-[16px] leading-[1.65] text-[#2D2D2A] max-w-md">
                                    Open to strategic partnerships, maritime &amp; fintech
                                    collaborations, and digital transformation initiatives.
                                </p>
                            </div>

                            <div className="mt-12 divide-y divide-[#111110]/20 border-t border-b border-[#111110]">
                                <div className="py-5 flex items-center justify-between gap-4">
                                    <div>
                                        <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#555550]">
                                            Email
                                        </p>
                                        <a
                                            href="mailto:Abhinavm2108@gmail.com"
                                            className="text-[16px] font-medium hover:text-[#1434CB] transition-colors"
                                        >
                                            Abhinavm2108@gmail.com
                                        </a>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleCopy("Abhinavm2108@gmail.com", "email")}
                                        className="font-mono text-[10px] tracking-[0.14em] uppercase px-3 py-1.5 border border-[#111110] hover:bg-[#111110] hover:text-[#F2EFE9] transition-colors cursor-pointer"
                                    >
                                        {copiedField === "email" ? "Copied" : "Copy"}
                                    </button>
                                </div>

                                <div className="py-5 flex items-center justify-between gap-4">
                                    <div>
                                        <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#555550]">
                                            Phone
                                        </p>
                                        <a
                                            href="tel:+918080535352"
                                            className="text-[16px] font-medium hover:text-[#1434CB] transition-colors"
                                        >
                                            +91 80805 35352
                                        </a>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleCopy("+91 80805 35352", "phone")}
                                        className="font-mono text-[10px] tracking-[0.14em] uppercase px-3 py-1.5 border border-[#111110] hover:bg-[#111110] hover:text-[#F2EFE9] transition-colors cursor-pointer"
                                    >
                                        {copiedField === "phone" ? "Copied" : "Copy"}
                                    </button>
                                </div>

                                <div className="py-5">
                                    <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#555550]">
                                        Location
                                    </p>
                                    <p className="text-[16px] font-medium">Mumbai, Maharashtra</p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7 border border-[#111110] p-8 md:p-12 bg-[#F2EFE9]">
                            <p className="font-mono text-[10.5px] tracking-[0.15em] uppercase text-[#2D2D2A] mb-8">
                                DIRECT INQUIRY FORM
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#555550] mb-2"
                                        >
                                            Your Name
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            required
                                            value={formState.name}
                                            onChange={(e) =>
                                                setFormState({ ...formState, name: e.target.value })
                                            }
                                            placeholder="Full name"
                                            className="w-full bg-transparent border-b border-[#111110] py-3 text-[15px] focus:outline-none focus:border-[#1434CB] placeholder:text-[#8A8882]"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#555550] mb-2"
                                        >
                                            Email Address
                                        </label>
                                        <input
                                            id="email"
                                            type="email"
                                            required
                                            value={formState.email}
                                            onChange={(e) =>
                                                setFormState({ ...formState, email: e.target.value })
                                            }
                                            placeholder="you@company.com"
                                            className="w-full bg-transparent border-b border-[#111110] py-3 text-[15px] focus:outline-none focus:border-[#1434CB] placeholder:text-[#8A8882]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="subject"
                                        className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#555550] mb-2"
                                    >
                                        Venture / Topic
                                    </label>
                                    <select
                                        id="subject"
                                        value={formState.subject}
                                        onChange={(e) =>
                                            setFormState({ ...formState, subject: e.target.value })
                                        }
                                        className="w-full bg-[#F2EFE9] border-b border-[#111110] py-3 text-[15px] focus:outline-none focus:border-[#1434CB]"
                                    >
                                        <option value="General Inquiry">General Inquiry</option>
                                        <option value="Sapphire Infotech Solutions">
                                            Sapphire Infotech Solutions
                                        </option>
                                        <option value="Hari Om Thalassic">Hari Om Thalassic</option>
                                        <option value="HPAY / Fintech Partnership">
                                            HPAY / Fintech Partnership
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#555550] mb-2"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        required
                                        value={formState.message}
                                        onChange={(e) =>
                                            setFormState({ ...formState, message: e.target.value })
                                        }
                                        placeholder="Share a brief overview of your project or partnership..."
                                        className="w-full bg-transparent border-b border-[#111110] py-3 text-[15px] focus:outline-none focus:border-[#1434CB] placeholder:text-[#8A8882] resize-none"
                                    />
                                </div>

                                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                                    <button
                                        type="submit"
                                        className="group inline-flex items-center justify-between w-[236px] bg-[#1434CB] hover:bg-[#0F27A1] text-white px-6 py-[18px] text-[13.5px] font-medium transition-colors duration-200 cursor-pointer"
                                    >
                                        <span>Send Message</span>
                                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </button>

                                    {submitted && (
                                        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#1434CB]">
                                            Message received — thank you.
                                        </span>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= FOOTER ================= */}
            <footer className="pb-10">
                <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-24">
                    <div className="pt-6 border-t border-[#111110] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[10px] tracking-[0.14em] uppercase text-[#2D2D2A]">
                        <span>© {new Date().getFullYear()} ABHINAV MISHRA</span>
                        <span>MUMBAI, MAHARASHTRA — INDIA</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}