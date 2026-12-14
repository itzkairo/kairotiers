const strokeProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

/**
 * Hosting-related line icons, kept local to the /hosting page so the shared
 * icon set used across the rest of KairoTiers stays untouched.
 */
export function HostIcon({ name, className = "h-5 w-5" }) {
  if (name === "minecraft") {
    return (
      <svg {...strokeProps} className={className}>
        <path d="M12 3 4.5 7.2v9.6L12 21l7.5-4.2V7.2L12 3Z" />
        <path d="M4.5 7.2 12 11.4l7.5-4.2M12 11.4V21" />
        <path d="m8.2 5.1 7.6 4.2" />
      </svg>
    );
  }

  if (name === "bot") {
    return (
      <svg {...strokeProps} className={className}>
        <rect x="4" y="7.5" width="16" height="11.5" rx="3" />
        <path d="M12 3.5v4M9.5 12.5h.01M14.5 12.5h.01M9.5 15.5h5" />
        <path d="M2.5 12v3M21.5 12v3" />
      </svg>
    );
  }

  if (name === "gamepad") {
    return (
      <svg {...strokeProps} className={className}>
        <path d="M7.2 8h9.6a5 5 0 0 1 4.9 6l-.7 2.7a2.4 2.4 0 0 1-4.2 1L15 16H9l-1.8 1.7a2.4 2.4 0 0 1-4.2-1L2.3 14a5 5 0 0 1 4.9-6Z" />
        <path d="M7.5 11v3M6 12.5h3M15.5 11.5h.01M17.5 13.5h.01" />
      </svg>
    );
  }

  if (name === "vps") {
    return (
      <svg {...strokeProps} className={className}>
        <rect x="3.5" y="4" width="17" height="6" rx="2" />
        <rect x="3.5" y="14" width="17" height="6" rx="2" />
        <path d="M7 7h.01M7 17h.01M11 7h5.5M11 17h5.5" />
      </svg>
    );
  }

  if (name === "cpu") {
    return (
      <svg {...strokeProps} className={className}>
        <rect x="7" y="7" width="10" height="10" rx="2" />
        <rect x="10" y="10" width="4" height="4" rx="1" />
        <path d="M9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5" />
      </svg>
    );
  }

  if (name === "nvme") {
    return (
      <svg {...strokeProps} className={className}>
        <rect x="3" y="7" width="18" height="10" rx="2" />
        <path d="M6.5 10.5h6M6.5 13.5h4M16 10.5h1.5M16 13.5h1.5" />
      </svg>
    );
  }

  if (name === "shield") {
    return (
      <svg {...strokeProps} className={className}>
        <path d="M12 3 5 6v6c0 4.4 2.9 7.4 7 9 4.1-1.6 7-4.6 7-9V6l-7-3Z" />
        <path d="m9 12 2 2 4-4.5" />
      </svg>
    );
  }

  if (name === "backup") {
    return (
      <svg {...strokeProps} className={className}>
        <path d="M7 18a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 9.4 4.3 4.3 0 0 1 16.8 18H7Z" />
        <path d="M12 11.5v5M9.8 14.3 12 16.5l2.2-2.2" />
      </svg>
    );
  }

  if (name === "uptime") {
    return (
      <svg {...strokeProps} className={className}>
        <path d="M3 12h3.5l2.2-5.5 4.1 11 2.4-5.5H21" />
      </svg>
    );
  }

  if (name === "globe") {
    return (
      <svg {...strokeProps} className={className}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.3 2.3 3.5 5.2 3.5 8.5s-1.2 6.2-3.5 8.5c-2.3-2.3-3.5-5.2-3.5-8.5S9.7 5.8 12 3.5Z" />
      </svg>
    );
  }

  if (name === "support") {
    return (
      <svg {...strokeProps} className={className}>
        <path d="M4.5 13v-1a7.5 7.5 0 0 1 15 0v1" />
        <rect x="2.8" y="12.5" width="4" height="6" rx="1.6" />
        <rect x="17.2" y="12.5" width="4" height="6" rx="1.6" />
        <path d="M20 18.5a3 3 0 0 1-3 2.5h-2.5" />
      </svg>
    );
  }

  if (name === "panel") {
    return (
      <svg {...strokeProps} className={className}>
        <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
        <path d="M3 8.5h18M6 6.5h.01M8.5 6.5h.01M11 6.5h.01" />
        <path d="m7 12.5 2.2 2L7 16.5M11.5 16.5h4" />
      </svg>
    );
  }

  if (name === "pin") {
    return (
      <svg {...strokeProps} className={className}>
        <path d="M12 21s6.5-5.9 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.1 12 21 12 21Z" />
        <circle cx="12" cy="10.2" r="2.3" />
      </svg>
    );
  }

  if (name === "bolt") {
    return (
      <svg {...strokeProps} className={className}>
        <path d="m13.2 2.8-8 11.2h5.6l-1 7.2 8-11.2h-5.6l1-7.2Z" />
      </svg>
    );
  }

  if (name === "cloud") {
    return (
      <svg {...strokeProps} className={className}>
        <path d="M7 18.5a4.5 4.5 0 0 1-.7-8.9A6 6 0 0 1 17.7 11a3.8 3.8 0 0 1-.6 7.5H7Z" />
      </svg>
    );
  }

  if (name === "check") {
    return (
      <svg {...strokeProps} className={className}>
        <path d="m5 12.5 4.5 4.5L19 6.5" />
      </svg>
    );
  }

  return null;
}
