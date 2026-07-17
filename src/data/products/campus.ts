import type { ProductDetail } from "./types";

export const campus: ProductDetail = {
    id: "campus",
    slug: "/products/campus",
    eyebrow: "Education",
    name: "Campus",
    accent: "#2563eb",
    accentSoft: "#e6efff",
    glyph: "Cm",
    formerly: "For schools, colleges and universities",
    tagline: "A modern operating system for educational institutions.",
    shortDesc:
      "Run admissions, academics, fees and family communication on one secure, easy-to-use platform — built for schools and colleges alike.",
    longDesc:
      "Campus brings every operation of a modern educational institution onto a single, intuitive platform — from admissions and academics to fees, transport and parent communication. Whether you run a single school or a multi-campus university, Campus scales with you and stays simple for the people who use it every day.",
    highlights: [
      "Schools, colleges & universities",
      "Multi-campus, multi-program",
      "Web, iOS & Android",
      "Roles for staff, students & parents",
    ],
    features: [
      {
        title: "Admissions & enrollment",
        desc: "Online applications, document collection, merit lists, seat allocation and offer letters.",
      },
      {
        title: "Fees & finance",
        desc: "Flexible fee structures, online payments, receipts, scholarships and reconciliation.",
      },
      {
        title: "Academics",
        desc: "Timetables, gradebooks, exam scheduling, report cards, curriculum and credit tracking.",
      },
      {
        title: "Attendance",
        desc: "Biometric, RFID and mobile attendance with automated parent and guardian notifications.",
      },
      {
        title: "Stakeholder portals",
        desc: "Dedicated experiences for students, parents, faculty, administrators and management.",
      },
      {
        title: "Transport & hostel",
        desc: "Routes, vehicles, rooms, allocations and live updates for boarders and day scholars.",
      },
      {
        title: "Library & resources",
        desc: "Cataloguing, lending, reservations and digital resource management.",
      },
      {
        title: "Communication",
        desc: "Announcements, circulars, fee reminders and event updates across SMS, email and push.",
      },
      {
        title: "Reporting & insights",
        desc: "KPIs that matter to school heads, principals, deans and trustees — at a glance.",
      },
    ],
    useCases: [
      {
        title: "K–12 schools",
        desc: "Run a primary, secondary or composite school with parent-facing visibility built in.",
      },
      {
        title: "Colleges & universities",
        desc: "Manage programs, departments, credits and multi-campus administration.",
      },
      {
        title: "Multi-branch groups",
        desc: "Standardize operations across a network of institutions while preserving local nuance.",
      },
    ],
    metrics: [
      { value: "100K+", label: "Students supported per institution" },
      { value: "K–PG", label: "From kindergarten to post-graduate" },
      { value: "99.9%", label: "Platform uptime" },
    ],
    pricing: {
      intro:
        "Priced per campus by total active users (students, parents, faculty and admins). Annual billing offers the best value; quarterly and monthly options are available.",
      plans: [
        {
          name: "Starter",
          description: "Single campus, up to 1,000 active users.",
          prices: { monthly: 550, quarterly: 1500, yearly: 4800 },
          unit: "flat per campus",
          features: [
            "Admissions, fees & academics",
            "Attendance & gradebooks",
            "Parent, student & staff portals",
            "Web, iOS & Android apps",
            "Email & chat support",
          ],
        },
        {
          name: "Growth",
          description: "Up to 5,000 active users. Most popular for K–12 and small colleges.",
          prices: { monthly: 1500, quarterly: 4200, yearly: 14400 },
          unit: "flat per campus",
          features: [
            "Everything in Starter",
            "Transport, hostel & library",
            "Advanced reporting & dashboards",
            "Priority support & onboarding",
            "Custom fee structures & scholarships",
          ],
          badge: "Popular",
        },
        {
          name: "AI Pro",
          description: "Add AI to any tier. Designed for institutions ready to automate at scale.",
          prices: { monthly: 2400, quarterly: 6800, yearly: 24000 },
          unit: "add-on per campus",
          features: [
            "AI report cards & teacher comments",
            "AI tutor & LMS content generation",
            "Attendance anomaly detection",
            "At-risk student early warnings",
            "AI parent-communication summaries",
            "Natural-language reporting",
          ],
          highlighted: true,
          badge: "AI",
        },
      ],
      footnote:
        "Multi-campus universities (15,000+ users) and per-user metered pricing ($6/user/year) are available — contact us for a tailored quote.",
    },
  };
