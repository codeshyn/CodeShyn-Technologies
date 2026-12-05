import { useEffect, useState } from "react";

function BrandLoader({ onFinished }) {
    const [exiting, setExiting] = useState(false);
    const [theme] = useState(
        () => localStorage.getItem("theme") ||
            (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    );

    const light = theme === "light";

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const duration = reduceMotion ? 100 : 2200;

        const timer = window.setTimeout(() => {
            setExiting(true);
            window.setTimeout(onFinished, reduceMotion ? 0 : 400);
        }, duration);

        return () => window.clearTimeout(timer);
    }, [onFinished, theme]);

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-400 ${
                light ? "bg-[var(--cs-cloud)]" : "bg-[var(--cs-ink)]"
            } ${exiting ? "pointer-events-none opacity-0" : "opacity-100"}`}
            role="status"
            aria-label="Loading CodeShyn website"
        >
            <div className="brand-loader flex items-center gap-3 sm:gap-4">
                <svg className="h-16 w-16 sm:h-20 sm:w-20" viewBox="0 0 100 100" aria-hidden="true">
                    <defs>
                        <linearGradient id="loader-ring" x1="0" y1="16" x2="0" y2="84" gradientUnits="userSpaceOnUse">
                            <stop offset="0" stopColor={light ? "#0b1b2e" : "#ffffff"} />
                            <stop offset=".5" stopColor={light ? "#1f6bff" : "#7fb0ff"} />
                            <stop offset="1" stopColor="#19c3ff" />
                        </linearGradient>
                        <linearGradient id="loader-spark" x1="33" y1="30" x2="71" y2="70" gradientUnits="userSpaceOnUse">
                            <stop offset="0" stopColor="#6fe6ff" />
                            <stop offset="1" stopColor="#19c3ff" />
                        </linearGradient>
                    </defs>
                    <path
                        className="brand-loader-ring"
                        d="M74 27A34 34 0 1 0 74 73"
                        fill="none"
                        stroke="url(#loader-ring)"
                        strokeWidth="14"
                        strokeLinecap="round"
                    />
                    <path
                        className="brand-loader-spark"
                        d="M52 30Q54.5 47.5 71 50Q54.5 52.5 52 70Q49.5 52.5 33 50Q49.5 47.5 52 30Z"
                        fill="url(#loader-spark)"
                    />
                    <rect className="brand-loader-pixel brand-loader-pixel-1" x="78" y="46.5" width="7" height="7" rx="1.8" fill="#19c3ff" />
                    <rect className="brand-loader-pixel brand-loader-pixel-2" x="88" y="47.5" width="5" height="5" rx="1.4" fill="#19c3ff" opacity=".7" />
                    <rect className="brand-loader-pixel brand-loader-pixel-3" x="96" y="48.5" width="3" height="3" rx="1" fill="#19c3ff" opacity=".45" />
                </svg>

                <div className={`brand-loader-word text-[2.4rem] font-semibold leading-none tracking-[-0.04em] sm:text-[3.2rem] ${
                    light ? "text-[var(--cs-ink)]" : "text-white"
                }`}>
                    code<span className="bg-gradient-to-r from-[#4d8dff] to-[#19c3ff] bg-clip-text text-transparent">shyn</span>
                </div>
            </div>

            <style>{`
                .brand-loader-ring {
                    stroke-dasharray: 170;
                    stroke-dashoffset: 170;
                    animation: brand-loader-ring .9s .1s ease-out forwards;
                }
                .brand-loader-spark {
                    transform-box: fill-box;
                    transform-origin: center;
                    transform: scale(0);
                    animation: brand-loader-spark .5s .8s cubic-bezier(.2,1.6,.4,1) forwards;
                }
                .brand-loader-word {
                    opacity: 0;
                    transform: translateX(-14px);
                    animation: brand-loader-word .7s 1s ease-out forwards;
                }
                .brand-loader-pixel {
                    opacity: 0;
                    animation: brand-loader-pixel .35s forwards;
                }
                .brand-loader-pixel-1 { animation-delay: 1.25s; }
                .brand-loader-pixel-2 { animation-delay: 1.4s; }
                .brand-loader-pixel-3 { animation-delay: 1.55s; }

                @keyframes brand-loader-ring { to { stroke-dashoffset: 0; } }
                @keyframes brand-loader-spark { to { transform: scale(1); } }
                @keyframes brand-loader-word { to { opacity: 1; transform: translateX(0); } }
                @keyframes brand-loader-pixel { to { opacity: 1; } }

                @media (prefers-reduced-motion: reduce) {
                    .brand-loader * {
                        animation: none !important;
                        opacity: 1 !important;
                        transform: none !important;
                        stroke-dashoffset: 0 !important;
                    }
                }
            `}</style>
        </div>
    );
}

export default BrandLoader;
