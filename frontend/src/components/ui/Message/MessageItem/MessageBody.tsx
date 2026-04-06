"use client";

import { renderMentions } from "@/lib/renderMentions";
import { ChannelMessage } from "@/types/message";
import { MentionUser } from "@/components/ui/Message/MentionPicker";
import ThreadPreviewBar from "@/components/ui/Message/ThreadPreviewBar";
import { FileAttachment } from "./FileAttachment";
import { EmoticonBadges } from "./EmoticonBadges";
import { MessageEditForm } from "./MessageEditForm";

interface MentionCallbacks {
    onHover: (user: MentionUser, rect: DOMRect) => void;
    onLeave: () => void;
    onClick: (user: MentionUser) => void;
}

interface GroupedEmoticon { code: number; count: number; users: number[]; names: string[] }

interface Props {
    message: ChannelMessage;
    variant: "channel" | "thread";
    members: MentionUser[];
    isEditing: boolean;
    editContent: string;
    editInputRef: React.RefObject<HTMLTextAreaElement | null>;
    groupedEmoticons: GroupedEmoticon[];
    mentionCallbacks: MentionCallbacks;

    onEditChange: (v: string) => void;
    setIsHoverMention:(v: boolean)=> void;
    onSaveEdit: () => void;
    onCancelEdit: () => void;
    onReactionClick: (code: number) => void;
    onOpenThread: () => void;
    threadPreview?: { reply_count: number } | undefined;
}

export function MessageBody({
    message, variant, members, isEditing, editContent, editInputRef,
    groupedEmoticons, mentionCallbacks, onEditChange, setIsHoverMention, onSaveEdit, onCancelEdit,
    onReactionClick, onOpenThread, threadPreview,
}: Props) {
    if (isEditing) {
        return (
            <MessageEditForm
                editContent={editContent}
                onChange={onEditChange}
                onSave={onSaveEdit}
                onCancel={onCancelEdit}
                editInputRef={editInputRef}
            />
        );
    }
    

    return (
        <div>
            <p className="font-medium px-1 rounded whitespace-pre-wrap" onMouseEnter={(e)=>{setIsHoverMention(false);}} onMouseLeave={(e)=>{setIsHoverMention(false)}}>
                {renderMentions(message.content, members, mentionCallbacks)}
            </p>
            {message.files && message.files.length > 0 && (
                <div className="flex flex-col gap-2 mt-2">
                    {message.files.map((file) => <FileAttachment key={file.id} file={file} />)}
                </div>
            )}
            <EmoticonBadges
                groupedEmoticons={groupedEmoticons}
                messageId={message.id}
                onReactionClick={onReactionClick}
            />
            {variant === "channel" && !message.parent_id && threadPreview && threadPreview.reply_count > 0 && (
                <ThreadPreviewBar preview={threadPreview} onClick={onOpenThread} />
            )}
        </div>
    );
}
