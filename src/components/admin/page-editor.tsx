"use client";

import { aboutFont } from "@/lib/about-font";

/** 편집 화면의 입력칸을 홈페이지의 글꼴·크기·배치와 같게 보여준다. */
export const pageFont = `${aboutFont.variable} all-thin`;

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** 홈페이지의 해당 글자와 같은 크기·굵기 클래스 */
  look: string;
  multiline?: boolean;
};

export function PageField({ label, value, onChange, look, multiline }: Props) {
  const props = {
    value,
    "aria-label": label,
    placeholder: label,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    className: `${pageFont} ${look} block w-full rounded-sm border border-dashed border-neutral-300 bg-transparent px-1 text-[#2f2e2e] outline-none placeholder:text-neutral-400 hover:border-neutral-400 focus:border-neutral-900 focus:bg-white`,
  };
  return multiline ? (
    <textarea rows={4} {...props} style={{ fieldSizing: "content" } as React.CSSProperties} />
  ) : (
    <input type="text" {...props} />
  );
}

export function SaveBar({
  pending,
  disabled,
  error,
  saved,
}: {
  pending: boolean;
  disabled?: boolean;
  error: string | null;
  saved?: boolean;
}) {
  return (
    <div className="space-y-3">
      {error && <p className="text-sm text-red-600">{error}</p>}
      {saved && <p className="text-sm text-green-600">저장되었습니다.</p>}
      <button
        type="submit"
        disabled={pending || disabled}
        className="rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "저장 중…" : "저장"}
      </button>
    </div>
  );
}
