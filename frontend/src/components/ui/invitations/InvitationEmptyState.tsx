"use client";

import React from "react"; // Import React for building the component

// Define props type for flexibility and scalability
export type InvitationEmptyStateProps = {
  title?: string; // Optional title text
  description?: string; // Optional description text
  contactHref?: string; // Optional link URL
};

// Functional component definition
const InvitationEmptyState: React.FC<InvitationEmptyStateProps> = ({
  title = "Track your invitations", // Default title
  description = "You'll see the status of invitations you've sent and received here.", // Default description
  contactHref = "#", // Default link fallback
}) => {
  return (
    // Use min-h-screen to ensure vertical centering always works
    <div className="flex min-h-screen w-full items-center justify-center bg-[var(--background)]">
      {/* Content wrapper */}
      <div className="flex max-w-md flex-col items-center text-center px-4">

        {/* Icon container */}
        <div className="mb-6 flex h-[120px] w-[123px] items-center justify-center rounded-2xl">
          <img
            src="/invitation/group_6229_2x_360-f9d8dd7.png" // Optimized static asset path
            alt="Invitation" // Accessibility label
            className="object-contain" // Maintain aspect ratio
          />
        </div>

        {/* Title */}
        <h2 className="mb-2 text-xl font-semibold text-[var(--dark-background)]">
          {title}
        </h2>

        {/* Description */}
        <p className="mb-4 text-sm text-[var(--foreground)">
          {description}
        </p>

        {/* Button with accessibility handling */}
        <button

          className="mb-4 rounded-md border border-gray-500 px-4 py-2 text-sm transition-colors hover:bg-gray-100 hover:text-[var(--background)] text-[var(--dark-background)]"
        >
          Learn more
        </button>

        {/* Semantic link instead of clickable text */}
        <a
          href={contactHref} // Link destination
          className="mb-6 text-sm text-blue-400 hover:underline"
        >
          Contact an admin to use Slack Connect
        </a>

        {/* Divider */}
        <div className="mb-6 h-px w-[45%] bg-gray-700" />

        {/* Instruction steps */}
        <ol className="space-y-2 text-sm text-gray-400">
          <li>1. Invite someone to join a channel via email or link.</li>
          <li>2. Depending on your company, admins may need to sign off.</li>
          <li>3. They’re in! And they can add their coworkers, too.</li>
        </ol>
      </div>
    </div>
  );
};

export default InvitationEmptyState; // Export component


