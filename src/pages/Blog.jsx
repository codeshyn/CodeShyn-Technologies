import { ArrowRight, BookOpen, Braces, Compass, Lightbulb, Palette } from "lucide-react";
import { Link } from "react-router-dom";

const articles = [
    {
        category: "Product strategy",
        icon: Compass,
        title: "Start with the problem, not the feature list",
        excerpt:
            "A practical way to turn an early product idea into a focused first release: understand the people, define the need and make deliberate trade-offs.",
        readTime: "5 min read",
    },
    {
        category: "Design & accessibility",
        icon: Palette,
        title: "Accessibility is part of good product design",
        excerpt:
            "Small decisions in structure, contrast, keyboard access and language can make a digital experience clearer for more people.",
        readTime: "4 min read",
    },
    {
        category: "Engineering",
        icon: Braces,
        title: "Choosing a technology stack with room to grow",
        excerpt:
            "Rather than chasing trends, weigh team familiarity, product needs, maintenance and the real constraints of your project.",
        readTime: "6 min read",
    },
    {
        category: "Ways of working",
        icon: Lightbulb,
        title: "Make collaboration part of the delivery plan",
        excerpt:
            "Clear checkpoints, useful feedback and shared decisions help teams avoid surprises and keep a project moving with confidence.",
        readTime: "4 min read",
    },
];

function Blog() {
    return (
        <div className="overflow-hidden bg-[var(--bg)] text-[var(--text)]">
            <section className="relative isolate px-6 pb-16 pt-16 sm:pt-20 md:pb-24 md:pt-28">
                <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-0 -z-10 h-80 w-80 rounded-full bg-[var(--accent-bg)] blur-[100px]" />
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                    <div>
                        <p
                            className="cs-rise mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]"
                            style={{ animationDelay: "0ms" }}
                        >
                            <BookOpen size={16} aria-hidden="true" /> Ideas & perspectives
                        </p>
                        <h1
                            className="cs-rise max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[var(--text-h)] sm:text-5xl md:text-6xl"
                            style={{ animationDelay: "80ms" }}
                        >
                            Useful thinking for{" "}
                            <span className="gradient-text">building better digital products.</span>
                        </h1>
                    </div>
                    <div className="cs-rise" style={{ animationDelay: "160ms" }}>
                        <p className="text-base leading-7 sm:text-lg sm:leading-8">
                            Notes on product strategy, design and technology—shared to help you
                            make more informed decisions as you plan what’s next.
                        </p>
                        <p className="mt-4 text-sm leading-6">
                            The article cards below are representative editorial previews.
                        </p>
                    </div>
                </div>
            </section>

            <section className="border-y border-[var(--border)] bg-[var(--surface)] px-6 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">From the journal</p>
                            <h2 className="text-2xl font-bold text-[var(--text-h)] sm:text-3xl">Ideas worth exploring</h2>
                        </div>
                        <p className="text-sm">Perspectives for curious teams and growing ideas.</p>
                    </div>
                    <div className="cs-rise grid gap-5 md:grid-cols-2" style={{ animationDelay: "240ms" }}>
                        {articles.map(({ category, icon: Icon, title, excerpt, readTime }) => (
                            <article key={title} className="card flex h-full flex-col p-6 sm:p-8">
                                <div className="flex items-center justify-between gap-4">
                                    <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
                                        {category}
                                    </span>
                                    <Icon size={22} className="shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-bold leading-snug text-[var(--text-h)] sm:text-2xl">{title}</h3>
                                <p className="mt-3 flex-1 leading-7">{excerpt}</p>
                                <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-5 text-sm">
                                    <span>{readTime}</span>
                                    <span className="inline-flex items-center gap-2 font-semibold text-[var(--text-h)]">
                                        Article preview <ArrowRight size={16} aria-hidden="true" />
                                    </span>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="px-6 py-20 sm:py-24">
                <div className="mx-auto grid max-w-7xl gap-8 rounded-3xl border border-[var(--border)] bg-[var(--bg-secondary)] p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
                    <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">Have a question in mind?</p>
                        <h2 className="text-2xl font-bold text-[var(--text-h)] sm:text-3xl">Let’s put good ideas into practice.</h2>
                        <p className="mt-3 max-w-2xl leading-7">If you’re exploring a product or technology challenge, we’d be glad to hear what you’re working on.</p>
                    </div>
                    <Link to="/contact" className="btn-primary w-full sm:w-auto">
                        <span className="gradient-text">Talk with our team</span> <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default Blog;
