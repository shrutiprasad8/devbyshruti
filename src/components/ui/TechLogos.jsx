// Crisp vector brand & technology logos for the Skills section

export function TechLogo({ name, size = 30 }) {
  const s = size;

  switch (name) {
    case "JavaScript":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="6" fill="#F7DF1E" />
          <path
            d="M20.2 23.7c.6 1 1.4 1.7 2.8 1.7 1.2 0 1.9-.6 1.9-1.4 0-1-.8-1.3-2.1-1.9l-.7-.3c-2.1-.9-3.5-2-3.5-4.3 0-2.1 1.6-3.8 4.2-3.8 1.8 0 3.1.6 4.1 2.3l-2.2 1.4c-.5-.9-1-1.2-1.8-1.2-.8 0-1.4.5-1.4 1.2 0 .9.5 1.2 1.8 1.8l.7.3c2.5 1.1 3.9 2.1 3.9 4.5 0 2.6-2 4-4.7 4-2.6 0-4.3-1.2-5.1-2.9l2.1-1.4zm-9.4.2c.4.8.8 1.4 1.8 1.4.9 0 1.5-.4 1.5-1.8v-9.6h2.8v9.7c0 2.9-1.7 4.3-4.2 4.3-2.3 0-3.6-1.2-4.3-2.6l2.4-1.4z"
            fill="#1E293B"
          />
        </svg>
      );

    case "Python":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path
            d="M15.9 3C10.5 3 10.9 5.3 10.9 5.3v2.5h5.1v.8H8.8S5 8.2 5 13.7s3.3 5.3 3.3 5.3h2v-2.6s-.1-3.3 3.2-3.3h5.5s3.1.1 3.1-3V6.1S22.5 3 15.9 3zm-2.8 1.8c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z"
            fill="#3776AB"
          />
          <path
            d="M16.1 29c5.4 0 5-2.3 5-2.3v-2.5H16v-.8h7.2S27 23.8 27 18.3s-3.3-5.3-3.3-5.3h-2v2.6s.1 3.3-3.2 3.3H13s-3.1-.1-3.1 3v4S9.5 29 16.1 29zm2.8-1.8c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "Java":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path
            d="M12.2 22.8s-.9.5.6.7c1.9.2 2.9.2 5-.2 0 0 .5.4 1.3.7-4.7 2-10.7-.1-6.9-1.2zm-.6-2.7s-1 .7.5.9c2 .2 3.6.2 6.4-.3 0 0 .4.4 1 .6-5.7 1.7-12 .1-7.9-1.2z"
            fill="#5382A1"
          />
          <path
            d="M17.3 15.1c1.1 1.3-.3 2.5-.3 2.5s2.8-1.5 1.5-3.3c-1.2-1.7-2.1-2.5 2.9-5.4 0 0-7.9 2-4.1 6.2z"
            fill="#E76F00"
          />
          <path
            d="M22.7 24.8s.7.6-.8 1c-2.8.8-11.6 1.1-14 0-.9-.4.8-.9 1.3-1 .5-.1.8-.1.8-.1-1-.7-6.2 1.3-2.6 1.9 9.6 1.6 17.5-.7 15.3-1.8zm-10.2-7.5s-4.4 1-1.6 1.4c1.2.2 3.6.1 5.9-.1 1.8-.2 3.7-.5 3.7-.5s-.6.3-1.1.6c-4.5 1.2-13.2.6-10.7-.6 2.1-1 3.8-.8 3.8-.8zm7.9 4.5c4.6-2.4 2.5-4.7 1-4.4-.4.1-.5.2-.5.2s.1-.2.4-.3c2.8-1 5 2.9-.9 4.5zm-1.9-17s2.6 2.6-2.4 6.5c-4 3.1-.9 4.9 0 6.9-2.3-2.1-4-3.9-2.9-5.6 1.7-2.5 6.3-3.7 5.3-7.8z"
            fill="#5382A1"
          />
          <path
            d="M13 28.4c4.5.3 11.4-.2 11.6-2.3 0 0-.3.8-3.7 1.4-3.9.7-8.7.6-11.5.2 0 0 .6.5 3.6.7z"
            fill="#5382A1"
          />
        </svg>
      );

    case "HTML":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path d="M5 4l2 22.4L16 29l9-2.6L27 4H5z" fill="#E44D26" />
          <path d="M16 27.1l7.3-2.1 1.7-19H16v21.1z" fill="#F16529" />
          <path
            d="M16 14.1h-3.6l-.3-2.8H16V8.6H9.1l.1.7.7 7.6H16v-2.8zm0 7.1l-3-.8-.2-2.2H10l.3 4.3 5.7 1.6v-2.9z"
            fill="#EBEBEB"
          />
          <path
            d="M16 14.1v2.8h3.4l-.3 3.5-3.1.8v2.9l5.7-1.6.1-.5.7-7.4.1-.5H16zm0-5.5v2.7h6.7l.1-.6.1-1.3.1-.8H16z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "CSS":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path d="M5 4l2 22.4L16 29l9-2.6L27 4H5z" fill="#1572B6" />
          <path d="M16 27.1l7.3-2.1 1.7-19H16v21.1z" fill="#33A9DC" />
          <path
            d="M16 14.1h-3.9l-.3-2.8H16V8.6H9.1l.1.7.7 7.6H16v-2.8zm0 7.1l-3-.8-.2-2.2H10l.3 4.3 5.7 1.6v-2.9z"
            fill="#EBEBEB"
          />
          <path
            d="M16 14.1v2.8h3.4l-.3 3.5-3.1.8v2.9l5.7-1.6.1-.5.7-7.4.1-.5H16zm0-5.5v2.7h6.7l.1-.6.1-1.3.1-.8H16z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "React.js":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="2.6" fill="#00D8FF" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            stroke="#00D8FF"
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(60 16 16)"
            stroke="#00D8FF"
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(120 16 16)"
            stroke="#00D8FF"
            strokeWidth="1.6"
          />
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path
            d="M16 8c-3.7 0-6 1.9-6.9 5.6 1.4-1.9 3-2.6 4.8-2.1 1 .3 1.8 1 2.6 1.9 1.3 1.4 2.9 3 6.3 3 3.7 0 6-1.9 6.9-5.6-1.4 1.9-3 2.6-4.8 2.1-1-.3-1.8-1-2.6-1.9-1.3-1.4-2.9-3-6.3-3zM9.1 16.4c-3.7 0-6 1.9-6.9 5.6 1.4-1.9 3-2.6 4.8-2.1 1 .3 1.8 1 2.6 1.9 1.3 1.4 2.9 3 6.3 3 3.7 0 6-1.9 6.9-5.6-1.4 1.9-3 2.6-4.8 2.1-1-.3-1.8-1-2.6-1.9-1.3-1.4-2.9-3-6.3-3z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "Vite":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <defs>
            <linearGradient id="viteA" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#41D1FF" />
              <stop offset="100%" stopColor="#BD34FE" />
            </linearGradient>
            <linearGradient id="viteB" x1="16" y1="4" x2="18" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFEA83" />
              <stop offset="100%" stopColor="#FFA800" />
            </linearGradient>
          </defs>
          <path
            d="M28.4 6.7L16.6 27.8c-.3.5-1 .5-1.3 0L3.6 6.7c-.3-.6.2-1.3.8-1.1l11.5 2.1c.2 0 .4 0 .6 0L27.6 5.6c.6-.2 1.1.5.8 1.1z"
            fill="url(#viteA)"
          />
          <path
            d="M21.4 4.1L13.1 5.7c-.2 0-.3.2-.3.4l-.5 8.5c0 .3.3.5.5.4l2.3-.5c.3-.1.6.2.5.5l-.7 3.3c-.1.3.2.6.5.5l1.4-.4c.3-.1.6.2.5.5l-1.1 5.1c-.1.4.4.6.6.3l7.3-14.5c.2-.3-.1-.7-.5-.6l-2.4.5c-.3.1-.6-.2-.5-.5l1.6-5.4c.1-.3-.2-.6-.5-.5z"
            fill="url(#viteB)"
          />
        </svg>
      );

    case "Responsive Design":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect x="3" y="6" width="20" height="14" rx="2" stroke="#3498db" strokeWidth="2.2" />
          <path d="M9 24h8M13 20v4" stroke="#3498db" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="20" y="13" width="9" height="14" rx="2" fill="#FFFFFF" stroke="#1abc9c" strokeWidth="2.2" />
          <circle cx="24.5" cy="24" r="1" fill="#1abc9c" />
        </svg>
      );

    case "Node.js":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path
            d="M16 3l11.3 6.5v13L16 29 4.7 22.5v-13L16 3z"
            fill="#539E43"
          />
          <path
            d="M16 10.2c2.8 0 4.5 1.3 4.5 3.3h-2.4c0-.9-.8-1.5-2.1-1.5-1.4 0-2.2.6-2.2 1.4 0 .8.6 1.2 2.4 1.6l1.3.3c2.4.5 3.5 1.4 3.5 3.2 0 2.1-1.8 3.5-4.8 3.5-3 0-4.9-1.3-5-3.6h2.5c.1 1.1 1 1.7 2.5 1.7 1.5 0 2.3-.5 2.3-1.4 0-.8-.5-1.2-2.2-1.6l-1.4-.3c-2.5-.6-3.6-1.5-3.6-3.2 0-2 1.8-3.4 4.7-3.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "Express.js":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="7" fill="#34495e" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
            fontSize="13.5"
            fill="#FFFFFF"
            letterSpacing="-0.5"
          >
            ex
          </text>
        </svg>
      );

    case "REST APIs":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <circle cx="8" cy="16" r="3.5" stroke="#2ecc71" strokeWidth="2.2" />
          <circle cx="24" cy="9" r="3.5" stroke="#3498db" strokeWidth="2.2" />
          <circle cx="24" cy="23" r="3.5" stroke="#9b59b6" strokeWidth="2.2" />
          <path
            d="M11.2 14.5l9.6-4.1M11.2 17.5l9.6 4.1"
            stroke="#34495e"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "MongoDB":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path
            d="M16.1 3.5s6.4 6.2 6.4 13.7c0 6.2-4.6 9.3-5.9 10.1l-.5 2.2h-.9l-.3-2.2C13.6 26.5 9.5 23.4 9.5 17.2c0-7.5 6.6-13.7 6.6-13.7z"
            fill="#47A248"
          />
          <path
            d="M16.1 3.5v23.8c1.3-.8 6.4-3.9 6.4-10.1 0-7.5-6.4-13.7-6.4-13.7z"
            fill="#4DB33D"
          />
          <path d="M15.6 15.5v13.8" stroke="#E8F5E9" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    case "MySQL":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <ellipse cx="16" cy="9" rx="9" ry="3.8" fill="#00758F" />
          <path
            d="M7 9v6c0 2.1 4 3.8 9 3.8s9-1.7 9-3.8V9"
            stroke="#00758F"
            strokeWidth="2.2"
            fill="#E6F4F8"
          />
          <path
            d="M7 15v6c0 2.1 4 3.8 9 3.8s9-1.7 9-3.8v-6"
            stroke="#F29111"
            strokeWidth="2.2"
          />
        </svg>
      );

    case "PostgreSQL":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path
            d="M21.4 7.3c-1.8-.9-3.9-.6-5.4.4-1.5-1-3.6-1.3-5.4-.4-3.2 1.6-4 6.1-2.5 9.7.9 2.2 2.4 3.4 3.7 3.7.4 1.9 1.6 3.7 3.2 4.3v2.8c0 .8.6 1.4 1.4 1.4s1.4-.6 1.4-1.4v-3c1.6-.6 2.8-2.4 3.2-4.3 1.3-.3 2.8-1.5 3.7-3.7 1.5-3.6.7-8.1-3.3-9.5z"
            fill="#336791"
          />
          <circle cx="13" cy="14" r="1.4" fill="#FFFFFF" />
          <circle cx="19" cy="14" r="1.4" fill="#FFFFFF" />
          <path d="M16 17.5v6.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "Git":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path
            d="M28.4 14.6L17.4 3.6c-.8-.8-2-.8-2.8 0l-2.3 2.3 2.9 2.9c.7-.2 1.4-.1 2 .5.5.5.7 1.3.5 2l2.8 2.8c.7-.2 1.4-.1 2 .5.8.8.8 2 0 2.8s-2 .8-2.8 0c-.6-.6-.7-1.4-.4-2.1l-2.6-2.6v6.9c.2.1.4.2.5.4.8.8.8 2 0 2.8s-2 .8-2.8 0c-.8-.8-.8-2 0-2.8.2-.2.4-.3.6-.4v-7c-.2-.1-.4-.2-.6-.4-.6-.6-.7-1.4-.4-2.1L10.9 7.3 3.6 14.6c-.8.8-.8 2 0 2.8l11 11c.8.8 2 .8 2.8 0l11-11c.8-.8.8-2 0-2.8z"
            fill="#F05032"
          />
        </svg>
      );

    case "GitHub":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3C8.8 3 3 8.8 3 16c0 5.7 3.7 10.6 8.9 12.3.6.1.9-.3.9-.6v-2.3c-3.6.8-4.4-1.5-4.4-1.5-.6-1.5-1.4-1.9-1.4-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3 1.4 3.8 1.1.1-.8.5-1.4.8-1.7-2.9-.3-5.9-1.4-5.9-6.4 0-1.4.5-2.6 1.3-3.5-.1-.3-.6-1.7.1-3.5 0 0 1.1-.3 3.6 1.3 1-.3 2.2-.4 3.3-.4 1.1 0 2.2.1 3.3.4 2.5-1.7 3.6-1.3 3.6-1.3.7 1.8.3 3.2.1 3.5.8.9 1.3 2.1 1.3 3.5 0 5-3 6.1-5.9 6.4.5.4.9 1.2.9 2.4v3.6c0 .4.2.8.9.6C25.3 26.6 29 21.7 29 16c0-7.2-5.8-13-13-13z"
            fill="#1E293B"
          />
        </svg>
      );

    case "VS Code":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path
            d="M22.8 4L11.7 14.3 6.5 10.4 4.5 11.4v9.2l2 1 5.2-3.9L22.8 28l4.7-2.2V6.2L22.8 4zm-.3 6.4v11.2L15.1 16l7.4-5.6z"
            fill="#007ACC"
          />
        </svg>
      );

    case "Postman":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="12.5" fill="#FF6C37" />
          <path
            d="M19.8 10.5l-7.2 7.2 2.1 2.1 7.2-7.2c.5-.5.5-1.4 0-1.9l-.2-.2c-.5-.5-1.4-.5-1.9 0z"
            fill="#FFFFFF"
          />
          <circle cx="12.5" cy="19.5" r="2.2" fill="#FFFFFF" />
        </svg>
      );

    case "Vercel":
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <path d="M16 5L29 27H3L16 5z" fill="#111827" />
        </svg>
      );

    default:
      return (
        <svg width={s} height={s} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="10" stroke="#3498db" strokeWidth="2.5" />
        </svg>
      );
  }
}
