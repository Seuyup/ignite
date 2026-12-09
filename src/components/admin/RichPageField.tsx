"use client";

import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { toRichHtml } from "@/lib/rich-text";
import { pageFont } from "@/components/admin/page-editor";

const MARKS = {
  bold: "굵게",
  italic: "기울임",
  underline: "밑줄",
} as const;

type Mark = keyof typeof MARKS;

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** 홈페이지의 해당 글자와 같은 크기 클래스 */
  look: string;
  marks?: Mark[];
};

/** 홈페이지와 같은 모양으로 보면서 일부 글자의 모양을 바꾸는 입력칸 */
export function RichPageField({
  label,
  value,
  onChange,
  look,
  marks = ["bold", "italic", "underline"],
}: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        blockquote: false,
        bulletList: false,
        code: false,
        codeBlock: false,
        heading: false,
        horizontalRule: false,
        link: false,
        listItem: false,
        listKeymap: false,
        orderedList: false,
        strike: false,
      }),
    ],
    content: toRichHtml(value),
    editorProps: {
      attributes: {
        "aria-label": label,
        class: `${pageFont} ${look} rich-text min-h-[4em] rounded-sm border border-dashed border-neutral-300 px-1 text-[#2f2e2e] outline-none hover:border-neutral-400 focus:border-neutral-900 focus:bg-white`,
      },
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? "" : editor.getHTML()),
  });

  const active = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor?.isActive("bold") ?? false,
      italic: editor?.isActive("italic") ?? false,
      underline: editor?.isActive("underline") ?? false,
    }),
  });

  return (
    <div>
      <div className="mb-1 mt-3 flex flex-wrap items-center gap-1 text-xs">
        {marks.map((mark) => (
          <button
            key={mark}
            type="button"
            aria-pressed={active?.[mark] ?? false}
            // 누를 때 선택한 글자가 풀리지 않게 한다
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleMark(mark).run()}
            className={`rounded border px-2.5 py-1 ${
              active?.[mark]
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-500"
            }`}
          >
            {MARKS[mark]}
          </button>
        ))}
        <span className="ml-1 text-neutral-400">글자를 드래그한 뒤 누르세요</span>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
