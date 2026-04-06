import { insertNodeAtCaret } from "../MessageInput/editorUtils";

export function saveSelection(savedRangeRef: React.MutableRefObject<Range | null>) {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) savedRangeRef.current = sel.getRangeAt(0).cloneRange();
}

export function restoreSelection(editorRef: React.RefObject<HTMLDivElement | null>, savedRangeRef: React.MutableRefObject<Range | null>) {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    const sel = window.getSelection();
    if (!sel) return;
    if (savedRangeRef.current) { sel.removeAllRanges(); sel.addRange(savedRangeRef.current); }
    else { const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); sel.removeAllRanges(); sel.addRange(r); }
}

export function applyMentionSelect(
    mention: string,
    editorRef: React.RefObject<HTMLDivElement | null>,
    savedRangeRef: React.MutableRefObject<Range | null>,
    restore: () => void,
    save: () => void,
) {
    restore();
    const sel = window.getSelection();
    const el = editorRef.current;
    if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        const node = range.startContainer;
        if (node.nodeType === Node.TEXT_NODE) {
            const text = node.textContent ?? "";
            const before = text.slice(0, range.startOffset);
            const atMatch = before.match(/@(\w*)$/);
            if (atMatch) {
                const replaced = before.slice(0, atMatch.index) + mention + " ";
                node.textContent = replaced + text.slice(range.startOffset);
                const r = document.createRange(); r.setStart(node, replaced.length); r.collapse(true);
                sel.removeAllRanges(); sel.addRange(r); savedRangeRef.current = r.cloneRange();
            }
        } else if (el) {
            const textNode = document.createTextNode(mention + " ");
            el.appendChild(textNode);
            const r = document.createRange(); r.setStart(textNode, textNode.length); r.collapse(true);
            sel.removeAllRanges(); sel.addRange(r); savedRangeRef.current = r.cloneRange();
        }
    }
    save();
}

export function openMentionPickerInEditor(
    editorRef: React.RefObject<HTMLDivElement | null>,
    save: () => void,
    setMentionQuery: (q: string) => void,
    setIsEmpty: (v: boolean) => void,
) {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        const node = range.startContainer;
        if (node.nodeType !== Node.TEXT_NODE || !(node.textContent ?? "").slice(0, range.startOffset).endsWith("@")) {
            insertNodeAtCaret(document.createTextNode("@"), editorRef.current); save();
        }
    } else { insertNodeAtCaret(document.createTextNode("@"), editorRef.current); save(); }
    setMentionQuery(""); setIsEmpty(false);
}
