import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import {
    Menu,
    X,
    Sun,
    Moon,
    LogIn,
    Mail,
    ArrowRight,
    ChevronDown,
    ChevronRight,
} from "lucide-react";
import lightLogo from "../assets/codeshyn-logo-horizontal-tagline-color.svg";
import darkLogo from "../assets/codeshyn-logo-horizontal-tagline-dark.svg";
import SocialLinks from "./SocialIcons";
import { navItems, megaMenus } from "../data/navMegaMenus";

const SCROLL_THRESHOLD = 80;

function ThemeToggleButton({ light, onClick, className = "" }) {
    return (
        <button
            type="button"
            onClick={onClick}
            title={light ? "Switch to dark mode" : "Switch to light mode"}
            aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-h)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] ${className}`}
        >
            {light ? <Moon size={18} /> : <Sun size={18} />}
        </button>
    );
}

function CountryFlagIcon() {
    return (
        <svg
            viewBox="0 0 60 40"
            aria-hidden="true"
            className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-[var(--border)]"
        >
            <rect width="60" height="40" fill="#012169" />
            <path d="M0 0 L60 40 M60 0 L0 40" stroke="#ffffff" strokeWidth="8" />
            <path d="M0 0 L60 40 M60 0 L0 40" stroke="#C8102E" strokeWidth="4" />
            <path d="M30 0 V40 M0 20 H60" stroke="#ffffff" strokeWidth="13" />
            <path d="M30 0 V40 M0 20 H60" stroke="#C8102E" strokeWidth="8" />
        </svg>
    );
}

function LanguageButton({ className = "" }) {
    return (
        <button
            type="button"
            title="Change language"
            aria-label="Change language"
            className={`flex h-10 items-center gap-2 rounded-lg border border-[var(--border)] px-3 text-sm font-semibold text-[var(--text-h)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] ${className}`}
        >
            <CountryFlagIcon />
            EN
        </button>
    );
}

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState(null);
    const [scrolled, setScrolled] = useState(false);

    const [theme, setTheme] = useState(
        () => localStorage.getItem("theme") || "light"
    );

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > SCROLL_THRESHOLD;
            setScrolled((prev) => {
                if (prev !== isScrolled) {
                    setMenuOpen(false);
                    setActiveMenu(null);
                }
                return isScrolled;
            });
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!activeMenu) return undefined;
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setActiveMenu(null);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeMenu]);

    const light = theme === "light";

    const getInitialNavClass = (itemName) => ({ isActive }) => {
        const isHighlighted = isActive || activeMenu === itemName;
        return `relative inline-flex items-center gap-1 px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors ${
            isHighlighted
                ? "text-[var(--accent)] after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-[var(--accent)] after:to-[var(--accent-secondary)]"
                : "text-[var(--text-h)]/85 hover:text-[var(--accent)]"
        }`;
    };

    const scrolledNavClass = ({ isActive }) =>
        `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            isActive
                ? "text-[var(--accent)] bg-[var(--accent-bg)]"
                : "text-[var(--text)] hover:text-[var(--text-h)] hover:bg-[var(--surface)]"
        }`;

    const toggleTheme = () => {
        setTheme((current) => (current === "dark" ? "light" : "dark"));
    };

    const renderMobileLinks = (linkClass) => (
        <>
            {navItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={linkClass}
                >
                    {item.name}
                </NavLink>
            ))}
        </>
    );

    const activeColumns = activeMenu ? megaMenus[activeMenu] : null;

    return (
        <>
            {/* Initial Two-Tier Header (visible at top of page) */}
            <header
                aria-hidden={scrolled}
                className={`relative z-40 transition-opacity duration-200 ${
                    scrolled ? "pointer-events-none invisible opacity-0" : "visible opacity-100"
                }`}
            >
                {/* Top Utility Bar */}
                <div className="border-b border-[var(--border)] bg-[var(--bg)] text-[var(--text)]">
                    <div className="flex w-full items-center justify-between gap-4 px-4 py-1.5 sm:px-6 lg:px-8">
                        {/* Social Icons & Tagline */}
                        <div className="flex items-center gap-3">
                            <SocialLinks
                                className="flex items-center gap-1.5"
                                linkClassName="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-secondary)]/70 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent)]"
                                iconClassName="h-[13px] w-[13px]"
                            />
                            <span aria-hidden="true" className="hidden h-3.5 w-px bg-[var(--border)] lg:block" />
                            <p className="hidden text-xs font-medium text-[var(--text)] lg:block">
                                Designing and building digital products and AI automation that help businesses grow.
                            </p>
                        </div>

                        {/* Contact & Action Links */}
                        <div className="flex items-center gap-4 sm:gap-5">
                            <a
                                href="mailto:codeshyn.infor@gmail.com"
                                className="hidden items-center gap-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)] md:inline-flex"
                            >
                                <Mail size={13} aria-hidden="true" className="text-[var(--accent)]" />
                                codeshyn.infor@gmail.com
                            </a>

                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-h)] transition-colors hover:text-[var(--accent)]"
                            >
                                Sign in
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Main Navigation Bar + Hover Mega Menu */}
                <nav
                    aria-label="Primary navigation"
                    onMouseLeave={() => setActiveMenu(null)}
                    className="relative border-b border-[var(--border)] bg-[var(--bg-secondary)]"
                >
                    <div className="w-full px-4 py-3.5 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between gap-6">
                            {/* Brand */}
                            <Link
                                to="/"
                                onClick={() => setActiveMenu(null)}
                                className="inline-flex items-center"
                                aria-label="CodeShyn home"
                            >
                                <img
                                    src={light ? lightLogo : darkLogo}
                                    alt="CodeShyn Technologies"
                                    className="h-10 w-auto object-contain"
                                />
                            </Link>

                            {/* Desktop Navigation */}
                            <div className="hidden items-center gap-1 lg:flex">
                                {navItems.map((item) => {
                                    const hasMenu = Boolean(megaMenus[item.name]);
                                    const isOpen = activeMenu === item.name;

                                    return (
                                        <div
                                            key={item.path}
                                            onMouseEnter={() => setActiveMenu(hasMenu ? item.name : null)}
                                            onFocus={() => setActiveMenu(hasMenu ? item.name : null)}
                                        >
                                            <NavLink
                                                to={item.path}
                                                end={item.path === "/"}
                                                onClick={() => setActiveMenu(null)}
                                                className={getInitialNavClass(item.name)}
                                                aria-expanded={hasMenu ? isOpen : undefined}
                                            >
                                                <span>{item.name}</span>
                                                {hasMenu && (
                                                    <ChevronDown
                                                        size={14}
                                                        aria-hidden="true"
                                                        className={`transition-transform duration-200 ${
                                                            isOpen ? "rotate-180" : ""
                                                        }`}
                                                    />
                                                )}
                                            </NavLink>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Desktop Utility Controls */}
                            <div className="hidden items-center gap-2.5 lg:flex">
                                <ThemeToggleButton light={light} onClick={toggleTheme} />
                                <LanguageButton />
                            </div>

                            {/* Mobile Actions */}
                            <div className="flex items-center gap-2.5 lg:hidden">
                                <ThemeToggleButton light={light} onClick={toggleTheme} />
                                <button
                                    type="button"
                                    onClick={() => setMenuOpen(!menuOpen)}
                                    aria-label="Toggle menu"
                                    aria-expanded={!scrolled && menuOpen}
                                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-h)]"
                                >
                                    {!scrolled && menuOpen ? <X size={20} /> : <Menu size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Mobile Navigation (Initial Header) */}
                        {!scrolled && menuOpen && (
                            <div className="mt-4 flex flex-col gap-1 border-t border-[var(--border)] pt-4 lg:hidden">
                                {renderMobileLinks(scrolledNavClass)}

                                <div className="mt-3 grid grid-cols-2 gap-2">
                                    <LanguageButton className="h-11 justify-center" />
                                    <Link
                                        to="/contact"
                                        onClick={() => setMenuOpen(false)}
                                        className="navbar-signin h-11 w-full"
                                    >
                                        <LogIn size={16} aria-hidden="true" />
                                        Sign in
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Full-Width Hover Mega Menu */}
                    {!scrolled && activeColumns && (
                        <div
                            role="region"
                            aria-label={`${activeMenu} submenu`}
                            className="absolute inset-x-0 top-full z-50 hidden border-b border-[var(--border)] bg-[var(--bg)] shadow-[0_24px_60px_rgba(8,21,38,0.16)] lg:block"
                        >
                            <div className="grid w-full gap-8 px-4 py-9 sm:px-6 lg:grid-cols-4 lg:px-8">
                                {activeColumns.map((column, colIndex) => (
                                    <div key={`${activeMenu}-${colIndex}`} className="space-y-6">
                                        {column.map((group) => (
                                            <div key={group.heading}>
                                                <h3 className="text-sm font-bold text-[var(--text-h)]">
                                                    {group.heading}
                                                </h3>
                                                <ul className="mt-3 space-y-2.5">
                                                    {group.links.map((link) => {
                                                        const linkClasses =
                                                            "group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)]";
                                                        const chevron = (
                                                            <ChevronRight
                                                                size={14}
                                                                aria-hidden="true"
                                                                className="text-[var(--text)]/70 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                                                            />
                                                        );

                                                        return (
                                                            <li key={link.label}>
                                                                {link.href ? (
                                                                    <a
                                                                        href={link.href}
                                                                        onClick={() => setActiveMenu(null)}
                                                                        className={linkClasses}
                                                                    >
                                                                        <span>{link.label}</span>
                                                                        {chevron}
                                                                    </a>
                                                                ) : (
                                                                    <Link
                                                                        to={link.to}
                                                                        onClick={() => setActiveMenu(null)}
                                                                        className={linkClasses}
                                                                    >
                                                                        <span>{link.label}</span>
                                                                        {chevron}
                                                                    </Link>
                                                                )}
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </nav>
            </header>

            {/* Scrolled Floating Header (current header design, appears on scroll down) */}
            <div
                aria-hidden={!scrolled}
                className={`fixed inset-x-0 top-0 z-50 px-3 pt-2 transition-all duration-300 ease-out sm:px-5 ${
                    scrolled
                        ? "visible translate-y-0 opacity-100"
                        : "pointer-events-none invisible -translate-y-4 opacity-0"
                }`}
            >
                <nav
                    aria-label="Sticky navigation"
                    className="mx-auto max-w-[90rem] rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/95 px-4 py-3 shadow-[0_12px_40px_rgba(8,21,38,0.10)] backdrop-blur-xl sm:px-5"
                >
                    <div className="flex items-center justify-between">
                        {/* Brand */}
                        <Link to="/" className="inline-flex items-center" aria-label="CodeShyn home">
                            <img
                                src={light ? lightLogo : darkLogo}
                                alt="CodeShyn Technologies"
                                className="h-10 w-auto object-contain"
                            />
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden items-center gap-1 lg:flex">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === "/"}
                                    className={scrolledNavClass}
                                >
                                    {item.name}
                                </NavLink>
                            ))}
                        </div>

                        {/* Desktop Actions */}
                        <div className="hidden items-center gap-3 lg:flex">
                            <ThemeToggleButton light={light} onClick={toggleTheme} />
                            <LanguageButton />
                            <Link to="/contact" className="navbar-signin">
                                <LogIn size={16} aria-hidden="true" />
                                Sign in
                            </Link>
                        </div>

                        {/* Mobile Actions */}
                        <div className="flex items-center gap-3 lg:hidden">
                            <ThemeToggleButton light={light} onClick={toggleTheme} />
                            <button
                                type="button"
                                onClick={() => setMenuOpen(!menuOpen)}
                                aria-label="Toggle menu"
                                aria-expanded={scrolled && menuOpen}
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-h)]"
                            >
                                {scrolled && menuOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation (Scrolled Header) */}
                    {scrolled && menuOpen && (
                        <div className="mt-4 flex flex-col gap-1 border-t border-[var(--border)] pt-4 lg:hidden">
                            {renderMobileLinks(scrolledNavClass)}

                            <div className="mt-3 grid grid-cols-2 gap-2">
                                <LanguageButton className="h-11 justify-center" />
                                <Link
                                    to="/contact"
                                    onClick={() => setMenuOpen(false)}
                                    className="navbar-signin h-11 w-full"
                                >
                                    <LogIn size={16} aria-hidden="true" />
                                    Sign in
                                </Link>
                            </div>
                        </div>
                    )}
                </nav>
            </div>
        </>
    );
}

export default Navbar;
