export const NAV_LINKS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "ventures", label: "Ventures" },
    { id: "contact", label: "Contact" },
];

export const ABOUT_METRICS = [
    { value: "2+", label: "Companies Led" },
    { value: "70,000+", label: "Seafarers Served" },
    { value: "AI & ML", label: "Core Expertise" },
    { value: "2023", label: "Graduated" },
];

export const JOURNEY_ITEMS = [
    {
        period: "2026 — Present",
        title: "Sapphire Infotech Solutions",
        role: "Founder",
        summary:
            "Digital engineering partner building high-performance websites, web apps, and scalable architectures.",
        ventureKey: "sapphire",
    },
    {
        period: "Dec 2023 — Mar 2026",
        title: "HPAY",
        role: "Director",
        summary:
            "Financial inclusion platform delivering UPI, AEPS, bill payments, and travel bookings to rural & semi-urban India.",
        ventureKey: "hpay",
    },
    {
        period: "2022 — Present",
        title: "Hari Om Thalassic",
        role: "Founder",
        summary:
            "Pan-India maritime venture supporting merchant navy professionals across training, documentation, and career growth.",
        ventureKey: "thalassic",
    },
    {
        period: "2021 — 2022",
        title: "Marine Industry",
        role: "Ecosystem & Relations",
        summary:
            "Built direct industry relationships with merchant navy institutes, shipping companies, and agencies across Mumbai & Navi Mumbai.",
        ventureKey: null,
    },
    {
        period: "2018 — 2021",
        title: "Hari Om Enterprises",
        role: "Sales & Client Operations",
        summary:
            "Developed foundational expertise in customer understanding, relationship management, and operations.",
        ventureKey: null,
    },
];

export const VENTURES = {
    thalassic: {
        shortName: "Hari Om Thalassic",
        name: "Hari Om Thalassic",
        meta: "Est. 2022 · Maritime",
        overview:
            "Supporting merchant navy professionals at every stage of their career with trusted guidance, maritime documentation, training coordination, and Pan-India industry connections.",
        stats: [
            { value: "70,000+", label: "Seafarers served" },
            { value: "100%", label: "Annual revenue growth" },
            { value: "50%", label: "Avg. profit growth" },
            { value: "60%", label: "Annual reach growth" },
            { value: "30+", label: "Pan-India agencies" },
            { value: "20–30", label: "Dedicated team" },
        ],
        columns: [
            {
                heading: "Services",
                items: [
                    "Maritime training & documentation support",
                    "Career guidance for aspiring and active seafarers",
                    "End-to-end assistance across every career milestone",
                    "Documentation compliance throughout service",
                    "Rank upgradation support for merchant navy crew",
                ],
            },
            {
                heading: "Industry Network",
                items: [
                    "Single point of contact across Mumbai & Navi Mumbai training institutes",
                    "Active collaborations with maritime organizations nationwide",
                    "Strategic partnerships with 30+ agencies Pan-India",
                ],
            },
        ],
    },
    sapphire: {
        shortName: "Sapphire Infotech",
        name: "Sapphire Infotech Solutions",
        meta: "Founded 2026 · Digital Solution Partner",
        overview:
            "We build modern websites, web applications, and digital experiences engineered for speed, clarity, and measurable business growth.",
        stats: [
            { value: "20+", label: "Projects delivered" },
            { value: "25+", label: "Team members" },
            { value: "15+", label: "Happy clients" },
            { value: "1+", label: "Year experience" },
        ],
        columns: [
            {
                heading: "What We Do",
                items: [
                    "Modern websites, web apps, and brand digital experiences",
                    "Clean design systems, fast load performance, and scalable code",
                    "Metric-driven execution from wireframe architecture to launch",
                    "Deployment optimization, backend scaling, and lean infrastructure",
                ],
            },
        ],
    },
    hpay: {
        shortName: "HPAY",
        name: "HPAY",
        meta: "2023 – 2026 · Financial Inclusion",
        overview:
            "Bridging banking infrastructure gaps in rural and semi-urban India with accessible, secure, and convenient digital financial services.",
        stats: [
            { value: "UPI", label: "Instant transfers" },
            { value: "AEPS", label: "Aadhaar banking" },
            { value: "Rural India", label: "Primary reach" },
        ],
        columns: [
            {
                heading: "Platform Capabilities",
                items: [
                    "UPI money transfers and everyday digital banking",
                    "AEPS (Aadhaar Enabled Payment System) access",
                    "Utility bill payments for individuals and local businesses",
                    "Bus, flight, and hotel reservation bookings",
                ],
            },
        ],
    },
};