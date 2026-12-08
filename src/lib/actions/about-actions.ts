"use server";

import { revalidatePath } from "next/cache";
import { assertAdmin } from "@/lib/admin-guard";
import {
  upsertAboutContent,
  upsertIgniteSeo,
  IGNITE_TYPE_ABOUT,
} from "@/lib/ignite-data";
import { parseAboutContent } from "@/lib/about-content";

export type AboutFormState = {
  error: string | null;
  saved?: boolean;
};

export async function updateAboutAction(
  _prevState: AboutFormState,
  formData: FormData,
): Promise<AboutFormState> {
  await assertAdmin();

  let contents;
  try {
    contents = parseAboutContent(
      JSON.parse(formData.get("contents")?.toString() ?? ""),
    );
  } catch {
    return { error: "입력 내용을 읽지 못했습니다." };
  }

  try {
    await upsertAboutContent(contents);
    await upsertIgniteSeo(IGNITE_TYPE_ABOUT, {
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
