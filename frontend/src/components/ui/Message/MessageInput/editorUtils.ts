export function serializeContent(el: HTMLElement): string {
    let text = "";
    el.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) text += node.textContent ?? "";
        else if (node.nodeName === "IMG") text += (node as HTMLImageElement).alt ?? "";
        else if (node.nodeName === "BR") text += "\n";
        else if (node.nodeType === Node.ELEMENT_NODE) text += serializeContent(node as HTMLElement);
    });
    return text;
}

export function insertNodeAtCaret(node: Node, editorEl?: HTMLElement | null) {
    const sel = window.getSelection();
    if (!sel) return;
    if (sel.rangeCount > 0 && editorEl) {
        const range = sel.getRangeAt(0);
        if (editorEl.contains(range.commonAncestorContainer)) {
            range.deleteContents();
            range.insertNode(node);
            range.setStartAfter(node);
            range.setEndAfter(node);
            sel.removeAllRanges();
            sel.addRange(range);
            return;
        }
    }
    if (editorEl) {
        editorEl.appendChild(node);
        const range = document.createRange();
        range.setStartAfter(node);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
    }
}
