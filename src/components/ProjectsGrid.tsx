"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Noto_Sans_KR } from "next/font/google";
import { R2Image } from "@/components/R2Image";
import type { Project } from "@/lib/projects";

type Props = { projects: Project[] };

/** 사진 위 프로젝트 이름용 얇은 글꼴 */
const thinFont = Noto_Sans_KR({
  weight: "300",
  display: "swap",
  preload: false,
});

const BATCH_SIZE = 9;

export function ProjectsGrid({ projects }: Props) {
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = loaderRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, projects.length));
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [projects.length]);

  const visible = projects.slice(0, visibleCount);

  if (projects.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/80 px-8 py-20 text-center">
          <p className="text-sm font-medium text-neutral-800">
            등록된 프로젝트가 없습니다.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section>
      {/* PC: 3열 세로형(3:4), 간격 8px. 마우스를 올리면 프로젝트 이름이 나온다 */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">
              {p.coverImageUrl ? (
                <R2Image
                  src={p.coverImageUrl}
                  alt={p.title}
                  mode="fill"
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 503px"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 to-neutral-100" />
              )}
              <div className="absolute inset-0 hidden items-center justify-center break-keep bg-black/65 px-6 text-center text-[20.8px] leading-[26px] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:flex">
                <h3 className={thinFont.className}>{p.title}</h3>
              </div>
            </div>
            {/* 마우스가 없는 기기는 사진 아래에 제목을 보여준다 */}
            <p className="py-2 text-sm text-neutral-900 [@media(hover:hover)]:hidden">
              {p.title}
            </p>
          </Link>
        ))}
      </div>
      {visibleCount < projects.length && (
        <div ref={loaderRef} className="flex justify-center py-10">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900" />
        </div>
      )}
    </section>
  );
}
