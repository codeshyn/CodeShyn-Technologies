function GitHubIcon({ className = "h-[17px] w-[17px]" }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.699-2.782.604-3.369-1.341-3.369-1.341-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.607.069-.607 1.003.071 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.091-.646.35-1.087.636-1.338-2.221-.253-4.555-1.111-4.555-4.944 0-1.092.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.591 1.028 2.683 0 3.842-2.338 4.689-4.566 4.936.359.309.678.919.678 1.852 0 1.338-.012 2.417-.012 2.747 0 .268.18.579.688.481A10.001 10.001 0 0 0 22 12c0-5.523-4.477-10-10-10Z" />
        </svg>
    );
}

function LinkedInIcon({ className = "h-[17px] w-[17px]" }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.778 13.019H3.558V9h3.557v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
        </svg>
    );
}

function FacebookIcon({ className = "h-[17px] w-[17px]" }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
            <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.438H7.078v-3.489h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.971H15.83c-1.49 0-1.955.931-1.955 1.887v2.264h3.328l-.532 3.489h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
        </svg>
    );
}

function InstagramIcon({ className = "h-[17px] w-[17px]" }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={className}>
            <rect width="18" height="18" x="3" y="3" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
    );
}

const socialItems = [
    { Icon: GitHubIcon, href: "https://github.com", label: "GitHub" },
    { Icon: LinkedInIcon, href: "https://linkedin.com", label: "LinkedIn" },
    { Icon: FacebookIcon, href: "https://facebook.com", label: "Facebook" },
    { Icon: InstagramIcon, href: "https://instagram.com", label: "Instagram" },
];

export default function SocialLinks({
    className = "",
    linkClassName = "",
    iconWrapClassName = "",
    iconClassName,
    showLabels = false,
}) {
    return (
        <div className={className}>
            {socialItems.map(({ Icon, href, label }) => (
                <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className={linkClassName}
                >
                    {iconWrapClassName ? (
                        <span className={iconWrapClassName}>
                            <Icon className={iconClassName} />
                        </span>
                    ) : (
                        <Icon className={iconClassName} />
                    )}
                    {showLabels && <span>{label}</span>}
                </a>
            ))}
        </div>
    );
}
