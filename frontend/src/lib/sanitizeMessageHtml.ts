export function sanitizeMessageHtml(html: string): string {
  const allowedTags = [
    "B","STRONG","I","EM","U","S",
    "BLOCKQUOTE","UL","OL","LI",
    "CODE","PRE","BR","IMG"
  ];

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  const walk = (node: Node) => {
    if (node.nodeType === 1) {
      const el = node as HTMLElement;

      if (!allowedTags.includes(el.tagName)) {
        el.replaceWith(...Array.from(el.childNodes));
        return;
      }

      [...el.attributes].forEach(attr => {
        if (
          attr.name.startsWith("on") ||
          attr.value.includes("javascript:")
        ) {
          el.removeAttribute(attr.name);
        }
      });
    }

    node.childNodes.forEach(walk);
  };

  doc.body.childNodes.forEach(walk);

  return doc.body.innerHTML;
}