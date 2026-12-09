"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateAboutAction,
  type AboutFormState,
} from "@/lib/actions/about-actions";
import { AdminSeoFields } from "@/components/admin/AdminSeoFields";
import { PageField, SaveBar } from "@/components/admin/page-editor";
import { RichPageField } from "@/components/admin/RichPageField";
import type { AboutContent } from "@/lib/about-content";
import type { IgniteSeo } from "@/lib/ignite-data";

const initial: AboutFormState = { error: null };

type Props = { initialContent: AboutContent; initialSeo: IgniteSeo };
type Key = "headingKo" | "bodyKo" | "headingEn" | "bodyEn";

/** Desire 페이지 편집. 홈페이지와 같은 배치로 보여준다. */
export function AdminAboutForm({ initialContent, initialSeo }: Props) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(updateAboutAction, initial);
  const [content, setContent] = useState(initialContent);

  useEffect(() => {
    if (state.saved) router.refresh();
  }, [state.saved, router]);

  const bind = (key: Key) => ({
    value: content[key],
    onChange: (value: string) => setContent((prev) => ({ ...prev, [key]: value })),
  });
  const { headingKo, bodyKo, headingEn, bodyEn } = content;

  return (
    <form action={formAction} className="space-y-8">
      <input type="hidden" name="part" value="desire" />
      <input
        type="hidden"
        name="contents"
        value={JSON.stringify({ headingKo, bodyKo, headingEn, bodyEn })}
      />

      <div className="max-w-[780px] py-6">
        <PageField label="한글 제목" look="is-bold text-[21px] leading-7" {...bind("headingKo")} />
        <div className="mt-10">
          <RichPageField label="한글 본문" look="text-base italic leading-[25.6px]" marks={["bold", "underline"]} {...bind("bodyKo")} />
        </div>
        <div className="mt-[76px]">
          <PageField label="영문 제목" look="is-bold text-lg leading-[29px]" {...bind("headingEn")} />
        </div>
        <div className="mt-7">
          <RichPageField label="영문 본문" look="text-sm italic leading-[22.4px]" marks={["bold", "underline"]} {...bind("bodyEn")} />
        </div>
      </div>

      <AdminSeoFields initial={initialSeo} pageName="Desire" />
      <SaveBar pending={pending} error={state.error} saved={state.saved} />
    </form>
  );
}
