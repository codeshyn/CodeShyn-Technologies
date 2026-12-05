import {
    ArrowRight,
    Compass,
    HeartHandshake,
    Lightbulb,
    ShieldCheck,
    Sparkles,
    Target,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const principles = [
    {
        icon: Users,
        title: "Built together",
        description:
            "The best work comes from shared context. We keep you involved, invite honest feedback and make decisions together.",
    },
    {
        icon: Lightbulb,
        title: "Thoughtful by design",
        description:
            "We start with the people and problems behind a brief, then shape experiences that feel clear and useful.",
    },
    {
        icon: ShieldCheck,
        title: "Made to last",
        description:
            "We value maintainable foundations, careful quality checks and practical choices over needless complexity.",
    },
];

const steps = [
    ["01", "Listen", "Understand your goals, users and constraints."],
    ["02", "Shape", "Agree on scope, priorities and a practical plan."],
    ["03", "Make", "Design, build and refine with regular feedback."],
    ["04", "Support", "Prepare for launch and help you plan what comes next."],
];

function About() {
    return (
        <div className="overflow-hidden bg-[var(--bg)] text-[var(--text)]">
            <section className="relative isolate px-6 pb-16 pt-16 sm:pt-20 md:pb-24 md:pt-28">
                <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 -z-10 h-80 w-80 rounded-full bg-[var(--accent-bg)] blur-[100px]" />
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <p
                            className="cs-rise mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]"
                            style={{ animationDelay: "0ms" }}
                        >
                            <Sparkles size={16} aria-hidden="true" /> About CodeShyn
                        </p>
                        <h1
                            className="cs-rise max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[var(--text-h)] sm:text-5xl md:text-6xl"
                            style={{ animationDelay: "80ms" }}
                        >
                            Good technology starts with{" "}
                            <span className="gradient-text">understanding people.</span>
                        </h1>
                        <p
                            className="cs-rise mt-6 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8"
                            style={{ animationDelay: "160ms" }}
                        >
                            We are a digital product and software development partner focused on
                            making useful ideas real. We bring strategy, design and engineering
                            together to solve practical problems with care.
                        </p>
                        <div
                            className="cs-rise mt-8 flex flex-col gap-3 sm:flex-row"
                            style={{ animationDelay: "240ms" }}
                        >
                            <Link to="/contact" className="btn-primary w-full sm:w-auto">
                                <span className="gradient-text">Let’s talk about your idea</span> <ArrowRight size={18} aria-hidden="true" />
                            </Link>
                            <Link to="/services" className="btn-secondary w-full sm:w-auto">
                                Explore our services
                            </Link>
                        </div>
                    </div>

                    <div
                        className="cs-rise rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl sm:p-8"
                        style={{ animationDelay: "200ms" }}
                    >
                        <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-bg)] text-[var(--accent)]">
                            <Compass size={28} aria-hidden="true" />
                        </div>
                        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                            Our point of view
                        </p>
                        <h2 className="mt-3 text-2xl font-bold leading-snug text-[var(--text-h)] sm:text-3xl">
                            Technology should make the next step feel possible.
                        </h2>
                        <p className="mt-4 leading-7">
                            That means asking the right questions before choosing tools,
                            communicating clearly as we work, and delivering a solution that
                            fits the way your team actually operates.
                        </p>
                        <div className="mt-7 border-t border-[var(--border)] pt-6">
                            <div className="flex items-start gap-3">
                                <Target className="mt-1 shrink-0 text-[var(--accent)]" size={20} aria-hidden="true" />
                                <p className="text-sm leading-6">
                                    <span className="font-semibold text-[var(--text-h)]">Our focus: </span>
                                    useful outcomes, grounded in your goals—not technology for its own sake.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y border-[var(--border)] bg-[var(--surface)] px-6 py-20 sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="max-w-2xl">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">What guides us</p>
                        <h2 className="text-3xl font-bold text-[var(--text-h)] sm:text-4xl">A considered approach at every stage</h2>
                        <p className="mt-4 leading-7">
                            Strong partnerships are built through the everyday choices: how we listen,
                            how we solve problems and how we take responsibility for the details.
                        </p>
                    </div>
                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        {principles.map(({ icon: Icon, title, description }) => (
                            <article key={title} className="card p-6 sm:p-7">
                                <div className="mb-5 inline-flex rounded-xl bg-[var(--accent-bg)] p-3 text-[var(--accent)]">
                                    <Icon size={25} aria-hidden="true" />
                                </div>
                                <h3 className="text-xl font-bold text-[var(--text-h)]">{title}</h3>
                                <p className="mt-3 text-sm leading-7">{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">How we work</p>
                        <h2 className="text-3xl font-bold text-[var(--text-h)] sm:text-4xl">A clear path from conversation to delivery</h2>
                        <p className="mt-4 leading-7">Every engagement is different, but a transparent process helps everyone stay aligned.</p>
                    </div>
                    <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {steps.map(([number, title, description]) => (
                            <li key={number} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-6">
                                <span className="text-sm font-bold tracking-widest text-[var(--accent)]">{number}</span>
                                <h3 className="mt-4 text-xl font-bold text-[var(--text-h)]">{title}</h3>
                                <p className="mt-2 text-sm leading-7">{description}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="px-6 pb-20 sm:pb-24">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10 md:flex-row md:items-center">
                    <div className="max-w-2xl">
                        <HeartHandshake className="mb-4 text-[var(--accent-secondary)]" size={32} aria-hidden="true" />
                        <h2 className="text-2xl font-bold text-[var(--text-h)] sm:text-3xl">Have a challenge we can help untangle?</h2>
                        <p className="mt-3 leading-7">Tell us where you want to go. We’ll start with a conversation, not a sales pitch.</p>
                    </div>
                    <Link to="/contact" className="btn-primary shrink-0">
                        <span className="gradient-text">Get in touch</span> <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default About;
