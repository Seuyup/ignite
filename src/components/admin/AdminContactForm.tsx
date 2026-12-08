"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateContactAction,
  type ContactFormState,
} from "@/lib/actions/contact-actions";
import { ProjectHtmlEditor } from "@/components/admin/ProjectHtmlEditor";
import { AdminSeoFields } from "@/components/admin/AdminSeoFields";
import type { IgniteSeo } from "@/lib/ignite-data";
import {
  CONTACT_BLOCK_FIELDS,
  type ContactBlock,
  type ContactContent,
} from "@/lib/contact-content";

const initial: ContactFormState = { error: null };

type Props = {
  initialBody: string;
  initialSeo: IgniteSeo;
  initialContent: ContactContent;
};

const inputClass =
  "w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-neutral-900";

export function AdminContactForm({
  initialBody,
  initialSeo,
  initialContent,
}: Props) {
  const [content, setContent] = useState(initialContent);
  const [mapText, setMapText] = useState({
    lat: initialContent.map.lat?.toString() ?? "",
    lng: initialContent.map.lng?.toString() ?? "",
    zoom: initialContent.map.zoom.toString(),
  });

  function setField(index: number, key: keyof ContactBlock, value: string) {
    setContent((prev) => {
      const blocks: ContactContent["blocks"] = [...prev.blocks];
      blocks[index] = { ...blocks[index], [key]: value };
      return { ...prev, blocks };
    });
  }

  const toNumber = (v: string) =>
    v.trim() === "" || Number.isNaN(Number(v)) ? null : Number(v);
  const payload = {
    ...content,
    map: {
      lat: toNumber(mapText.lat),
      lng: toNumber(mapText.lng),
      zoom: toNumber(mapText.zoom) ?? 15,
    },
  };
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    updateContactAction,
    initial,
  );
  const getHtmlRef = useRef<() => string>(() => initialBody);

  useEffect(() => {
    if (state.saved) router.refresh();
  }, [state.saved, router]);

  return (
    <form
      action={formAction}
      className="space-y-6"
      onSubmit={(e) => {
        const form = e.currentTarget;
        const el = form.elements.namedItem("body");
        if (el && el instanceof HTMLInputElement) {
          el.value = getHtmlRef.current();
        }
      }}
    >
      <input type="hidden" name="contents" value={JSON.stringify(payload)} />

      <section className="rounded-lg border border-neutral-200 p-5">
        <h2 className="mb-1 text-sm font-medium text-neutral-700">
          상단 정보 (2단)
        </h2>
        <p className="mb-4 text-xs text-neutral-400">
          비워둔 항목은 표시하지 않습니다. 오른쪽 단을 모두 비우면 왼쪽 단만
          보입니다.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {content.blocks.map((block, index) => (
            <fieldset key={index} className="space-y-3">
              <legend className="mb-2 text-xs font-medium text-neutral-700">
                {index === 0 ? "왼쪽 단" : "오른쪽 단"}
              </legend>
              {CONTACT_BLOCK_FIELDS.map(({ key, label }) => (
                <label key={key} className="block text-xs text-neutral-500">
                  {label}
                  <input
                    type="text"
                    value={block[key]}
                    onChange={(e) => setField(index, key, e.target.value)}
                    className={`mt-1 ${inputClass}`}
                  />
                </label>
              ))}
            </fieldset>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-neutral-200 p-5">
        <h2 className="mb-1 text-sm font-medium text-neutral-700">지도</h2>
        <p className="mb-4 text-xs text-neutral-400">
          위도나 경도를 비우면 지도를 표시하지 않습니다.
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {(
            [
              ["lat", "위도"],
              ["lng", "경도"],
              ["zoom", "확대 수준 (6~21)"],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-xs text-neutral-500">
              {label}
              <input
                type="text"
                inputMode="decimal"
                value={mapText[key]}
                onChange={(e) =>
                  setMapText((prev) => ({ ...prev, [key]: e.target.value }))
                }
                className={`mt-1 ${inputClass}`}
              />
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-neutral-200 p-5">
        <h2 className="mb-3 text-sm font-medium text-neutral-700">문의 폼</h2>
        <label className="mb-3 flex items-center gap-2 text-sm text-neutral-700">
          <input
            type="checkbox"
            checked={content.showForm}
            onChange={(e) =>
              setContent((prev) => ({ ...prev, showForm: e.target.checked }))
            }
            className="h-4 w-4 accent-neutral-900"
          />
          지도 아래에 문의 폼 표시
        </label>
        <label className="block text-xs text-neutral-500">
          안내 문구
          <textarea
            rows={4}
            value={content.formIntro}
            onChange={(e) =>
              setContent((prev) => ({ ...prev, formIntro: e.target.value }))
            }
            className={`mt-1 ${inputClass}`}
          />
        </label>
      </section>

      <section className="rounded-lg border border-amber-200 bg-amber-50/60 p-5">
        <h2 className="mb-1 text-sm font-medium text-neutral-700">
          하단 콘텐츠 (HTML)
        </h2>
        <p className="mb-4 text-xs text-neutral-400">
          Contact 페이지 문의 폼 아래에 표시될 HTML 콘텐츠를 편집합니다.
          비워두면 추가 영역이 표시되지 않습니다.
        </p>
        <ProjectHtmlEditor
          getHtmlRef={getHtmlRef}
          initialHtml={initialBody}
        />
        <input type="hidden" name="body" defaultValue={initialBody} />
      </section>

      <AdminSeoFields initial={initialSeo} pageName="Contact" />

      {state.error && (
        <p className="text-sm text-red-600">{state.error}</p>
      )}
      {state.saved && (
        <p className="text-sm text-green-600">저장되었습니다.</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "저장 중…" : "저장"}
      </button>
    </form>
  );
}
