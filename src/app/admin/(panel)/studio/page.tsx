import { getStudioForAdmin } from "@/lib/ignite-data";
import { AdminStudioForm } from "@/components/admin/AdminStudioForm";

export const dynamic = "force-dynamic";

export default async function AdminStudioPage() {
  const { bodyTop, bodyBottom, location, seo } = await getStudioForAdmin();

  return (
    <div>
      <h1 className="text-lg font-medium text-neutral-900">
        Studio 페이지 편집
      </h1>
      <p className="mt-2 text-sm text-neutral-500">
        Studio 페이지에는 이제 <strong>Desire 메뉴의 ②·③ 항목</strong>(대표
        건축사, 직원 카드)이 보입니다. 아래의 HTML 과 지도는 보관만 되며 페이지에
        표시되지 않습니다. 검색 설정(SEO)은 계속 적용됩니다.
      </p>
      <div className="mt-8">
        <AdminStudioForm
          initialBodyTop={bodyTop}
          initialBodyBottom={bodyBottom}
          initialLocation={location}
          initialSeo={seo}
        />
      </div>
    </div>
  );
}
