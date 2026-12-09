/**
 * 굵게·기울임·밑줄을 쓸 수 있는 본문. 편집기에서 저장하면 `<p>` 로 시작하는
 * HTML 이고, 그 전에 저장한 값은 줄바꿈만 있는 글자다.
 */
const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function toRichHtml(value: string): string {
  if (!value || value.startsWith("<p>")) return value;
  return value
    .split(/\r?\n/)
    // 예전 규칙: | 로 시작하는 줄은 굵게
    .map((line) =>
      line.startsWith("|") ? `<p><strong>${escape(line)}</strong></p>` : `<p>${escape(line)}</p>`,
    )
    .join("");
}
