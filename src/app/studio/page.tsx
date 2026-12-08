import type { Metadata } from "next";
import { InfoFooter } from "@/components/InfoFooter";
import { aboutFont } from "@/lib/about-font";
import {
  getContactContent,
  getStudioBodies,
  getStudioLocation,
  getIgniteSeo,
  IGNITE_TYPE_STUDIO,
} from "@/lib/ignite-data";
import { sanitizeRichHtml } from "@/lib/sanitize-html";
import StudioMapLoader from "@/components/StudioMapLoader";
import type { NaverMapType } from "@/lib/map-tiles";
import { DEFAULT_OG_IMAGE } from "@/lib/constants";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getIgniteSeo(IGNITE_TYPE_STUDIO);
  const title = seo.title || "Studio";
  const description = seo.description || "IGNITE 건축 스튜디오 소개 및 위치 안내.";
  const ogImage = seo.ogImage || DEFAULT_OG_IMAGE;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

function renderHtmlBlock(raw: string) {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(trimmed);
  const sanitized = looksLikeHtml ? sanitizeRichHtml(raw) : null;

  return sanitized ? (
    <div
      className="prose prose-neutral max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-p:text-neutral-600 prose-a:text-neutral-900 prose-img:rounded"
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  ) : (
    <div className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-neutral-900">
      {raw}
    </div>
  );
}

export default async function StudioPage() {
  const [{ bodyTop, bodyBottom }, location, contact] = await Promise.all([
    getStudioBodies(),
    getStudioLocation(),
    getContactContent(),
  ]);

  const hasTop = !!bodyTop.trim();
  const hasLocation = !!location;
  const hasBottom = !!bodyBottom.trim();
  const hasAny = hasTop || hasLocation || hasBottom;

  return (
    // PC 헤더 높이 137px = main 의 72px + 65px
    <div
      className={`${aboutFont.variable} all-noto min-h-[calc(100dvh-72px)] md:pt-[65px]`}
    >
      <h1 className="sr-only">Studio</h1>

      {/* 폭 980px. 관리자 HTML 의 좌우 여백 20px 과 지도의 여백을 맞춘다 */}
      <div className="mx-auto w-full max-w-[980px] pb-16 pt-10 md:pt-[65px]">
        {hasTop && renderHtmlBlock(bodyTop)}

        {hasLocation && (
          <div className="px-5">
            <StudioMapLoader
              lat={location.lat}
              lng={location.lng}
              mapType={location.mapType as NaverMapType}
              zoom={location.zoom}
              showZoomControl={location.showZoomControl}
              showScaleControl={location.showScaleControl}
              showMapTypeControl={location.showMapTypeControl}
              scrollWheel={location.scrollWheel}
              draggable={location.draggable}
            />
          </div>
        )}

        {hasBottom && <div>{renderHtmlBlock(bodyBottom)}</div>}

        {!hasAny && (
          <p className="px-5 text-sm text-neutral-500">
            스튜디오 소개가 준비 중입니다.
          </p>
        )}
      </div>

      <InfoFooter block={contact.blocks[0]} />
    </div>
  );
}
