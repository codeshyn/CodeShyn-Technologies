import {
    ArrowRight,
    Blocks,
    Bot,
    Braces,
    BrainCircuit,
    Check,
    CloudCog,
    Code2,
    Compass,
    LifeBuoy,
    Palette,
    Smartphone,
    Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
    {
        icon: Code2,
        title: "Websites & web applications",
        description:
            "From clear, accessible marketing sites to rich browser-based products, we build responsive web experiences around your audience and goals.",
        details: ["Responsive interfaces", "Product dashboards", "Content-driven websites"],
    },
    {
        icon: Smartphone,
        title: "Mobile experiences",
        description:
            "Plan and build mobile applications that make essential tasks feel natural, whether for customers or for the people behind your operations.",
        details: ["iOS and Android planning", "Mobile-first product design", "Cross-platform development"],
    },
    {
        icon: Blocks,
        title: "Custom software",
        description:
            "Replace repetitive work and disconnected tools with software shaped to your processes, team and specific requirements.",
        details: ["Workflow tools", "Internal applications", "System integrations"],
    },
    {
        icon: Palette,
        title: "Product design",
        description:
            "Turn early ideas into usable, considered experiences through research, interaction design and an accessible visual system.",
        details: ["Discovery and user journeys", "Wireframes and prototypes", "Interface design"],
    },
    {
        icon: CloudCog,
        title: "Cloud & integrations",
        description:
            "Connect services and create dependable foundations that help your product share information and grow in a manageable way.",
        details: ["API integrations", "Cloud-ready architecture", "Data flow planning"],
    },
    {
        icon: LifeBuoy,
        title: "Ongoing support",
        description:
            "Keep your digital products healthy with practical maintenance, iterative improvements and a partner who understands your setup.",
        details: ["Maintenance planning", "Performance improvements", "Feature evolution"],
    },
];

const phases = [
    { icon: Compass, title: "Understand", description: "We clarify the challenge, users, constraints and what a good outcome means to you." },
    { icon: Workflow, title: "Plan", description: "Together, we prioritize scope, shape a delivery plan and agree on how to stay aligned." },
    { icon: Braces, title: "Build & refine", description: "We deliver in focused steps, sharing progress and incorporating feedback along the way." },
];

function Services() {
    return (
        <div className="overflow-hidden bg-[var(--bg)] text-[var(--text)]">
            <section className="relative isolate px-6 pb-16 pt-16 sm:pt-20 md:pb-24 md:pt-28">
                <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-0 -z-10 h-80 w-80 rounded-full bg-[var(--accent-bg)] blur-[100px]" />
                <div className="mx-auto max-w-7xl">
                    <p
                        className="cs-rise mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]"
                        style={{ animationDelay: "0ms" }}
                    >
                        Our services
                    </p>
                    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                        <div>
                            <h1
                                className="cs-rise max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[var(--text-h)] sm:text-5xl md:text-6xl"
                                style={{ animationDelay: "80ms" }}
                            >
                                The right expertise for your{" "}
                                <span className="gradient-text">next digital step.</span>
                            </h1>
                        </div>
                        <div className="cs-rise lg:pb-1" style={{ animationDelay: "160ms" }}>
                            <p className="text-base leading-7 sm:text-lg sm:leading-8">
                                Bring us a specific requirement or an idea that’s still taking shape.
                                We combine product thinking, design and engineering to find a practical way forward.
                            </p>
                            <Link to="/contact" className="btn-primary mt-6 w-full sm:w-auto">
                                <span className="gradient-text">Talk through your needs</span> <ArrowRight size={18} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y border-[var(--border)] bg-[var(--surface)] px-6 py-20 sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 max-w-2xl">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">How we can help</p>
                        <h2 className="text-3xl font-bold text-[var(--text-h)] sm:text-4xl">Flexible support, built around your project</h2>
                        <p className="mt-4 leading-7">Choose a focused service or bring together the skills your project needs. We’ll help define a sensible scope before work begins.</p>
                    </div>
                    <div className="cs-rise mb-6 rounded-3xl border border-[var(--accent)]/30 bg-[var(--bg)] p-6 sm:p-8" style={{ animationDelay: "200ms" }}>
                        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                            <div>
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/25 bg-[var(--accent-bg)] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                                    <BrainCircuit size={14} aria-hidden="true" />
                                    Featured capability
                                </div>
                                <h3 className="text-2xl font-bold text-[var(--text-h)] sm:text-3xl">
                                    AI systems &amp; workflow automation
                                </h3>
                                <p className="mt-3 max-w-2xl text-sm leading-7 sm:text-base">
                                    We build custom AI agents, automated pipelines and system integrations
                                    that remove manual bottlenecks and keep your operations connected.
                                </p>
                                <div className="mt-5 flex flex-wrap gap-3">
                                    <Link to="/contact" className="btn-primary">
                                        <span className="gradient-text">Integrate AI automation</span> <ArrowRight size={17} aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                            <ul className="grid gap-3 sm:grid-cols-2">
                                {[
                                    "Custom AI agents & copilots",
                                    "Automated workflow routing",
                                    "CRM, ERP & API orchestration",
                                    "Document & data extraction",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-sm text-[var(--text-h)]">
                                        <Bot size={17} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="cs-rise grid gap-5 md:grid-cols-2 lg:grid-cols-3" style={{ animationDelay: "240ms" }}>
                        {services.map(({ icon: Icon, title, description, details }) => (
                            <article key={title} className="card flex h-full flex-col p-6 sm:p-7">
                                <div className="mb-5 inline-flex w-fit rounded-xl bg-[var(--accent-bg)] p-3 text-[var(--accent)]">
                                    <Icon size={25} aria-hidden="true" />
                                </div>
                                <h3 className="text-xl font-bold text-[var(--text-h)]">{title}</h3>
                                <p className="mt-3 text-sm leading-7">{description}</p>
                                <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-5">
                                    {details.map((detail) => (
                                        <li key={detail} className="flex items-start gap-2 text-sm">
                                            <Check className="mt-0.5 shrink-0 text-[var(--accent-secondary)]" size={16} aria-hidden="true" />
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 sm:py-24">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
                    <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">A straightforward process</p>
                        <h2 className="text-3xl font-bold text-[var(--text-h)] sm:text-4xl">Clarity from the first conversation</h2>
                        <p className="mt-4 leading-7">
                            No two projects are identical. We adapt the collaboration to your needs and keep
                            decisions visible, so you always know what we’re solving and what comes next.
                        </p>
                        <Link to="/about" className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:gap-3">
                            Learn about our approach <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                    </div>
                    <ol className="grid gap-4 sm:grid-cols-3">
                        {phases.map(({ icon: Icon, title, description }, index) => (
                            <li key={title} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6">
                                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">0{index + 1}</span>
                                <Icon className="my-5 text-[var(--accent-secondary)]" size={27} aria-hidden="true" />
                                <h3 className="text-lg font-bold text-[var(--text-h)]">{title}</h3>
                                <p className="mt-3 text-sm leading-7">{description}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="px-6 pb-20 sm:pb-24">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10 md:flex-row md:items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-[var(--text-h)] sm:text-3xl">Not sure which service fits?</h2>
                        <p className="mt-3 max-w-2xl leading-7">Share a little about the challenge and we’ll help you work out a useful next step.</p>
                    </div>
                    <Link to="/contact" className="btn-primary shrink-0">
                        <span className="gradient-text">Start a conversation</span> <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default Services;
