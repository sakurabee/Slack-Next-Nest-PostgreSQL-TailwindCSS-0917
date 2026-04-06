"use client";

/**
 * A stripped-down message editor for use inside the Forward modal.
 * Reuses all the MessageInput internals (formatting toolbar, emoji, mention, Aa)
 * but has no send button and exposes its content via an onChange callback.
 */

import { forwardRef } from "react";
import MentionPicker from "./MentionPicker";
import { ForwardFormattingToolbar, ForwardBottomBar } from "./ForwardNoteEditor/ForwardEditorToolbar";
import { useForwardEditor, ForwardNoteEditorHandle } from "./ForwardNoteEditor/useForwardEditor";

export type { ForwardNoteEditorHandle };

type Props = {
    placeholder?: string;
    onChange?: (value: string) => void;
    initialValue?: string;
};

const ForwardNoteEditor = forwardRef<ForwardNoteEditorHandle, Props>(
    ({ placeholder = "Add a message, if you'd like.", onChange, initialValue = "" }, ref) => {
        const {
            editorRef, mentionPickerRef, isEmpty, mentionQuery, mentionActiveIndex,
            channelMembers, emojiOpen, setEmojiOpen, setMentionQuery, setMentionActiveIndex,
            saveSelection, handleInput, handleEmojiInsert, handleMentionSelect, openMentionPicker,
        } = useForwardEditor(ref, initialValue, onChange);

        return (
            <div className="border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#1264a3] focus-within:border-[#1264a3] transition">
                <ForwardFormattingToolbar />

                {/* Editor area */}
                <div className="relative px-3 py-2 min-h-[72px]">
                    {mentionQuery !== null && (
                        <MentionPicker
                            ref={mentionPickerRef}
                            query={mentionQuery}
                            users={channelMembers}
                            onSelect={handleMentionSelect}
                            onClose={() => setMentionQuery(null)}
                            activeIndex={mentionActiveIndex}
                        />
                    )}
                    {isEmpty && (
                        <span className="absolute top-2 left-3 text-sm text-gray-400 pointer-events-none select-none">
                            {placeholder}
                        </span>
                    )}
                    <div
                        ref={editorRef}
                        contentEditable
                        suppressContentEditableWarning
                        onInput={handleInput}
                        onSelect={saveSelection}
                        onKeyUp={saveSelection}
                        onMouseUp={saveSelection}
                        onKeyDown={(e) => {
                            if (e.key === "Escape") { setMentionQuery(null); setEmojiOpen(false); return; }
                            if (mentionQuery !== null && mentionPickerRef.current) {
                                const count = mentionPickerRef.current.itemCount();
                                if (e.key === "ArrowDown") { e.preventDefault(); setMentionActiveIndex((i) => (i + 1) % count); return; }
                                if (e.key === "ArrowUp") { e.preventDefault(); setMentionActiveIndex((i) => (i - 1 + count) % count); return; }
                                if (e.key === "Enter") { e.preventDefault(); mentionPickerRef.current.selectAt(mentionActiveIndex); return; }
                            }
                        }}
                        className="w-full min-h-[48px] max-h-[160px] overflow-y-auto outline-none text-sm leading-6 whitespace-pre-wrap break-words"
                        style={{ caretColor: "auto" }}
                    />
                </div>

                <ForwardBottomBar
                    emojiOpen={emojiOpen}
                    onEmojiToggle={() => setEmojiOpen((o) => !o)}
                    onEmojiInsert={handleEmojiInsert}
                    onEmojiClose={() => setEmojiOpen(false)}
                    onMentionOpen={openMentionPicker}
                    saveSelection={saveSelection}
                />
            </div>
        );
    }
);

ForwardNoteEditor.displayName = "ForwardNoteEditor";
export default ForwardNoteEditor;
