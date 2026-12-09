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
      <h1 className="text-lg font-medium text-neutral-900">Desire 페이지 편집</h1>
      <p className="mt-2 text-sm text-neutral-500">
        홈페이지의 Desire 화면과 같은 배치입니다. 점선 칸을 눌러 고친 뒤 저장하세요.
      </p>
      <div className="mt-8">
        <AdminAboutForm initialContent={content} initialSeo={seo} />
      </div>
    </div>
  );
}
