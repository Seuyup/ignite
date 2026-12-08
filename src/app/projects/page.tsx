import { redirect } from "next/navigation";
import { getProjectCategories } from "@/lib/ignite-data";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const categories = await getProjectCategories();
  const first = categories[0];
  if (first) {
    redirect(`/projects/${first.type}`);
  }
  // "/" 는 여기로 돌아오므로 기본 분류로 보낸다 (순환 방지)
  redirect("/projects/architecture");
}
