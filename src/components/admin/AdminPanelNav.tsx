"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Montserrat } from "next/font/google";
import { Logo } from "@/components/HeaderClient";
import { logoutAction } from "@/lib/actions/login-actions";

type CategoryOption = {
  id: string;
  type: string;
  label: string;
};

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

/** 홈페이지 메뉴와 같은 순서. 그 뒤는 관리자 전용 메뉴. */
const SITE_MENU = [
  { href: "/admin/about", label: "Desire" },
  { href: "/admin/studio", label: "Studio" },
  { href: "/admin/contact", label: "Contact" },
];
const EXTRA_MENU = [
  { href: "/admin/home", label: "Home" },
  { href: "/admin/pages", label: "Pages" },
];

type Props = {
  logoHtml?: string;
  categories: CategoryOption[];
  activeCategory?: string;
};

export function AdminPanelNav({ logoHtml, categories, activeCategory }: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = activeCategory || searchParams.get("category") || "";
  const inProjects = pathname.startsWith("/admin/projects");
  const [projectsOpen, setProjectsOpen] = useState(inProjects);

  const color = (active: boolean) =>
    `transition-colors hover:text-[#a0a09f] ${active ? "text-[#a0a09f]" : "text-[#2f2e2e]"}`;
  const link = (item: { href: string; label: string }) => {
    const active = pathname.startsWith(item.href);
    return (
      <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={color(active)}>
        {item.label}
      </Link>
    );
  };

  return (
    <header className="mb-8 flex flex-wrap items-start justify-between gap-x-6 gap-y-4 pt-[34px] md:h-[137px]">
      <Link href="/admin/home" className="flex items-baseline gap-2">
        <Logo html={logoHtml} />
        <span className="text-xs text-[#a0a09f]">관리자</span>
      </Link>
      <nav
        aria-label="관리자 메뉴"
        className={`${montserrat.className} mt-2 flex flex-wrap items-start gap-x-6 gap-y-3 text-xs leading-[23px] lg:gap-x-8`}
      >
        <div className="relative">
          <button type="button" onClick={() => setProjectsOpen(!projectsOpen)} aria-expanded={projectsOpen} className={color(inProjects)}>
            Projects
          </button>
          {/* 홈페이지처럼 분류를 바로 아래에 보여준다 */}
          {projectsOpen && (
            <div className="mt-1 flex gap-4 whitespace-nowrap text-[11px] md:absolute md:left-0 md:top-full">
          {categories.length > 0 ? (
            categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/admin/projects/list?category=${cat.id}`}
                className={
                  currentCategory === cat.id
                    ? "text-[#2f2e2e] underline underline-offset-4"
                    : "text-[#a0a09f] hover:text-[#2f2e2e]"
                }
              >
                {cat.label}
              </Link>
            ))
          ) : (
            <p className="text-xs text-neutral-400">
              하위 메뉴가 없습니다. child_menu를 추가하세요.
            </p>
          )}
            </div>
          )}
        </div>
        {SITE_MENU.map(link)}
        <span aria-hidden className="text-neutral-300">|</span>
        {EXTRA_MENU.map(link)}
        <a href="/" target="_blank" rel="noopener noreferrer" className={color(false)}>
          홈페이지 보기
        </a>
        <form action={logoutAction}>
          <button type="submit" className="text-[#a0a09f] transition-colors hover:text-[#2f2e2e]">
            로그아웃
          </button>
        </form>
      </nav>
    </header>
  );
}
