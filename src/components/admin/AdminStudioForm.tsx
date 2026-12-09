"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateAboutAction,
  type AboutFormState,
} from "@/lib/actions/about-actions";
import { AdminSeoFields } from "@/components/admin/AdminSeoFields";
import { AdminImageUploadOverlay } from "@/components/admin/AdminImageUploadOverlay";
import { PageField, SaveBar, pageFont } from "@/components/admin/page-editor";
import { RichPageField } from "@/components/admin/RichPageField";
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

type Props = { initialContent: AboutContent; initialSeo: IgniteSeo };
type Key = "leadLabel" | "leadName" | "leadProfile" | "staffHeading";

/** Studio 페이지 편집. 홈페이지와 같은 순서·글꼴로 보여준다. */
export function AdminStudioForm({ initialContent, initialSeo }: Props) {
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

  const bind = (key: Key) => ({
    value: content[key],
    onChange: (value: string) => setContent((prev) => ({ ...prev, [key]: value })),
  });
  const { leadLabel, leadName, leadProfile, staffHeading, staff } = content;

  return (
    <form action={formAction} className="space-y-8">
      <AdminImageUploadOverlay progress={progress} />
      <input type="hidden" name="part" value="studio" />
      <input
        type="hidden"
        name="contents"
        value={JSON.stringify({ leadLabel, leadName, leadProfile, staffHeading, staff })}
      />

      <div className="py-6 md:px-[14px]">
        <PageField label="영역 제목 (예: 대표 건축사)" look="is-regular text-base leading-[22px]" {...bind("leadLabel")} />
        <div className="mt-1.5">
          <PageField label="이름" look="is-bold text-[22px] leading-[30.8px]" {...bind("leadName")} />
        </div>
        <RichPageField label="약력" look="text-sm leading-[19.6px]" {...bind("leadProfile")} />
      </div>

      <section className="space-y-3 border-t border-neutral-200 pt-8">
        <h2 className="text-sm font-medium text-neutral-700">직원 카드</h2>
        <p className="text-xs text-neutral-400">
          카드가 없으면 홈페이지에 이 영역은 보이지 않습니다. PC 에서 한 줄에
          3명씩, 사진은 세로 비율(300×513)·흑백으로 보입니다.
        </p>
        <PageField label="직원 영역 제목" look="text-lg" {...bind("staffHeading")} />
        <div className="grid gap-[18px] sm:grid-cols-2 md:grid-cols-3">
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
                  className={`${inputClass} ${pageFont}`}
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
        </div>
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

      <AdminSeoFields initial={initialSeo} pageName="Studio" />
      <SaveBar pending={pending} disabled={progress !== null} error={state.error} saved={state.saved} />
    </form>
  );
}
