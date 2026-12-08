import {
  getAboutContent,
  getIgniteSeo,
  IGNITE_TYPE_ABOUT,
} from "@/lib/ignite-data";
import { AdminAboutForm } from "@/components/admin/AdminAboutForm";

export const dynamic = "force-dynamic";

export default async function AdminAboutPage() {
  const [content, seo] = await Promise.all([
    getAboutContent(),
    getIgniteSeo(IGNITE_TYPE_ABOUT),
  ]);

  return (
    <div>
      <h1 className="text-lg font-medium text-neutral-900">About 페이지 편집</h1>
      <p className="mt-2 text-sm text-neutral-500">
        소개글, 대표 건축사 약력, 직원 카드를 편집합니다. 하단 주소·연락처는
        Contact 메뉴에서 고칩니다.
      </p>
      <div className="mt-8">
        <AdminAboutForm initialContent={content} initialSeo={seo} />
      </div>
    </div>
  );
}
