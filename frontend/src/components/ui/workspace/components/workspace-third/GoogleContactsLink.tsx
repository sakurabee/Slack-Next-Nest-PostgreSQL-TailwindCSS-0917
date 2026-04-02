import Link from "next/link";

export default function GoogleContactsLink() {
  return (
    <Link
      href="#"
      className="
        inline-flex items-center gap-[8px]
        text-[14px] font-medium
        text-[#1264a3]
        min-w-[200px]
        hover:underline
        transition
      "
    >
      {/* Google Icon */}
      <svg
        viewBox="0 0 48 48"
        className="w-[16px] h-[16px]"
      >
        <path
          fill="#EA4335"
          d="M24 9.5c3.54 0 6.73 1.22 9.24 3.6l6.88-6.88C35.89 2.36 30.3 0 24 0 14.61 0 6.56 5.38 2.56 13.22l7.99 6.2C12.4 13.06 17.74 9.5 24 9.5z"
        />
        <path
          fill="#4285F4"
          d="M46.5 24.5c0-1.64-.15-3.22-.43-4.75H24v9h12.7c-.55 2.96-2.2 5.47-4.68 7.16l7.27 5.64C43.98 37.36 46.5 31.42 46.5 24.5z"
        />
        <path
          fill="#FBBC05"
          d="M10.55 28.42a14.5 14.5 0 010-8.84l-7.99-6.2A24.03 24.03 0 000 24c0 3.87.93 7.53 2.56 10.62l7.99-6.2z"
        />
        <path
          fill="#34A853"
          d="M24 48c6.3 0 11.6-2.08 15.46-5.65l-7.27-5.64c-2.02 1.36-4.6 2.17-8.19 2.17-6.26 0-11.6-3.56-13.45-8.72l-7.99 6.2C6.56 42.62 14.61 48 24 48z"
        />
      </svg>

      {/* Text */}
      <span>Add from Google Contacts</span>
    </Link>
  );
}