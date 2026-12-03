export const NAV_LINKS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "ventures", label: "Ventures" },
    { id: "contact", label: "Contact" },
];

export const ABOUT_METRICS = [
    { value: "70,000+", label: "Indian seafarers guided" },
    { value: "30+", label: "Pan-India agency partners" },
    { value: "2018", label: "Operating across Mumbai markets" },
];

export const JOURNEY_ITEMS = [
    {
        period: "2026–Present",
        title: "Crescent Technovate Private Limited",
        role: "Founder",
        summary:
            "Partnering with emerging and established businesses to adopt modern software and expand market reach while building dedicated local engineering teams.",
        ventureKey: null,
    },
    {
        period: "2026–Present",
        title: "CRESCENT TECHWORKS INNOVATIONS LLP",
        role: "Founder",
        summary:
            "Digital engineering practice delivering high-performance websites, web applications, and scalable architectures.",
        ventureKey: "crescent",
    },
    {
        period: "Dec 2023–Mar 2026",
        title: "HPAY",
        role: "Former Director",
        summary:
            "Co-led rural and semi-urban fintech operations after graduation, establishing local market trust and industry partnerships before concluding operations in 2026.",
        ventureKey: "hpay",
    },
    {
        period: "2022–Present",
        title: "Hari Om Thalassic",
        role: "Founder",
        summary:
            "Established on a family maritime foundation at DMT Bombay to guide Indian seafarers through training, documentation compliance, and career progression.",
        ventureKey: "thalassic",
    },
    {
        period: "2021–2022",
        title: "Marine Industry",
        role: "Ecosystem & Relations",
        summary:
            "Built direct relationships with merchant navy institutes, shipping companies, and crewing agencies across Mumbai and Navi Mumbai.",
        ventureKey: null,
    },
    {
        period: "2018–2021",
        title: "Hari Om Enterprises",
        role: "Sales & Client Operations",
        summary:
            "Developed foundational expertise in commercial operations, customer needs, and long-term relationship management.",
        ventureKey: null,
    },
];

export const VENTURES = {
    thalassic: {
        shortName: "Hari Om Thalassic",
        name: "Hari Om Thalassic",
        meta: "Est. 2022 · Maritime",
        topicValue: "Hari Om Thalassic",
        statusLabel: "Active · Mumbai & Pan-India",
        logo: "/images/hari-om-thalassic.png",
        logoAlt: "Hari Om Thalassic logo",
        overview:
            "Established in 2022 after recognizing the maritime sector's growth during the 2020 lockdown and national marine initiatives. Building on a family foundation at DMT Bombay, we work closely with Indian seafarers, the backbone of the industry, while partnering with maritime leaders nationwide.",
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
    crescent: {
        shortName: "Crescent Techworks",
        name: "CRESCENT TECHWORKS INNOVATIONS LLP",
        meta: "Est. 2026 · Digital Engineering",
        topicValue: "CRESCENT TECHWORKS INNOVATIONS LLP",
        statusLabel: "Active · Software & Digital Systems",
        logo: "/images/crescent-techworks.webp",
        logoAlt: "CRESCENT TECHWORKS INNOVATIONS LLP logo",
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
        meta: "2023–2026 · Financial Inclusion",
        topicValue: "HPAY / Fintech Partnership",
        statusLabel: "Concluded March 2026 · Financial Inclusion",
        logo: "/images/hpay-logo.png",
        logoAlt: "HPAY logo",
        overview:
            "Launched in 2023 after graduation out of a passion for fintech, HPAY bridged banking gaps in rural and semi-urban India while building strong local market bonds with industry leaders before concluding in 2026 ahead of a new fintech venture.",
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