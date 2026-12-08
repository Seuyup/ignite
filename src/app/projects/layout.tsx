import { aboutFont } from "@/lib/about-font";

/** Projects 의 모든 화면: Noto Sans KR 400 */
export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={`${aboutFont.variable} all-noto`}>{children}</div>;
}
