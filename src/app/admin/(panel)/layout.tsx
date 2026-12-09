import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyAdminToken } from "@/lib/admin-session";
import { getHomeLogoHtml, getProjectCategories } from "@/lib/ignite-data";
import { aboutFont } from "@/lib/about-font";
import { AdminPanelNav } from "@/components/admin/AdminPanelNav";

export default async function AdminPanelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const token = (await cookies()).get("admin_token")?.value;
  if (!verifyAdminToken(token)) {
    redirect("/admin/login");
  }

  const [categories, logoHtml] = await Promise.all([
    getProjectCategories(),
    getHomeLogoHtml(),
  ]);

  return (
    // 홈페이지와 같은 980px 폭·글꼴. -mt 는 공개 머리글 자리(72px)를 없앤다
    <div className={`${aboutFont.className} mx-auto -mt-[72px] max-w-[980px] px-6 pb-16 min-[1030px]:px-0`}>
      <AdminPanelNav
        logoHtml={logoHtml}
        categories={categories.map((c) => ({ id: c.id, type: c.type, label: c.label }))}
      />
      {children}
    </div>
  );
}
