/** @jsxRuntime automatic */
/**
 * RichText - shows AI text safely, without raw formatting codes.
 *
 * Gemini sometimes answers in Markdown. This turns the few parts it uses
 * (headings, bold, italics, links) into normal elements and drops any other
 * stray symbols. It never injects HTML, so model output cannot run code.
 */

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\(https:\/\/[^)\s]+\)|https:\/\/[^\s<>()]*[^\s<>().,;:!?]|\*[^*\s][^*]*\*)/g;

function inline(text, keyBase) {
  return text.split(INLINE).filter(Boolean).map((part, i) => {
    const key = `${keyBase}-${i}`;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)$/);
    if (link) return <a key={key} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>;
    if (/^https:\/\/\S+$/.test(part)) return <a key={key} href={part} target="_blank" rel="noopener noreferrer">{part}</a>;
    if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) return <em key={key}>{part.slice(1, -1)}</em>;
    return part.replace(/\*\*|__/g, "");
  });
}

export default function RichText({ text }) {
  const lines = (text || "").split("\n").map((l) => l.trim()).filter(Boolean);
  return lines.map((line, i) => {
    const heading = line.match(/^#{1,6}\s+(.*)$/);
    if (heading) return <p key={i} className="rt-h">{inline(heading[1].replace(/\*+/g, ""), i)}</p>;
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    if (bullet) return <p key={i} className="rt-li">{inline(bullet[1], i)}</p>;
    return <p key={i}>{inline(line, i)}</p>;
  });
}
