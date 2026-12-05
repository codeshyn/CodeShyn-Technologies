import { ArrowRight, BarChart3, Bot, CalendarDays, ShoppingBag, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const concepts = [
    {
        number: "01",
        icon: BarChart3,
        category: "Operations · Web application",
        title: "Operations overview dashboard",
        description:
            "A representative concept for teams that need one clear place to review work in progress, spot priorities and coordinate daily tasks.",
        focus: ["Information hierarchy", "Responsive data views", "Role-aware workflows"],
        visual: "from-[var(--accent-bg)] to-transparent",
    },
    {
        number: "02",
        icon: ShoppingBag,
        category: "Commerce · E-commerce",
        title: "Independent shop experience",
        description:
            "A demo storefront concept exploring a welcoming product catalogue, straightforward discovery and a low-friction shopping journey.",
        focus: ["Product discovery", "Accessible storefront", "Mobile-first checkout flow"],
        visual: "from-[var(--brand-glow)] to-transparent",
    },
    {
        number: "03",
        icon: CalendarDays,
        category: "Services · Booking platform",
        title: "Appointment booking journey",
        description:
            "A representative booking experience designed to help customers understand availability, choose a service and manage an appointment.",
        focus: ["Clear scheduling steps", "Service information", "Confirmation states"],
        visual: "from-[var(--accent-bg)] to-transparent",
    },
    {
        number: "04",
        icon: Bot,
        category: "Automation · AI systems",
        title: "Intelligent workflow & agent pipeline",
        description:
            "A representative AI automation architecture that triages incoming requests, extracts structured details and updates connected business tools.",
        focus: ["AI triage & extraction", "API orchestration", "Audit & fallback controls"],
        visual: "from-[var(--brand-glow)] to-transparent",
    },
];

function Projects() {
    return (
        <div className="overflow-hidden bg-[var(--bg)] text-[var(--text)]">
            <section className="relative isolate px-6 pb-16 pt-16 sm:pt-20 md:pb-24 md:pt-28">
                <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 -z-10 h-80 w-80 rounded-full bg-[var(--accent-bg)] blur-[100px]" />
                <div className="mx-auto max-w-7xl">
                    <p
                        className="cs-rise mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]"
                        style={{ animationDelay: "0ms" }}
                    >
                        <Sparkles size={16} aria-hidden="true" /> Selected concepts
                    </p>
                    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                        <h1
                            className="cs-rise max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[var(--text-h)] sm:text-5xl md:text-6xl"
                            style={{ animationDelay: "80ms" }}
                        >
                            Ideas shaped into{" "}
                            <span className="gradient-text">useful experiences.</span>
                        </h1>
                        <div className="cs-rise" style={{ animationDelay: "160ms" }}>
                            <p className="text-base leading-7 sm:text-lg sm:leading-8">
                                Every project begins with a real need. Explore these representative
                                demo concepts to see the kinds of problems thoughtful digital products can address.
                            </p>
                            <p className="mt-4 text-sm leading-6">
                                These are illustrative concepts, not client case studies or claims of delivered results.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y border-[var(--border)] bg-[var(--surface)] px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="cs-rise grid gap-6 md:grid-cols-2" style={{ animationDelay: "240ms" }}>
                        {concepts.map(({ number, icon: Icon, category, title, description, focus, visual }) => (
                            <article key={number} className="card group flex h-full flex-col overflow-hidden">
                                <div className={`relative flex min-h-52 items-center justify-center overflow-hidden border-b border-[var(--border)] bg-gradient-to-br ${visual} p-8`}>
                                    <div aria-hidden="true" className="absolute h-36 w-36 rounded-full border border-[var(--border)]" />
                                    <div aria-hidden="true" className="absolute h-24 w-24 rounded-full border border-[var(--border)]" />
                                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] shadow-xl">
                                        <Icon size={34} aria-hidden="true" />
                                    </div>
                                    <span className="absolute left-5 top-5 text-xs font-bold tracking-widest text-[var(--text)]">{number}</span>
                                    <span className="absolute bottom-5 right-5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11px] font-semibold text-[var(--text-h)]">
                                        Demo concept
                                    </span>
                                </div>
                                <div className="flex flex-1 flex-col p-6 sm:p-7">
                                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">{category}</p>
                                    <h2 className="mt-3 text-xl font-bold text-[var(--text-h)]">{title}</h2>
                                    <p className="mt-3 text-sm leading-7">{description}</p>
                                    <div className="mt-6 border-t border-[var(--border)] pt-5">
                                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-h)]">Design considerations</h3>
                                        <ul className="mt-3 flex flex-wrap gap-2">
                                            {focus.map((item) => (
                                                <li key={item} className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs">
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 sm:py-24">
                <div className="mx-auto grid max-w-7xl gap-8 rounded-3xl border border-[var(--border)] bg-[var(--bg-secondary)] p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
                    <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">Your project can be next</p>
                        <h2 className="text-2xl font-bold text-[var(--text-h)] sm:text-3xl">Bring us the problem. We’ll explore the possibilities.</h2>
                        <p className="mt-3 max-w-2xl leading-7">Tell us what you’re trying to improve, build or make easier. We’ll help you consider a practical direction.</p>
                    </div>
                    <Link to="/contact" className="btn-primary w-full sm:w-auto">
                        <span className="gradient-text">Discuss your project</span> <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default Projects;
