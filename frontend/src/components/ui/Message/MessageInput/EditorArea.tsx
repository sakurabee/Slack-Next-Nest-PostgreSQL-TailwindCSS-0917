"use client";

import MentionPicker, { MentionUser, MentionPickerHandle } from "../MentionPicker";

interface Props {
    editorRef: React.RefObject<HTMLDivElement | null>;
    isEmpty: boolean;
    placeholder: string;
    mentionQuery: string | null;
    mentionActiveIndex: number;
    channelMembers: MentionUser[];
    mentionPickerRef: React.RefObject<MentionPickerHandle | null>;
    onInput: () => void;
    onSaveSelection: () => void;
    onFocus: () => void;
    onBlur: () => void;
    onMentionSelect: (mention: string) => void;
    onMentionClose: () => void;
    onMentionIndexChange: (index: number) => void;
    onSend: () => void;
}

export function EditorArea({
    editorRef, isEmpty, placeholder, mentionQuery, mentionActiveIndex,
    channelMembers, mentionPickerRef, onInput, onSaveSelection, onFocus, onBlur,
    onMentionSelect, onMentionClose, onMentionIndexChange, onSend,
}: Props) {
    return (
        <div className="relative px-3 py-2 font-sans">
            {mentionQuery !== null && (
                <MentionPicker
                    ref={mentionPickerRef}
                    query={mentionQuery}
                    users={channelMembers}
                    onSelect={onMentionSelect}
                    onClose={onMentionClose}
                    activeIndex={mentionActiveIndex}
                />
            )}
            {isEmpty && (
                <span className="absolute top-2 left-3 text-[15px] text-gray-400 pointer-events-none select-none">
                    {placeholder}
                </span>
            )}
            <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={onInput}
                onSelect={onSaveSelection}
                onKeyUp={onSaveSelection}
                onMouseUp={onSaveSelection}
                onFocus={onFocus}
                onBlur={onBlur}
                onKeyDown={(e) => {
                    if (e.key === "Escape") { onMentionClose(); return; }
                    if (mentionQuery !== null && mentionPickerRef.current) {
                        const count = mentionPickerRef.current.itemCount();
                        if (e.key === "ArrowDown") { e.preventDefault(); onMentionIndexChange((mentionActiveIndex + 1) % count); return; }
                        if (e.key === "ArrowUp") { e.preventDefault(); onMentionIndexChange((mentionActiveIndex - 1 + count) % count); return; }
                        if (e.key === "Enter") { e.preventDefault(); mentionPickerRef.current.selectAt(mentionActiveIndex); return; }
                    }
                    if (e.key === "Enter" && !e.shiftKey && mentionQuery === null) { e.preventDefault(); onSend(); }
                }}
                className="w-full min-h-6 max-h-50 overflow-y-auto outline-none text-[15px] leading-6 whitespace-pre-wrap wrap-break-word"
                style={{ caretColor: "auto" }}
            />
        </div>
    );
}
