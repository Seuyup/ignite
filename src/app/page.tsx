import { redirect } from "next/navigation";

/** 메인 페이지는 Projects. /projects 가 첫 번째 분류로 보낸다. */
export default function HomePage() {
  redirect("/projects");
}
