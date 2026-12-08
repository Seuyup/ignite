import { getContactContent, getContactForAdmin } from "@/lib/ignite-data";
import { AdminContactForm } from "@/components/admin/AdminContactForm";

export const dynamic = "force-dynamic";

export default async function AdminContactPage() {
  const [{ body, seo }, content] = await Promise.all([
    getContactForAdmin(),
    getContactContent(),
  ]);

  return (
    <div>
      <h1 className="text-lg font-medium text-neutral-900">
        Contact 페이지 편집
      </h1>
      <p className="mt-2 text-sm text-neutral-500">
        Contact 페이지의 상단 정보, 지도, 문의 폼, 하단 콘텐츠를 편집합니다.
      </p>
      <div className="mt-8">
        <AdminContactForm
          initialBody={body}
          initialSeo={seo}
          initialContent={content}
        />
      </div>
    </div>
  );
}
