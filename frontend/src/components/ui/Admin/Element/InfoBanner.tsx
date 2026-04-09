import type { InfoBanner } from "../../../../types/settingsTypes"

export function InfoBanner({ id, text, linkText, linkHref }: InfoBanner) {
  return (
    <div className="px-6 py-4">

      <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-md px-4 py-3 text-sm text-gray-800" key={id}>
        <span className="text-blue-500 mt-0.5">ℹ️</span>

        <p>
          {text}{' '}
          <a
            href={linkHref}
            className="text-blue-600 hover:underline font-medium"
          >
            {linkText}
          </a>
        </p>
      </div>
    </div>
  );
}