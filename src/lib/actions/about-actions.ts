"use server";

import { revalidatePath } from "next/cache";
import { assertAdmin } from "@/lib/admin-guard";
import {
  updateAboutFields,
  upsertIgniteSeo,
  IGNITE_TYPE_ABOUT,
  IGNITE_TYPE_STUDIO,
} from "@/lib/ignite-data";
import { parseAboutContent, type AboutContent } from "@/lib/about-content";
import { renderRichText } from "@/lib/render-rich-text";

export type AboutFormState = {
  error: string | null;
  saved?: boolean;
};

/** Desire 와 Studio 편집 화면이 함께 쓴다. 두 화면의 내용은 같은 문서에 있다. */
const PARTS = {
  desire: {
    keys: ["headingKo", "bodyKo", "headingEn", "bodyEn"],
    seoType: IGNITE_TYPE_ABOUT,
  },
  studio: {
    keys: ["leadLabel", "leadName", "leadProfile", "staffHeading", "staff"],
    seoType: IGNITE_TYPE_STUDIO,
  },
} as const;

export async function updateAboutAction(
  _prevState: AboutFormState,
  formData: FormData,
): Promise<AboutFormState> {
  await assertAdmin();

  const name = formData.get("part")?.toString();
  if (name !== "desire" && name !== "studio") {
    return { error: "저장할 화면을 알 수 없습니다." };
  }
  const part = PARTS[name];

  const fields: Partial<Record<keyof AboutContent, unknown>> = {};
  try {
    const raw = JSON.parse(formData.get("contents")?.toString() ?? "");
    if (part.keys.some((key) => !(key in raw))) throw new Error("missing");
    const parsed = parseAboutContent(raw);
    for (const key of part.keys) {
      fields[key] =
        key === "bodyKo" || key === "bodyEn" || key === "leadProfile"
          ? renderRichText(parsed[key])
          : parsed[key];
    }
  } catch {
    return { error: "입력 내용을 읽지 못했습니다." };
  }

  try {
    await updateAboutFields(fields);
    await upsertIgniteSeo(part.seoType, {
      title: formData.get("seoTitle")?.toString() ?? "",
      description: formData.get("seoDescription")?.toString() ?? "",
      ogImage: formData.get("seoOgImage")?.toString() ?? "",
    });
  } catch {
    return { error: "저장에 실패했습니다." };
  }

  revalidatePath("/about");
  revalidatePath("/studio");
  return { error: null, saved: true };
}
