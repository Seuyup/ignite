import sanitizeHtml from "sanitize-html";
import { toRichHtml } from "@/lib/rich-text";

/** 줄·굵게·기울임·밑줄만 남긴다. 저장할 때와 보여줄 때 모두 거친다. */
export function renderRichText(value: string): string {
  return sanitizeHtml(toRichHtml(value), {
    allowedTags: ["p", "br", "strong", "em", "u"],
    allowedAttributes: {},
  });
}
