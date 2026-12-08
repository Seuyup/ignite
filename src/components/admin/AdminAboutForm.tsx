"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateAboutAction,
  type AboutFormState,
} from "@/lib/actions/about-actions";
import { AdminSeoFields } from "@/components/admin/AdminSeoFields";
import { AdminImageUploadOverlay } from "@/components/admin/AdminImageUploadOverlay";
import {
  postAdminImageUpload,
  type AdminUploadProgress,
} from "@/lib/admin-upload-xhr";
import {
  EMPTY_STAFF,
  type AboutContent,
  type AboutStaff,
} from "@/lib/about-content";
import type { IgniteSeo } from "@/lib/ignite-data";

const initial: AboutFormState = { error: null };

const inputClass =
  "mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-neutral-900";
const sectionClass = "space-y-3 rounded-lg border border-neutral-200 p-5";

type TextKey = Exclude<keyof AboutContent, "staff">;

type Props = { initialContent: AboutContent; initialSeo: IgniteSeo };

export function AdminAboutForm({ initialContent, initialSeo }: Props) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(updateAboutAction, initial);
  const [content, setContent] = useState(initialContent);
  const [progress, setProgress] = useState<AdminUploadProgress | null>(null);

  useEffect(() => {
    if (state.saved) router.refresh();
  }, [state.saved, router]);

  function setStaff(index: number, patch: Partial<AboutStaff>) {
    setContent((prev) => ({
      ...prev,
      staff: prev.staff.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    }));
  }

  function moveStaff(index: number, step: -1 | 1) {
    setContent((prev) => {
      const staff = [...prev.staff];
      const target = index + step;
      if (target < 0 || target >= staff.length) return prev;
      [staff[index], staff[target]] = [staff[target], staff[index]];
      return { ...prev, staff };
    });
  }

  async function uploadPhoto(index: number, file: File) {
    setProgress({ phase: "uploading", loaded: 0, total: file.size });
    try {
      const result = await postAdminImageUpload(file, setProgress);
      if (!result.ok) {
        window.alert(result.error);
        return;
      }
      setStaff(index, { photo: result.url });
    } catch {
      window.alert("업로드 중 오류가 발생했습니다.");
    } finally {
      setProgress(null);
    }
  }

  function field(key: TextKey, label: string, rows?: number) {
    const props = {
      value: content[key],
      onChange: (e: { target: { value: string } }) =>
        setContent((prev) => ({ ...prev, [key]: e.target.value })),
      className: inputClass,
    };
    return (
      <label className="block text-xs text-neutral-500">
        {label}
        {rows ? <textarea rows={rows} {...props} /> : <input type="text" {...props} />}
      </label>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <AdminImageUploadOverlay progress={progress} />
      <input type="hidden" name="contents" value={JSON.stringify(content)} />

      <section className={sectionClass}>
        <h2 className="text-sm font-medium text-neutral-700">소개글</h2>
        {field("headingKo", "한글 제목")}
        {field("bodyKo", "한글 본문 (빈 줄로 문단 구분)", 8)}
        {field("headingEn", "영문 제목")}
        {field("bodyEn", "영문 본문", 8)}
      </section>

      <section className={sectionClass}>
        <h2 className="text-sm font-medium text-neutral-700">대표 건축사</h2>
        <p className="text-xs text-neutral-400">
          이름과 약력을 모두 비우면 실제 사이트에는 이 영역이 보이지 않습니다.
        </p>
        {field("leadLabel", "영역 제목")}
        {field("leadName", "이름")}
        {field("leadProfile", "약력 (| 로 시작하는 줄은 굵게)", 14)}
      </section>

      <section className={sectionClass}>
        <h2 className="text-sm font-medium text-neutral-700">직원 카드</h2>
        <p className="text-xs text-neutral-400">
          PC 에서 한 줄에 3명씩 표시됩니다. 사진은 세로 비율(300×513)이 잘
          맞고, 흑백으로 보입니다.
        </p>
        {field("staffHeading", "영역 제목")}
        {content.staff.map((s, index) => (
          <fieldset
            key={index}
            className="space-y-2 rounded-md border border-neutral-200 p-3"
          >
            <legend className="px-1 text-xs text-neutral-700">
              {index + 1}번 카드
            </legend>
            {(
              [
                ["name", "이름"],
                ["role", "직책"],
                ["qualification", "자격"],
                ["email", "Email"],
                ["photo", "사진 주소"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="block text-xs text-neutral-500">
                {label}
                <input
                  type="text"
                  value={s[key]}
                  onChange={(e) => setStaff(index, { [key]: e.target.value })}
                  className={inputClass}
                />
              </label>
            ))}
            <label className="block text-xs text-neutral-500">
              사진 올리기
              <input
                type="file"
                accept="image/*"
                disabled={progress !== null}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void uploadPhoto(index, file);
                  e.target.value = "";
                }}
                className="mt-1 block text-xs"
              />
            </label>
            <div className="flex gap-3 text-xs text-neutral-500">
              <button type="button" onClick={() => moveStaff(index, -1)}>
                위로
              </button>
              <button type="button" onClick={() => moveStaff(index, 1)}>
                아래로
              </button>
              <button
                type="button"
                className="text-red-600"
                onClick={() =>
                  setContent((prev) => ({
                    ...prev,
                    staff: prev.staff.filter((_, i) => i !== index),
                  }))
                }
              >
                삭제
              </button>
            </div>
          </fieldset>
        ))}
        <button
          type="button"
          onClick={() =>
            setContent((prev) => ({
              ...prev,
              staff: [...prev.staff, EMPTY_STAFF],
            }))
          }
          className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs text-neutral-700"
        >
          + 직원 추가
        </button>
      </section>

      <AdminSeoFields initial={initialSeo} pageName="About" />

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state.saved && <p className="text-sm text-green-600">저장되었습니다.</p>}

      <button
        type="submit"
        disabled={pending || progress !== null}
        className="rounded-lg bg-neutral-900 px-4 py-2 text-sm text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "저장 중…" : "저장"}
      </button>
    </form>
  );
}
