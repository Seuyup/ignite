"use server";

import { revalidatePath } from "next/cache";
import { assertAdmin } from "@/lib/admin-guard";
import {
  upsertContactContent,
  upsertIgniteBody,
  upsertIgniteSeo,
  IGNITE_TYPE_CONTACT,
} from "@/lib/ignite-data";
import { parseContactContent } from "@/lib/contact-content";

export type ContactFormState = {
  error: string | null;
  saved?: boolean;
};

export async function updateContactAction(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  await assertAdmin();

  const body = formData.get("body")?.toString() ?? "";
  const seoTitle = formData.get("seoTitle")?.toString() ?? "";
  const seoDescription = formData.get("seoDescription")?.toString() ?? "";
  const seoOgImage = formData.get("seoOgImage")?.toString() ?? "";

  let contents;
  try {
    contents = parseContactContent(
      JSON.parse(formData.get("contents")?.toString() ?? ""),
    );
  } catch {
    return { error: "입력 내용을 읽지 못했습니다." };
  }

  try {
    await upsertContactContent(contents);
    await upsertIgniteBody(IGNITE_TYPE_CONTACT, body);
    await upsertIgniteSeo(IGNITE_TYPE_CONTACT, {
      title: seoTitle,
      description: seoDescription,
      ogImage: seoOgImage,
    });
  } catch {
    return { error: "저장에 실패했습니다." };
  }

  revalidatePath("/contact");
  return { error: null, saved: true };
}
