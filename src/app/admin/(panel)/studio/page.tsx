import {
  getAboutContent,
  getIgniteSeo,
  IGNITE_TYPE_STUDIO,
} from "@/lib/ignite-data";
import { AdminStudioForm } from "@/components/admin/AdminStudioForm";

export const dynamic = "force-dynamic";

export default async function AdminStudioPage() {
  const [content, seo] = await Promise.all([
    getAboutContent(),
    getIgniteSeo(IGNITE_TYPE_STUDIO),
  ]);

  return (
    <div>
      <h1 className="text-lg font-medium text-neutral-900">Studio 페이지 편집</h1>
      <p className="mt-2 text-sm text-neutral-500">
        홈페이지의 Studio 화면과 같은 배치입니다. 점선 칸을 눌러 고친 뒤 저장하세요.
      </p>
      <div className="mt-8">
        <AdminStudioForm initialContent={content} initialSeo={seo} />
      </div>
    </div>
  );
}
