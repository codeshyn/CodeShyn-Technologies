
import {
    ArrowUp,
    ExternalLink,
    Mail,
    MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import lightLogo from "../assets/codeshyn-logo-horizontal-tagline-color.svg";
import darkLogo from "../assets/codeshyn-logo-horizontal-tagline-dark.svg";
import SocialLinks from "./SocialIcons";
import { useTheme } from "../hooks/useTheme";

function Footer() {
    const currentYear = new Date().getFullYear();
    const theme = useTheme();

    const logo = theme === "light" ? lightLogo : darkLogo;

    const footerLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Projects", path: "/projects" },
        { name: "Blog", path: "/blog" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-secondary)]">
            <div className="relative">
                <div aria-hidden="true" className="cs-glow-accent pointer-events-none absolute right-[-8rem] top-[-12rem] h-[30rem] w-[30rem] rounded-full" />

                <div className="mx-auto w-full px-6 sm:px-8 md:px-10">
                    <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.55fr_0.85fr_0.6fr_1.25fr] lg:gap-8">
                        <div>
                            <Link to="/" className="inline-flex items-center" aria-label="CodeShyn home">
                                <img
                                    src={logo}
                                    alt="CodeShyn Technologies"
                                    className="h-12 w-auto object-contain"
                                />
                            </Link>
                            <p className="mt-5 max-w-md text-sm leading-7 text-[var(--text)]">
                                We design and develop thoughtful digital products that help
                                businesses communicate clearly, operate efficiently and grow.
                            </p>
                            <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[var(--accent-secondary)]">
                                CODE. CREATE. INNOVATE.
                            </p>
                        </div>

                        <div>
                            <h3 className="mb-5 text-sm font-bold text-[var(--text-h)]">Explore</h3>
                            <ul className="space-y-3.5">
                                {footerLinks.slice(0, 4).map((link) => (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            className="text-sm text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="mb-5 text-sm font-bold text-[var(--text-h)]">Contact</h3>
                            <div className="space-y-4">
                                <a
                                    href="mailto:codeshyn.infor@gmail.com"
                                    className="group flex items-start gap-3 text-sm text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                                >
                                    <Mail size={17} className="mt-0.5 shrink-0 text-[var(--accent-secondary)]" />
                                    codeshyn.infor@gmail.com
                                </a>
                                <p className="flex items-start gap-3 text-sm text-[var(--text)]">
                                    <MapPin size={17} className="mt-0.5 shrink-0 text-[var(--accent-secondary)]" />
                                    Sri Lanka
                                </p>
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-5 text-sm font-bold text-[var(--text-h)]">Follow</h3>
                            <SocialLinks
                                showLabels
                                className="flex flex-col gap-2.5"
                                linkClassName="group inline-flex w-fit items-center gap-3 text-sm text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                                iconWrapClassName="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-[var(--accent)] group-hover:to-[var(--accent-secondary)] group-hover:text-white"
                                iconClassName="h-[15px] w-[15px]"
                            />
                        </div>

                        <div className="md:col-span-2 lg:col-span-1">
                            <div className="mb-4 flex items-center justify-between gap-2">
                                <h3 className="text-sm font-bold text-[var(--text-h)]">Location</h3>
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Colombo,+Sri+Lanka"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-secondary)]"
                                >
                                    Open map
                                    <ExternalLink size={12} aria-hidden="true" />
                                </a>
                            </div>
                            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-sm">
                                <iframe
                                    title="CodeShyn location map — Colombo, Sri Lanka"
                                    src="https://maps.google.com/maps?q=Colombo,+Sri+Lanka&t=&z=12&ie=UTF8&iwloc=&output=embed"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className={`h-40 w-full border-0 transition-all duration-300 ${
                                        theme === "dark"
                                            ? "brightness-90 contrast-95 invert hue-rotate-180 saturate-75"
                                            : ""
                                    }`}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[var(--border)]">
                    <div className="mx-auto flex w-full flex-col items-center justify-between gap-4 px-6 py-5 text-center sm:px-8 md:px-10 md:flex-row md:text-left">
                        <p className="text-xs text-[var(--text)]">
                            © {currentYear}{" "}
                            <span className="font-semibold text-[var(--text-h)]">
                                CodeShyn Technologies
                            </span>
                            . All rights reserved.
                        </p>
                        <div className="flex items-center gap-5">
                            <Link to="/" className="text-xs text-[var(--text)] transition-colors hover:text-[var(--accent)]">
                                Privacy
                            </Link>
                            <Link to="/" className="text-xs text-[var(--text)] transition-colors hover:text-[var(--accent)]">
                                Terms
                            </Link>
                            <button
                                type="button"
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                                aria-label="Back to top"
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--text-h)] transition-all hover:border-transparent hover:bg-gradient-to-r hover:from-[var(--accent)] hover:to-[var(--accent-secondary)] hover:text-white"
                            >
                                <ArrowUp size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
