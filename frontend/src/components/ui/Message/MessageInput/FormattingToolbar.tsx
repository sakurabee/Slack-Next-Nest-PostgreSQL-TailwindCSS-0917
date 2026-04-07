"use client";

import { Tooltip } from "@/components/ui/Tooltip";

type ToolbarItem = { icon: string; alt: string } | "divider";

const topToolbar: ToolbarItem[] = [
  { icon: "/images/MessageInput/bold.svg", alt: "Bold" },
  { icon: "/images/MessageInput/italic.svg", alt: "Italic" },
  { icon: "/images/MessageInput/underline.svg", alt: "Underline" },
  { icon: "/images/MessageInput/crossword.svg", alt: "Strike" },
  "divider",
  { icon: "/images/MessageInput/link.svg", alt: "Link" },
  { icon: "/images/MessageInput/orderedlist.svg", alt: "Ordered list" },
  { icon: "/images/MessageInput/bulletedlist.svg", alt: "Bulleted list" },
  "divider",
  { icon: "/images/MessageInput/blockquote.svg", alt: "Quote" },
  { icon: "/images/MessageInput/code.svg", alt: "Code" },
  { icon: "/images/MessageInput/codeblock.svg", alt: "Code block" },
];

export function FormattingToolbar({
  isEditorFocused,
  editorRef,
  activeButtons,
  setActiveButtons,
}: {
  isEditorFocused: boolean;
  editorRef: React.RefObject<HTMLDivElement | null>;
  activeButtons: Record<number, boolean>;
  setActiveButtons: React.Dispatch<
    React.SetStateAction<Record<number, boolean>>
  >;
}) {
  const formatCommands: Record<string, string> = {
    Bold: "bold",
    Italic: "italic",
    Underline: "underline",
    Strike: "strikeThrough",
    "Ordered list": "insertOrderedList",
    "Bulleted list": "insertUnorderedList",
  };

  const handleButtonClick = (index: number, alt: string) => {
    editorRef.current?.focus();

    const command = formatCommands[alt];

    if (command) {
      document.execCommand(command);
    } else if (alt === "Quote") {
      document.execCommand("formatBlock", false, "blockquote");
    } else if (alt === "Code") {
      document.execCommand("insertHTML", false, "<code></code>");
    }

    setActiveButtons((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="flex items-center gap-1 px-2 bg-[#F8F8F8] rounded-t-lg py-1 transition-all duration-200">
      {topToolbar.map((item, i) => {
        if (item === "divider") {
          return (
            <span key={i} className="text-gray-300 text-xl select-none">
              |
            </span>
          );
        }

        const isActive = activeButtons[i];

        return (
          <Tooltip key={i} text={item.alt}>
            <button
              onClick={() => handleButtonClick(i, item.alt)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleButtonClick(i, item.alt);
                }
              }}
              className={`w-7 h-7 flex items-center justify-center shrink-0 rounded-md transition-all duration-150 ${
                isActive ? "bg-gray-200 text-black" : ""
              }`}
            >
              <img
                src={item.icon}
                alt={item.alt}
                className={`w-4.5 h-4.5 cursor-pointer object-contain transition-all duration-200 ${
                  isEditorFocused ? "opacity-60 brightness-75" : "opacity-30"
                }`}
              />
            </button>
          </Tooltip>
        );
      })}
    </div>
  );
}