import {
    ArrowRight,
    BarChart3,
    Bot,
    BrainCircuit,
    Cpu,
    Braces,
    CircleCheckBig,
    Code2,
    Compass,
    Headphones,
    HeartHandshake,
    Layers,
    LifeBuoy,
    MessageSquareText,
    Palette,
    Quote,
    Rocket,
    Search,
    ShieldCheck,
    Smartphone,
    Star,
    TrendingUp,
    Users,
    Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";
import brandIcon from "../assets/codeshyn-icon.svg";
import workflowImage from "../assets/hero-team.jpg";
import ctaImage from "../assets/cta-team.jpg";
import aiAutomationDark from "../assets/ai-automation-illustration.png";
import aiAutomationLight from "../assets/ai-automation-illustration-light.png";
import { useTheme } from "../hooks/useTheme";

/* -------------------------------------------------------------------------- */
/*  Content                                                                   */
/* -------------------------------------------------------------------------- */

const services = [
    {
        icon: Code2,
        title: "Web development",
        description:
            "Fast, responsive websites and web apps built around how your business actually works.",
    },
    {
        icon: Smartphone,
        title: "Mobile applications",
        description:
            "Android and iOS apps that feel native, load quickly and are easy to keep improving.",
    },
    {
        icon: Layers,
        title: "Software solutions",
        description:
            "Custom software that replaces manual steps, connects your tools and saves your team time.",
    },
    {
        icon: BrainCircuit,
        title: "AI & digital transformation",
        description:
            "A practical path from spreadsheets and manual steps to connected workflows, custom AI agents and modern automation.",
    },
];

const reasons = [
    {
        icon: Users,
        title: "Collaborative partnership",
        text: "Clear communication and close involvement at every stage.",
    },
    {
        icon: ShieldCheck,
        title: "Reliable solutions",
        text: "Secure architecture, thorough quality checks and maintainable code.",
    },
    {
        icon: Rocket,
        title: "Growth-focused delivery",
        text: "Scalable foundations that evolve as your business grows.",
    },
    {
        icon: Headphones,
        title: "Continued support",
        text: "A dependable technology partner after launch and handover.",
    },
];

const process = [
    {
        number: "01",
        icon: Search,
        title: "Discover",
        description:
            "We learn your goals, audience, requirements and what success looks like.",
        deliverable: "Goals & brief",
    },
    {
        number: "02",
        icon: BarChart3,
        title: "Analyze",
        description:
            "We evaluate workflows, technical constraints, priorities and the smartest architecture.",
        deliverable: "Scope & roadmap",
    },
    {
        number: "03",
        icon: Palette,
        title: "Design",
        description:
            "We shape a clear experience and a polished interface that fit your brand.",
        deliverable: "UX & UI system",
    },
    {
        number: "04",
        icon: Braces,
        title: "Develop",
        description:
            "We build secure, responsive and maintainable software with modern practices.",
        deliverable: "Production build",
    },
    {
        number: "05",
        icon: CircleCheckBig,
        title: "Deliver",
        description:
            "We test thoroughly, launch with confidence and stay on hand for what comes next.",
        deliverable: "QA & launch",
    },
];

const reviews = [
    {
        name: "Nadeesha Perera",
        initials: "NP",
        role: "Operations Lead, LankaFresh Logistics",
        project: "Custom Software",
        rating: 5,
        quote:
            "CodeShyn replaced our scattered spreadsheets with one clear operations dashboard. Our dispatch team picked it up on day one and weekly reporting now takes minutes.",
    },
    {
        name: "Rohan Silva",
        initials: "RS",
        role: "Founder, CeylonCraft Studio",
        project: "Web Platform",
        rating: 5,
        quote:
            "Every milestone was communicated clearly and delivered on schedule. The new storefront feels fast on mobile and gave our customers a much smoother checkout.",
    },
    {
        name: "Amaya Fernando",
        initials: "AF",
        role: "Product Manager, FinEdge Solutions",
        project: "Mobile App",
        rating: 5,
        quote:
            "From discovery workshops to launch support, the team stayed thoughtful and responsive. They solved complex workflow edge cases without adding clutter to the interface.",
    },
    {
        name: "Kasun Jayawardena",
        initials: "KJ",
        role: "Director, Harborline Freight",
        project: "Digital Transformation",
        rating: 5,
        quote:
            "Moving away from manual paperwork felt daunting until CodeShyn mapped out a phased rollout. Every department adopted the new portal smoothly.",
    },
    {
        name: "Dilani Ratnayake",
        initials: "DR",
        role: "Co-founder, BrightPath Learning",
        project: "Product Design",
        rating: 5,
        quote:
            "Their design prototypes helped us validate ideas with students before writing a single line of production code. Clear, thoughtful, and dependable throughout.",
    },
    {
        name: "Tharindu Wickramasinghe",
        initials: "TW",
        role: "Head of IT, MetroCare Clinics",
        project: "Ongoing Support",
        rating: 5,
        quote:
            "Having a team that stays engaged after launch makes all the difference. Updates, security improvements, and new booking features ship cleanly every month.",
    },
];

const focusRing =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

function SectionLabel({ children }) {
    return (
        <p className="mb-4 text-sm font-semibold text-[var(--accent)]">
            {children}
        </p>
    );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

function Home() {
    const theme = useTheme();

    return (
        <div className="overflow-hidden bg-[var(--bg)] text-[var(--text)]">
            {/* Scoped styles: dot grid (echoes the brand banner) + one entrance sequence */}
            <style>{`
                .cs-dots {
                    background-image: radial-gradient(var(--border) 1.25px, transparent 1.25px);
                    background-size: 28px 28px;
                    -webkit-mask-image: radial-gradient(ellipse 80% 70% at 70% 30%, #000 20%, transparent 75%);
                            mask-image: radial-gradient(ellipse 80% 70% at 70% 30%, #000 20%, transparent 75%);
                }
                .cs-dots-light {
                    background-image: radial-gradient(rgba(255,255,255,.22) 1.25px, transparent 1.25px);
                    background-size: 28px 28px;
                }
                @keyframes cs-grow {
                    from { transform: scaleY(0); }
                    to   { transform: scaleY(1); }
                }
                @keyframes cs-ping {
                    75%, 100% { transform: scale(2.2); opacity: 0; }
                }
                @keyframes cs-marquee {
                    from { transform: translateX(0); }
                    to   { transform: translateX(-50%); }
                }
                .cs-grow { transform-origin: bottom; animation: cs-grow .7s cubic-bezier(.2,.7,.2,1) both; }
                .cs-ping { animation: cs-ping 1.8s cubic-bezier(0,0,.2,1) 3; }
                .cs-reviews-track {
                    display: flex;
                    width: max-content;
                    animation: cs-marquee 42s linear infinite;
                    will-change: transform;
                }
                @media (min-width: 640px) {
                    .cs-reviews-viewport {
                        -webkit-mask-image: linear-gradient(to right, transparent, #000 3%, #000 97%, transparent);
                                mask-image: linear-gradient(to right, transparent, #000 3%, #000 97%, transparent);
                    }
                }
                .cs-reviews-viewport:hover .cs-reviews-track,
                .cs-reviews-viewport:focus-within .cs-reviews-track {
                    animation-play-state: paused;
                }
                @media (prefers-reduced-motion: reduce) {
                    .cs-grow, .cs-ping { animation: none; }
                    .cs-reviews-viewport {
                        -webkit-mask-image: none;
                                mask-image: none;
                    }
                    .cs-reviews-track {
                        animation: none;
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
                        gap: 1.5rem;
                        width: 100%;
                    }
                    .cs-review-item {
                        width: 100%;
                        padding-right: 0;
                    }
                    .cs-review-clone {
                        display: none;
                    }
                }
            `}</style>

            {/* ------------------------------------------------------------ */}
            {/* HERO                                                         */}
            {/* ------------------------------------------------------------ */}
            <section className="page-hero relative isolate px-6 pb-16 pt-6 sm:px-8 sm:pt-8 md:pb-20 md:pt-10 lg:px-10">
                <div aria-hidden="true" className="cs-dots pointer-events-none absolute inset-0 -z-10" />
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-[var(--accent-bg)] blur-[130px]" />
                <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-[var(--brand-glow)] blur-[110px]" />

                <div className="relative mx-auto grid w-full max-w-[90rem] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
                    {/* Copy */}
                    <div>
                        <div
                            className="cs-rise font-brand gradient-text mb-3 inline-flex items-center text-xs font-extrabold uppercase tracking-[0.18em] sm:text-[13px]"
                            style={{ animationDelay: "0ms" }}
                        >
                            Strategy · Design · Development
                        </div>

                        <h1
                            className="cs-rise max-w-3xl text-[clamp(2.5rem,5.8vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[var(--text-h)]"
                            style={{ animationDelay: "80ms" }}
                        >
                            We turn ideas into
                            <span className="gradient-text block pb-1">digital products that work.</span>
                        </h1>

                        <p
                            className="cs-rise mt-6 max-w-xl text-base leading-7 sm:text-lg sm:leading-8"
                            style={{ animationDelay: "160ms" }}
                        >
                            CodeShyn partners with ambitious businesses to design, build and improve
                            websites, applications, AI automation systems and software that people enjoy using.
                        </p>

                        <div
                            className="cs-rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
                            style={{ animationDelay: "240ms" }}
                        >
                            <Link to="/contact" className={`btn-primary h-12 w-full px-6 sm:w-auto ${focusRing}`}>
                                <span className="gradient-text">Start your project</span>
                                <ArrowRight size={18} aria-hidden="true" />
                            </Link>
                            <Link to="/services" className={`btn-secondary h-12 w-full px-6 sm:w-auto ${focusRing}`}>
                                Explore our services
                            </Link>
                        </div>

                        <ul
                            className="cs-rise mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm"
                            style={{ animationDelay: "320ms" }}
                        >
                            {[
                                { label: "Clear communication", Icon: MessageSquareText },
                                { label: "Built to scale", Icon: TrendingUp },
                                { label: "Support after launch", Icon: LifeBuoy },
                            ].map(({ label, Icon }) => (
                                <li key={label} className="flex items-center gap-2">
                                    <Icon size={16} strokeWidth={2} aria-hidden="true" className="shrink-0 text-[var(--accent)]" />
                                    {label}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Website and product dashboard design canvas */}
                    <div
                        role="img"
                        aria-label="A polished CodeShyn website presentation with an overlapping project analytics dashboard"
                        className="cs-rise cs-design-canvas relative mx-auto w-full max-w-[43rem] lg:mx-0 lg:ml-auto"
                        style={{ animationDelay: "200ms" }}
                    >
                        <div aria-hidden="true" className="cs-canvas-glow absolute -inset-6 -z-10 rounded-[3rem]" />

                        <div className="cs-web-presentation relative overflow-hidden rounded-[1.4rem] border">
                            <div className="cs-browser-bar flex items-center gap-2 border-b px-4 py-3">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#ff8178]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#ffc76b]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#53c69a]" />
                                <div className="cs-address-bar ml-4 flex h-7 min-w-0 flex-1 items-center rounded-md border px-3 text-[9px]">
                                    <span className="truncate">codeshyn.com</span>
                                </div>
                                <span className="ml-2 hidden text-[9px] font-medium sm:block">•••</span>
                            </div>

                            <div className="cs-webpage">
                                <div className="flex items-center justify-between border-b pb-3">
                                    <div className="flex items-center gap-2">
                                        <img src={brandIcon} alt="" aria-hidden="true" className="h-7 w-7 rounded-lg" />
                                        <span className="text-xs font-bold tracking-tight">CodeShyn</span>
                                    </div>
                                    <nav aria-hidden="true" className="hidden items-center gap-5 text-[9px] font-medium sm:flex">
                                        <span>What we do</span>
                                        <span>Our approach</span>
                                        <span>About us</span>
                                    </nav>
                                    <span className="text-[9px] font-semibold text-[var(--cs-electric)]">Let’s talk <span aria-hidden="true">↗</span></span>
                                </div>

                                <div className="cs-web-hero grid items-center gap-5 py-5 sm:grid-cols-[1.05fr_.95fr] sm:py-6">
                                    <div className="relative z-10">
                                        <p className="mb-3 text-[8px] font-bold uppercase tracking-[.2em] text-[var(--cs-electric)]">Digital, made meaningful</p>
                                        <h2 className="cs-web-title font-bold leading-[1.04] tracking-[-.045em]">
                                            Make your next<br />big thing <span>happen.</span>
                                        </h2>
                                        <p className="mt-3 max-w-[15rem] text-[10px] leading-[1.7]">
                                            Thoughtful design and dependable technology, made around the people who use it.
                                        </p>
                                        <div className="mt-4 flex items-center gap-3">
                                            <span className="text-[9px] font-semibold">Our approach <span aria-hidden="true">→</span></span>
                                        </div>
                                    </div>
                                    <div className="cs-web-photo relative min-h-[8rem] overflow-hidden rounded-xl sm:min-h-[10rem]">
                                        <img src={workflowImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
                                        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-[#071629]/35 via-transparent to-[var(--cs-aqua)]/20" />
                                        <span className="absolute bottom-3 left-3 rounded-md border border-white/30 bg-[#081526]/70 px-2.5 py-2 text-[8px] font-medium text-white backdrop-blur-sm">Ideas, in good company.</span>
                                    </div>
                                </div>

                                <div className="cs-web-foot flex items-center justify-between border-t pt-3">
                                    <p className="text-[8px] font-semibold uppercase tracking-[.14em]">Built for what’s next</p>
                                    <div className="flex items-center gap-4 text-[8px]">
                                        <span><strong className="mr-1 text-[11px]">12+</strong> years of craft</span>
                                        <span><strong className="mr-1 text-[11px]">40</strong> projects shipped</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div aria-hidden="true" className="cs-dashboard absolute right-0 z-10 overflow-hidden rounded-2xl border">
                            <div className="flex min-h-[12.5rem]">
                                <div className="cs-dashboard-rail flex w-11 shrink-0 flex-col items-center gap-4 border-r py-4">
                                    <img src={brandIcon} alt="" aria-hidden="true" className="h-6 w-6 rounded-md" />
                                    <span title="AI assistant" className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--cs-electric)]/15 text-[var(--cs-aqua)]">
                                        <Bot size={12} aria-hidden="true" />
                                    </span>
                                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--cs-electric)]/15 text-[10px] text-[var(--cs-aqua)]">▦</span>
                                    <span className="text-[10px] opacity-50">◷</span>
                                    <span className="text-[10px] opacity-50">⌘</span>
                                    <span className="mt-auto text-[10px] opacity-50">⚙</span>
                                </div>
                                <div className="min-w-0 flex-1 p-3.5 sm:p-4">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="text-[8px] font-semibold uppercase tracking-[.14em] text-[var(--cs-electric-60)]">Workspace / Overview</p>
                                            <p className="cs-dashboard-heading mt-1 text-sm font-bold tracking-tight sm:text-base">Good morning, Alex</p>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <span title="AI model" className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--cs-electric)]/20 bg-[var(--cs-electric)]/10 text-[var(--cs-electric)]">
                                                <BrainCircuit size={12} aria-hidden="true" />
                                            </span>
                                            <span title="AI processing" className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--cs-aqua)]/20 bg-[var(--cs-aqua)]/10 text-[var(--cs-aqua)]">
                                                <Cpu size={12} aria-hidden="true" />
                                            </span>
                                        </div>
                                    </div>
                                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                                        <div className="cs-dashboard-stat rounded-lg border p-2">
                                            <p className="text-[8px]">Project progress</p>
                                            <p className="cs-dashboard-value mt-1 text-sm font-bold">78% <span className="text-[8px] font-semibold text-[var(--cs-aqua)]">↗ 12%</span></p>
                                        </div>
                                        <div className="cs-dashboard-stat rounded-lg border p-2">
                                            <p className="text-[8px]">Tasks completed</p>
                                            <p className="cs-dashboard-value mt-1 text-sm font-bold">24<span className="text-[9px] font-medium opacity-60"> / 31</span></p>
                                        </div>
                                        <div className="cs-dashboard-stat rounded-lg border p-2">
                                            <p className="text-[8px]">Next milestone</p>
                                            <p className="cs-dashboard-value mt-1 text-sm font-bold">Design QA</p>
                                        </div>
                                        <div className="cs-dashboard-stat rounded-lg border p-2">
                                            <p className="text-[8px]">Release target</p>
                                            <p className="cs-dashboard-value mt-1 text-sm font-bold">v2.4 <span className="text-[8px] font-semibold text-[var(--cs-aqua)]">Ready</span></p>
                                        </div>
                                    </div>
                                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                                        <div className="cs-chart-panel flex flex-col justify-between rounded-lg border px-3 py-2.5 sm:col-span-1">
                                            <div>
                                                <p className="text-[8px] font-medium">Sprint health</p>
                                                <p className="cs-dashboard-value mt-1 text-[10px] font-semibold">
                                                    96% <span className="text-[8px] font-semibold text-[var(--cs-aqua)]">Live</span>
                                                </p>
                                            </div>
                                            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-current/10">
                                                <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-[var(--cs-electric)] to-[var(--cs-aqua)]" />
                                            </div>
                                        </div>
                                        <div className="cs-chart-panel flex items-center gap-3 rounded-lg border px-3 py-2.5 sm:col-span-2">
                                            <div className="min-w-[5rem]">
                                                <p className="text-[8px] font-medium">Delivery momentum</p>
                                                <p className="cs-dashboard-value mt-1 text-[10px] font-semibold">On track <span className="text-[8px] font-normal opacity-60">· This month</span></p>
                                            </div>
                                            <svg className="h-10 min-w-0 flex-1" viewBox="0 0 220 42" fill="none" preserveAspectRatio="none">
                                                <path d="M1 34.5H219M1 21.5H219M1 8.5H219" stroke="currentColor" strokeOpacity=".09" />
                                                <path d="M2 32C20 30 20 24 39 27S61 32 78 21 102 23 119 15 145 22 161 12 181 15 198 7 211 9 218 4" stroke="#19c3ff" strokeWidth="2.5" strokeLinecap="round" />
                                                <path d="M2 32C20 30 20 24 39 27S61 32 78 21 102 23 119 15 145 22 161 12 181 15 198 7 211 9 218 4V42H2V32Z" fill="url(#chart-fill)" />
                                                <defs><linearGradient id="chart-fill" x1="110" y1="4" x2="110" y2="42" gradientUnits="userSpaceOnUse"><stop stopColor="#19c3ff" stopOpacity=".22" /><stop offset="1" stopColor="#19c3ff" stopOpacity="0" /></linearGradient></defs>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------------------ */}
            {/* CAPABILITIES                                                 */}
            {/* ------------------------------------------------------------ */}
            <section aria-label="What working with CodeShyn delivers" className="border-y border-[var(--border)] bg-[var(--surface)] px-4 py-10 sm:px-6 lg:px-10">
                <div className="mx-auto grid w-full max-w-[90rem] gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {[
                        {
                            icon: Compass,
                            label: "Built for progress",
                            text: "Practical solutions shaped around real business priorities.",
                        },
                        {
                            icon: Workflow,
                            label: "Clear collaboration",
                            text: "Visible decisions, steady updates and no unnecessary complexity.",
                        },
                        {
                            icon: Layers,
                            label: "Thoughtful design",
                            text: "Clear, accessible interfaces shaped around the people using them.",
                        },
                        {
                            icon: ShieldCheck,
                            label: "Dependable quality",
                            text: "Secure foundations, careful checks and maintainable code.",
                        },
                        {
                            icon: HeartHandshake,
                            label: "Support that continues",
                            text: "A long-term partner for improvements, maintenance and growth.",
                        },
                    ].map(({ icon: Icon, label, text }) => (
                        <article
                            key={label}
                            className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)]/45 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:bg-[var(--bg)] last:sm:col-span-2 last:lg:col-span-1"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <h2 className="text-[15px] font-bold leading-snug tracking-tight text-[var(--text-h)]">
                                    {label}
                                </h2>
                                <Icon
                                    size={26}
                                    strokeWidth={1.5}
                                    aria-hidden="true"
                                    className="shrink-0 text-[var(--text)]/40 transition-colors duration-300 group-hover:text-[var(--accent)]"
                                />
                            </div>
                            <p className="mt-3 text-sm leading-6 text-[var(--text)]">
                                {text}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            {/* ------------------------------------------------------------ */}
            {/* OUTCOMES                                                     */}
            {/* ------------------------------------------------------------ */}
            <section className="px-6 py-20 sm:px-8 sm:py-28 lg:px-10">
                <div className="mx-auto w-full max-w-[90rem]">
                    <div className="mb-12 max-w-2xl">

                        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-h)] sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                            Everything we build has a purpose
                        </h2>
                    </div>

                    <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
                        {/* Feature: complex work, simplified */}
                        <article className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9">
                            <div aria-hidden="true" className="absolute -right-24 -top-28 h-64 w-64 rounded-full bg-[var(--accent-bg)] blur-3xl" />
                            <div className="relative grid h-full gap-8 md:grid-cols-[1fr_0.9fr] md:items-center">
                                <div>
                                    <h3 className="text-2xl font-bold tracking-tight text-[var(--text-h)] sm:text-3xl">
                                        Make complex work feel simple
                                    </h3>
                                    <p className="mt-3 max-w-md leading-7">
                                        We turn tangled workflows into clear, accessible screens so people
                                        can make decisions and finish tasks with confidence.
                                    </p>
                                </div>

                                <div className="relative min-h-64 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-lg">
                                    <img
                                        src={ctaImage}
                                        alt="Modern team using a digital workspace"
                                        className="absolute inset-0 h-full w-full object-cover"
                                    />
                                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/55 via-transparent to-transparent" />
                                    <div className="workflow-status-card absolute bottom-4 left-4 right-4 rounded-xl border p-3 shadow-[0_14px_36px_rgba(8,21,38,.22)]">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent-bg)] text-[var(--accent)]">
                                                <CircleCheckBig size={21} strokeWidth={2} aria-hidden="true" />
                                            </span>
                                            <div>
                                                <p className="workflow-status-title text-sm font-bold">Workflow ready</p>
                                                <p className="workflow-status-subtitle mt-0.5 text-xs">Clear · Connected · Efficient</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </article>

                        <div className="grid gap-5">
                            <article className="rounded-3xl border border-[var(--border)] bg-[var(--bg-secondary)] p-7">
                                <MessageSquareText className="text-[var(--accent)]" size={24} aria-hidden="true" />
                                <h3 className="mt-5 text-xl font-bold tracking-tight text-[var(--text-h)]">Stay informed</h3>
                                <p className="mt-2 text-sm leading-7">
                                    Direct communication, visible progress and every decision written down.
                                </p>
                            </article>
                            <article className="rounded-3xl border border-[var(--border)] bg-[var(--bg-secondary)] p-7">
                                <Rocket className="text-[var(--accent-secondary)]" size={24} aria-hidden="true" />
                                <h3 className="mt-5 text-xl font-bold tracking-tight text-[var(--text-h)]">Plan for growth</h3>
                                <p className="mt-2 text-sm leading-7">
                                    Flexible foundations that evolve with your users, team and business.
                                </p>
                            </article>
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------------------ */}
            {/* ------------------------------------------------------------ */}
            {/* SERVICES                                                     */}
            {/* ------------------------------------------------------------ */}
            <section className="border-y border-[var(--border)] bg-[var(--surface)] px-6 py-20 sm:px-8 sm:py-28 lg:px-10">
                <div className="mx-auto grid w-full max-w-[90rem] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <div className="lg:sticky lg:top-28 lg:self-start">

                        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-h)] sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                            Digital solutions for real-world needs
                        </h2>
                        <p className="mt-5 max-w-md leading-7">
                            Choose the expertise you need today. We'll shape the right solution around your goals.
                        </p>
                        <Link to="/services" className={`btn-secondary mt-8 h-12 px-6 ${focusRing}`}>
                            View all services
                            <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                    </div>

                    <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                        {services.map((service) => {
                            const Icon = service.icon;
                            return (
                                <li key={service.title}>
                                    <Link
                                        to="/services"
                                        className={`group flex items-start gap-5 px-2 py-7 transition-colors hover:bg-[var(--accent-bg)] sm:items-center sm:gap-6 sm:px-5 sm:py-8 ${focusRing}`}
                                    >
                                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
                                            <Icon size={26} aria-hidden="true" />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <h3 className="text-xl font-bold tracking-tight text-[var(--text-h)]">
                                                {service.title}
                                            </h3>
                                            <p className="mt-1.5 max-w-lg text-sm leading-7">{service.description}</p>
                                        </span>
                                        <ArrowRight
                                            size={20}
                                            aria-hidden="true"
                                            className="mt-1 shrink-0 text-[var(--text)] transition-all group-hover:translate-x-1 group-hover:text-[var(--accent)] sm:mt-0"
                                        />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------------------ */}
            {/* AI SYSTEM AUTOMATION                                         */}
            {/* ------------------------------------------------------------ */}
            <section className="px-6 py-20 sm:px-8 sm:py-24 lg:px-10" aria-label="AI system automation">
                <div className="mx-auto grid w-full max-w-[90rem] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                    <div>

                        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-h)] sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                            Automate workflows with{" "}
                            <span className="gradient-text">intelligent AI systems</span>
                        </h2>
                        <p className="mt-5 max-w-xl leading-7">
                            We build and integrate custom AI automation systems that connect your
                            apps, databases and daily operations—turning repetitive manual steps into
                            dependable, monitored workflows.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                {
                                    icon: Bot,
                                    title: "AI agents & copilots",
                                    text: "Task-ready assistants trained around your business rules and knowledge.",
                                },
                                {
                                    icon: Workflow,
                                    title: "Workflow orchestration",
                                    text: "Multi-step triggers, approvals and routing across your internal tools.",
                                },
                                {
                                    icon: Cpu,
                                    title: "API & system sync",
                                    text: "Seamless integration with CRMs, ERPs, email, Slack and databases.",
                                },
                                {
                                    icon: ShieldCheck,
                                    title: "Controlled & auditable",
                                    text: "Clear guardrails, fallback paths and human-in-the-loop checkpoints.",
                                },
                            ].map(({ icon: Icon, title, text }) => (
                                <div
                                    key={title}
                                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
                                >
                                    <div className="flex items-center gap-2.5">
                                        <Icon size={18} aria-hidden="true" className="shrink-0 text-[var(--accent)]" />
                                        <h3 className="text-sm font-bold text-[var(--text-h)]">{title}</h3>
                                    </div>
                                    <p className="mt-2 text-xs leading-6 text-[var(--text)]">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative flex items-center justify-center">
                        <img
                            src={theme === "light" ? aiAutomationLight : aiAutomationDark}
                            alt="Isometric illustration of a connected AI automation core orchestrating workflow triggers, routing, APIs, and automated actions"
                            className="w-full max-w-[38rem] object-contain"
                        />
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------------------ */}
            {/* BRAND STORY IMAGE                                            */}
            {/* ------------------------------------------------------------ */}
            <section className="px-0 py-8 sm:px-8 sm:py-10 lg:px-10" aria-label="CodeShyn approach image">
                <div className="relative mx-auto min-h-[520px] w-full max-w-[90rem] overflow-hidden sm:rounded-[2rem]">
                    <img
                        className="absolute inset-0 h-full w-full object-cover"
                        src={workflowImage}
                        alt="Modern digital team working in a collaborative office"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,21,38,.82)_0%,rgba(8,21,38,.68)_36%,rgba(8,21,38,.22)_70%,rgba(8,21,38,.06)_100%)]" />
                    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,21,38,.52)_0%,transparent_58%)]" />

                    <div className="relative flex min-h-[520px] items-center px-6 py-16 sm:px-12 lg:px-16">
                        <div className="max-w-[38rem]">
                            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
                                How we create
                            </p>
                            <h2 className="text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[#e2e8f0] sm:text-5xl">
                                From meaningful idea to
                                <span className="block text-[var(--accent-secondary)]">a product people trust.</span>
                            </h2>
                            <p className="mt-6 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
                                We combine strategy, design and engineering to turn
                                complex challenges into clear, useful digital experiences.
                            </p>
                            <Link
                                to="/about"
                                className="btn-primary mt-8 h-12 px-6"
                            >
                                <span className="gradient-text">Discover our approach</span>
                                <ArrowRight size={18} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------------------ */}
            {/* WHY CODESHYN                                                 */}
            {/* ------------------------------------------------------------ */}
            <section className="px-6 py-12 sm:px-8 sm:py-16 lg:px-10">
                <div className="mx-auto grid w-full max-w-[90rem] gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
                    <div>

                        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-h)] sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                            A partner invested in your progress
                        </h2>
                        <p className="mt-5 max-w-xl leading-7">
                            We combine thoughtful strategy, strong engineering and polished design to
                            create dependable products that are easy to use and ready to scale.
                        </p>
                        <Link to="/about" className={`btn-secondary mt-8 h-12 px-6 ${focusRing}`}>
                            About CodeShyn
                            <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
                        {reasons.map(({ icon: Icon, title, text }) => (
                            <div key={title} className="border-t border-[var(--border)] pt-6">
                                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-bg)] text-[var(--accent-secondary)]">
                                    <Icon aria-hidden="true" size={22} />
                                </span>
                                <h3 className="text-lg font-bold tracking-tight text-[var(--text-h)]">{title}</h3>
                                <p className="mt-2 text-sm leading-7">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------------------ */}
            {/* PROCESS (a real sequence, so it keeps its numbers)           */}
            {/* ------------------------------------------------------------ */}
            <section className="border-y border-[var(--border)] bg-[var(--surface)] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
                <div className="mx-auto w-full max-w-[90rem]">
                    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                        <div className="max-w-2xl">

                            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-h)] sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                                From idea to successful launch
                            </h2>
                            <p className="mt-4 leading-7">
                                A practical, transparent process keeps every project focused,
                                organized and moving toward measurable results.
                            </p>
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                            5 focused stages
                        </p>
                    </div>

                    <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-5">
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-[10%] right-[10%] top-5 hidden h-px bg-gradient-to-r from-[var(--accent)] via-[var(--accent-secondary)] to-[var(--accent)]/40 lg:block"
                        />
                        {process.map((step) => {
                            const Icon = step.icon;
                            return (
                                <li
                                    key={step.number}
                                    className="group relative flex flex-col last:sm:col-span-2 last:lg:col-span-1"
                                >
                                    <span className="relative z-10 mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--bg)] text-xs font-bold tracking-wider text-[var(--accent)] shadow-sm transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white lg:mx-auto">
                                        {step.number}
                                    </span>

                                    <div className="flex flex-1 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[var(--accent)]/50 group-hover:shadow-[0_16px_36px_rgba(8,21,38,0.08)] sm:p-6">
                                        <div>
                                            <div className="flex items-center gap-3">
                                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] transition-colors duration-300 group-hover:border-[var(--accent)]/30 group-hover:bg-[var(--accent-bg)]">
                                                    <Icon size={19} aria-hidden="true" />
                                                </span>
                                                <h3 className="text-lg font-bold tracking-tight text-[var(--text-h)]">
                                                    {step.title}
                                                </h3>
                                            </div>
                                            <p className="mt-4 text-sm leading-6 text-[var(--text)]">
                                                {step.description}
                                            </p>
                                        </div>

                                        <div className="mt-5 border-t border-[var(--border)] pt-3.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text)]/80">
                                            <span>{step.deliverable}</span>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </section>

            {/* ------------------------------------------------------------ */}
            {/* CUSTOMER REVIEWS                                             */}
            {/* ------------------------------------------------------------ */}
            <section
                aria-label="Customer reviews"
                className="px-4 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-20 lg:px-10"
            >
                <div className="mx-auto w-full max-w-[90rem]">
                    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                        <div className="max-w-2xl">

                            <h2 className="text-2xl font-bold tracking-tight text-[var(--text-h)] sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                                Trusted by teams we build with
                            </h2>
                            <p className="mt-3 text-sm leading-6 sm:mt-4 sm:text-base sm:leading-7">
                                Feedback from partners on how clear collaboration and thoughtful
                                engineering helped move their products forward.
                            </p>
                        </div>

                        <div className="inline-flex w-fit max-w-full flex-wrap items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
                            <div className="flex items-center gap-1 text-[var(--accent-secondary)]" aria-label="Rated 5 out of 5">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <Star key={index} size={15} fill="currentColor" aria-hidden="true" />
                                ))}
                            </div>
                            <span className="text-xs font-semibold text-[var(--text-h)]">
                                5.0 · Client satisfaction
                            </span>
                        </div>
                    </div>

                    <div className="cs-reviews-viewport -mx-4 mt-8 overflow-hidden px-4 py-2 touch-pan-y sm:mx-0 sm:mt-12 sm:px-0">
                        <div className="cs-reviews-track">
                            {[
                                ...reviews.map((review) => ({ review, clone: false })),
                                ...reviews.map((review) => ({ review, clone: true })),
                            ].map(({ review, clone }) => (
                                <div
                                    key={`${clone ? "clone" : "primary"}-${review.name}`}
                                    aria-hidden={clone || undefined}
                                    className={`cs-review-item w-[calc(100vw-2.5rem)] max-w-[21rem] shrink-0 pr-4 sm:w-[23rem] sm:max-w-none sm:pr-6 lg:w-[27rem] ${clone ? "cs-review-clone" : ""
                                        }`}
                                >
                                    <article className="card flex h-full flex-col justify-between rounded-2xl p-5 sm:p-7">
                                        <div>
                                            <div className="flex items-center justify-between gap-3">
                                                <div
                                                    className="flex items-center gap-1 text-[var(--accent-secondary)]"
                                                    aria-label={`${review.rating} out of 5 stars`}
                                                >
                                                    {Array.from({ length: review.rating }).map((_, index) => (
                                                        <Star key={index} size={14} fill="currentColor" aria-hidden="true" />
                                                    ))}
                                                </div>
                                                <Quote size={18} className="text-[var(--accent)]/30 sm:h-5 sm:w-5" aria-hidden="true" />
                                            </div>

                                            <p className="mt-4 text-[13.5px] leading-6 text-[var(--text)] sm:mt-5 sm:text-sm sm:leading-7">
                                                “{review.quote}”
                                            </p>
                                        </div>

                                        <div className="mt-5 flex flex-col items-start gap-3 border-t border-[var(--border)] pt-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:pt-5">
                                            <div className="flex min-w-0 items-center gap-3">
                                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/20 bg-[var(--accent-bg)] text-xs font-bold text-[var(--accent)] sm:h-10 sm:w-10">
                                                    {review.initials}
                                                </span>
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-bold text-[var(--text-h)]">{review.name}</p>
                                                    <p className="text-xs leading-5 text-[var(--text)]">{review.role}</p>
                                                </div>
                                            </div>
                                            <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--text)]">
                                                {review.project}
                                            </span>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------------------ */}
            {/* CTA: the one full-brand moment, matching the CodeShyn banner */}
            {/* ------------------------------------------------------------ */}
            <section className="px-4 pb-20 pt-8 sm:px-8 sm:pb-24 lg:px-10">
                <div className="relative isolate mx-auto w-full max-w-[90rem] overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--bg-secondary)] px-6 py-12 shadow-[0_32px_100px_rgba(8,21,38,0.22)] sm:px-10 sm:py-16 md:px-14 lg:px-20">
                    <div aria-hidden="true" className="cs-dots-light absolute inset-0 -z-10 opacity-25" />
                    <div aria-hidden="true" className="absolute -right-32 -top-40 -z-10 h-[26rem] w-[26rem] rounded-full bg-[var(--accent)] opacity-[0.14] blur-[120px]" />
                    <div aria-hidden="true" className="absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full bg-[var(--accent-secondary)] opacity-[0.10] blur-[110px]" />

                    <div className="grid items-end gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                        <div>
                            <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
                                Let’s build what comes next
                            </p>
                            <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-[var(--text-h)] sm:text-5xl md:text-[3.75rem]">
                                Have an idea worth
                                <span className="gradient-text block">bringing to life?</span>
                            </h2>
                            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--text)] sm:text-lg">
                                Tell us what you are trying to improve, launch or replace.
                                We’ll turn the initial conversation into a clear and practical next step.
                            </p>
                        </div>

                        <div className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-[0_24px_70px_rgba(8,21,38,.28)] lg:mx-0 lg:ml-auto">
                            <img
                                src={workflowImage}
                                alt="Team collaborating on a digital project"
                                className="h-[310px] w-full object-cover sm:h-[330px]"
                            />
                            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)]/95 via-[var(--bg-secondary)]/25 to-transparent" />
                            <div className="absolute right-4 bottom-4 left-4">
                                <Link
                                    to="/contact"
                                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-[var(--accent)] bg-[var(--bg-secondary)]/95 px-6 font-semibold text-[var(--accent)] backdrop-blur-sm transition hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
                                >
                                    Start a conversation
                                    <ArrowRight size={18} aria-hidden="true" />
                                </Link>
                                <Link
                                    to="/services"
                                    className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 font-semibold text-white drop-shadow-[0_2px_8px_rgba(8,21,38,.85)] transition hover:text-[var(--accent-secondary)]"
                                >
                                    Browse services
                                    <ArrowRight size={16} aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;