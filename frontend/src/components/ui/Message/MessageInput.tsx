"use client";

import { useState, useRef, useContext } from "react";
import { MessageContext } from "@/providers/messageProvider";
import { MentionPickerHandle } from "./MentionPicker";
import { FormattingToolbar } from "./MessageInput/FormattingToolbar";
import { BottomActionBar } from "./MessageInput/BottomActionBar";
import { EditorArea } from "./MessageInput/EditorArea";
import { useEditorState } from "./MessageInput/useEditorState";

type MessageInputProps = {
  placeholder?: string;
  onSend?: (message: string, files?: File[]) => void;
  parentId?: number | null;
  channelId?: number | null;
};

export default function MessageInput({
  placeholder = "Message #channel",
  onSend,
  parentId = null,
  channelId = null,
}: MessageInputProps) {
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [showToolbar, setShowToolbar] = useState(true);
  const [isEditorFocused, setIsEditorFocused] = useState(false);

  const [activeButtons, setActiveButtons] = useState<Record<number, boolean>>(
    {}
  );

  const mentionPickerRef = useRef<MentionPickerHandle | null>(null);
  const messageContext = useContext(MessageContext);

  const {
    editorRef,
    isEmpty,
    mentionQuery,
    mentionActiveIndex,
    channelMembers,
    setMentionActiveIndex,
    setMentionQuery,
    saveSelection,
    getPlainText,
    handleInput,
    handleEmojiInsert,
    handleMentionSelect,
    openMentionPicker,
    clearEditor,
  } = useEditorState();

  const sendMessage = () => {
    const text = getPlainText().replace(/\u200B/g, "").trim();
    if (!text && attachedFiles.length === 0) return;

    const content = editorRef.current?.innerHTML ?? "";

    if (onSend) onSend(content, attachedFiles);
    else if (attachedFiles.length > 0)
      messageContext?.createMessageWithFiles({
        content,
        files: attachedFiles,
        parent_id: parentId,
        channel_id: channelId ?? undefined,
      });
    else
      messageContext?.createMessage({
        content,
        parent_id: parentId,
        channel_id: channelId ?? undefined,
      });

    setAttachedFiles([]);
    clearEditor();

    // Reset toolbar button states
    setActiveButtons({});
  };

  const canSend = !isEmpty || attachedFiles.length > 0;

  return (
    <div className="px-5 pb-6">
      <div className="w-full border border-[#E2E2E2] rounded-lg bg-[var(--background)] text-[var(--foreground)] transition-colors focus-within:border-gray-400">
        {showToolbar && (
          <FormattingToolbar
            isEditorFocused={isEditorFocused}
            editorRef={editorRef}
            activeButtons={activeButtons}
            setActiveButtons={setActiveButtons}
          />
        )}

        {attachedFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 px-3 pt-2">
            {attachedFiles.map((file, i) => (
              <div
                key={i}
                className="flex items-center gap-1 bg-[#f8f8f8] border border-gray-300 rounded px-2 py-1 text-xs text-[#1d1c1d]"
              >
                <span className="max-w-30 truncate">{file.name}</span>
                <button
                  onClick={() =>
                    setAttachedFiles((p) => p.filter((_, j) => j !== i))
                  }
                  className="text-gray-400 hover:text-gray-700 ml-1"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <EditorArea
          editorRef={editorRef}
          isEmpty={isEmpty}
          placeholder={placeholder}
          mentionQuery={mentionQuery}
          mentionActiveIndex={mentionActiveIndex}
          channelMembers={channelMembers}
          mentionPickerRef={mentionPickerRef}
          onInput={handleInput}
          onSaveSelection={saveSelection}
          onFocus={() => setIsEditorFocused(true)}
          onBlur={() => setIsEditorFocused(false)}
          onMentionSelect={handleMentionSelect}
          onMentionClose={() => setMentionQuery(null)}
          onMentionIndexChange={setMentionActiveIndex}
          onSend={sendMessage}
        />

        <BottomActionBar
          canSend={canSend}
          onSend={sendMessage}
          onToggleToolbar={() => setShowToolbar((v) => !v)}
          onEmojiInsert={handleEmojiInsert}
          onMentionOpen={openMentionPicker}
          onFileAttach={(f) => setAttachedFiles((p) => [...p, f])}
          saveSelection={saveSelection}
        />
      </div>
    </div>
  );
}