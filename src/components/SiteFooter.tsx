"use client";

import { usePathname } from "next/navigation";

export function SiteFooter() {
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isAdmin = pathname.startsWith("/admin");

  // Projects·About·Studio·Contact 는 페이지 안의 푸터를 쓰거나(목록) 푸터가 없다(상세)
  const hasOwnFooter =
    pathname.startsWith("/projects") ||
    ["/about", "/studio", "/contact"].includes(pathname);

  if (isHome || isAdmin || hasOwnFooter) return null;

  return (
    <footer className="relative z-40 md:pointer-events-none md:fixed md:bottom-0 md:left-0 md:right-0">
      <div className="flex items-center justify-between px-6 py-5 md:pointer-events-auto md:px-10">
        <a
          href="mailto:ignite2403@gmail.com"
          className="text-xs uppercase tracking-wide text-neutral-600 transition-colors hover:text-neutral-900"
        >
          IGNITE2403@GMAIL.COM
        </a>
        <p className="text-xs uppercase tracking-wide text-neutral-600">
          &copy;2024 IGNITE
        </p>
      </div>
    </footer>
  );
}
