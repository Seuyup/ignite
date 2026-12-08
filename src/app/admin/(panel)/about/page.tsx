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
        ① 은 Desire 페이지에, ②·③ 은 Studio 페이지에 보입니다. 입력칸의 글꼴
        모양은 페이지와 같습니다. 하단 주소·연락처는 Contact 메뉴에서 고칩니다.
      </p>
      <div className="mt-8">
        <AdminAboutForm initialContent={content} initialSeo={seo} />
      </div>
    </div>
  );
}
