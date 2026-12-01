type IconName =
  | "coffee"
  | "bean"
  | "leaf"
  | "spark"
  | "wallet"
  | "arrow"
  | "chevron-left"
  | "chevron-right"
  | "quote"
  | "menu"
  | "close"
  | "instagram"
  | "facebook"
  | "pin"
  | "clock"
  | "mail"
  | "check";

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      className="icon"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      {name === "coffee" && (
        <>
          <path d="M4.5 8h12v7.25A4.75 4.75 0 0 1 11.75 20h-2.5A4.75 4.75 0 0 1 4.5 15.25V8Z" />
          <path d="M16.5 10h1.25a2.75 2.75 0 1 1 0 5.5H16.5M7 4.5c0 1 1 1 1 2M11 3.5c0 1 1 1 1 2M15 4.5c0 1 1 1 1 2" />
          <path d="M3 21h16" />
        </>
      )}
      {name === "bean" && (
        <>
          <path d="M19.5 4.5c-5.8-2.2-12.6.1-15 5.4-2.1 4.7.2 9.2 4.9 9.8 5.1.7 10.1-3.1 11-8.3.5-2.7-.1-5.3-.9-6.9Z" />
          <path d="M7.3 18.5c1.4-4.9 4.7-8.9 9.7-12" />
        </>
      )}
      {name === "leaf" && (
        <>
          <path d="M20 4c-8.7 0-14.5 2.9-14.5 9.1a6.1 6.1 0 0 0 6.2 6.2C17.9 19.3 20 12.7 20 4Z" />
          <path d="M3.5 21c2.4-5.1 6-8.3 11-10.7" />
        </>
      )}
      {name === "spark" && (
        <>
          <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
          <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15ZM5 3l.7 1.6L7.5 5l-1.8.7L5 7.5l-.7-1.8L2.5 5l1.8-.4L5 3Z" />
        </>
      )}
      {name === "wallet" && (
        <>
          <path d="M4 6.5h15a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h13v3" />
          <path d="M21 11h-5a2 2 0 0 0 0 4h5M16 13h.01" />
        </>
      )}
      {name === "arrow" && <path d="M4 12h15m-6-6 6 6-6 6" />}
      {name === "chevron-left" && <path d="m15 18-6-6 6-6" />}
      {name === "chevron-right" && <path d="m9 18 6-6-6-6" />}
      {name === "quote" && (
        <path d="M10 11H5.5a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1H10a1 1 0 0 1 1 1v5c0 4.5-1.6 7.2-5 9M19 11h-4.5a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1H19a1 1 0 0 1 1 1v5c0 4.5-1.6 7.2-5 9" />
      )}
      {name === "menu" && <path d="M4 7h16M4 12h16M4 17h16" />}
      {name === "close" && <path d="m6 6 12 12M18 6 6 18" />}
      {name === "instagram" && (
        <>
          <rect height="16" rx="4" width="16" x="4" y="4" />
          <circle cx="12" cy="12" r="3.5" />
          <path d="M17.5 6.5h.01" />
        </>
      )}
      {name === "facebook" && (
        <path d="M14 20v-7h2.5l.5-3h-3V8.2c0-.9.3-1.5 1.6-1.5H17V4.1c-.6-.1-1.4-.1-2.2-.1-2.2 0-3.8 1.3-3.8 3.9V10H8.5v3H11v7h3Z" />
      )}
      {name === "pin" && (
        <>
          <path d="M19 10c0 5.2-7 11-7 11S5 15.2 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.2" />
        </>
      )}
      {name === "clock" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      )}
      {name === "mail" && (
        <>
          <rect height="14" rx="2" width="18" x="3" y="5" />
          <path d="m4 7 8 6 8-6" />
        </>
      )}
      {name === "check" && <path d="m5 12 4 4L19 6" />}
    </svg>
  );
}
