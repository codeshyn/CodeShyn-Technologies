import { useState } from "react";
import { CheckCircle2, Clock3, MessageCircle, Send, Sparkles } from "lucide-react";

const initialForm = {
    name: "",
    email: "",
    service: "",
    message: "",
};

const fieldClass =
    "mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[var(--text-h)] placeholder:text-[var(--text)] focus:border-[var(--accent)]";

function Contact() {
    const [form, setForm] = useState(initialForm);
    const [submitted, setSubmitted] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
        setSubmitted(false);
    }

    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
    }

    return (
        <div className="overflow-hidden bg-[var(--bg)] text-[var(--text)]">
            <section className="relative isolate px-6 pb-12 pt-16 sm:pt-20 md:pt-24">
                <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 -z-10 h-80 w-80 rounded-full bg-[var(--accent-bg)] blur-[100px]" />
                <div className="mx-auto max-w-7xl">
                    <p
                        className="cs-rise mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]"
                        style={{ animationDelay: "0ms" }}
                    >
                        <Sparkles size={16} aria-hidden="true" /> Contact CodeShyn
                    </p>
                    <h1
                        className="cs-rise max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight text-[var(--text-h)] sm:text-5xl md:text-6xl"
                        style={{ animationDelay: "80ms" }}
                    >
                        Tell us what you’re{" "}
                        <span className="gradient-text">looking to build.</span>
                    </h1>
                    <p
                        className="cs-rise mt-6 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8"
                        style={{ animationDelay: "160ms" }}
                    >
                        Share a little about your goals or challenge. We can start with a conversation
                        and explore what a useful next step might look like.
                    </p>
                </div>
            </section>

            <section className="px-6 pb-20 sm:pb-24">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <aside
                        className="cs-rise rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
                        style={{ animationDelay: "200ms" }}
                    >
                        <div className="mb-5 inline-flex rounded-xl bg-[var(--accent-bg)] p-3 text-[var(--accent)]">
                            <MessageCircle size={25} aria-hidden="true" />
                        </div>
                        <h2 className="text-2xl font-bold text-[var(--text-h)]">A good place to start</h2>
                        <p className="mt-3 leading-7">
                            You don’t need a fully formed brief. A few details about what you’re trying
                            to do will help frame the conversation.
                        </p>
                        <ul className="mt-7 space-y-5 border-t border-[var(--border)] pt-6">
                            <li className="flex items-start gap-3">
                                <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                                <span className="text-sm leading-6">What you want to improve, build or make easier</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                                <span className="text-sm leading-6">Who the product or solution is for</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                                <span className="text-sm leading-6">Any goals, timing or constraints you already know</span>
                            </li>
                        </ul>
                        <div className="mt-7 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                            <Clock3 size={20} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
                            <p className="text-sm leading-6">We’ll use your note to understand the context and identify a sensible next step.</p>
                        </div>
                    </aside>

                    <div
                        className="cs-rise rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl sm:p-8"
                        style={{ animationDelay: "260ms" }}
                    >
                        <h2 className="text-2xl font-bold text-[var(--text-h)]">Send a project enquiry</h2>
                        <p className="mt-2 text-sm leading-6">Fields marked required must be completed.</p>
                        <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="contact-name" className="text-sm font-semibold text-[var(--text-h)]">
                                        Your name <span aria-hidden="true" className="text-[var(--accent)]">*</span>
                                    </label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        autoComplete="name"
                                        required
                                        value={form.name}
                                        onChange={handleChange}
                                        className={fieldClass}
                                        placeholder="How should we address you?"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact-email" className="text-sm font-semibold text-[var(--text-h)]">
                                        Email address <span aria-hidden="true" className="text-[var(--accent)]">*</span>
                                    </label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={form.email}
                                        onChange={handleChange}
                                        className={fieldClass}
                                        placeholder="you@example.com"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="contact-service" className="text-sm font-semibold text-[var(--text-h)]">
                                    What can we help with? <span className="font-normal text-[var(--text)]">(optional)</span>
                                </label>
                                <select
                                    id="contact-service"
                                    name="service"
                                    value={form.service}
                                    onChange={handleChange}
                                    className={fieldClass}
                                >
                                    <option value="">Choose an area</option>
                                    <option value="web">Website or web application</option>
                                    <option value="mobile">Mobile experience</option>
                                    <option value="software">Custom software</option>
                                    <option value="ai-automation">AI system automation &amp; integrations</option>
                                    <option value="design">Product design</option>
                                    <option value="other">Something else / not sure yet</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="contact-message" className="text-sm font-semibold text-[var(--text-h)]">
                                    A little about your project <span aria-hidden="true" className="text-[var(--accent)]">*</span>
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    required
                                    rows={6}
                                    value={form.message}
                                    onChange={handleChange}
                                    className={`${fieldClass} resize-y`}
                                    placeholder="What are you hoping to achieve?"
                                />
                            </div>
                            <button type="submit" className="btn-primary w-full sm:w-auto">
                                <span className="gradient-text">Submit enquiry</span> <Send size={17} aria-hidden="true" />
                            </button>
                        </form>

                        <p role="status" aria-live="polite" className="mt-5 text-sm leading-6">
                            {submitted && (
                                <span className="flex items-start gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-[var(--text-h)]">
                                    <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                                    <span>
                                        Thanks, {form.name}. Your message is ready. This demo form does not send information to a server.
                                    </span>
                                </span>
                            )}
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Contact;
