import type { Metadata } from "next";
import { Nanum_Gothic } from "next/font/google";
import {
  getContactBody,
  getContactContent,
  getIgniteSeo,
  IGNITE_TYPE_CONTACT,
} from "@/lib/ignite-data";
import { sanitizeRichHtml } from "@/lib/sanitize-html";
import { ContactForm } from "@/components/ContactForm";
import { InfoFooter } from "@/components/InfoFooter";
import StudioMapLoader from "@/components/StudioMapLoader";
import { hasBlockContent, type ContactBlock } from "@/lib/contact-content";
import { DEFAULT_OG_IMAGE } from "@/lib/constants";

export const dynamic = "force-dynamic";

const nanum = Nanum_Gothic({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

/** 상호에 쓰는 글꼴 */
const HELVETICA = "font-[Helvetica,Arial,sans-serif]";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getIgniteSeo(IGNITE_TYPE_CONTACT);
  const title = seo.title || "Contact";
  const description =
    seo.description || "IGNITE에 프로젝트 문의, 채용, 협업 제안을 보내주세요.";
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

/** 크기·간격은 PC 기준 980px 폭, 글자 14px / 줄 16px 에 맞췄다 */
function InfoBlock({ block, main }: { block: ContactBlock; main: boolean }) {
  return (
    <div className={`${nanum.className} text-sm font-bold leading-4 text-[#2f2e2e]`}>
      <h2 className={`${HELVETICA} mb-3.5 h-11 whitespace-nowrap leading-[44px]`}>
        <span className={`font-bold ${main ? "text-[38px]" : "text-[28px]"}`}>
          {block.title}
        </span>{" "}
        <span className="text-[28px] font-normal">{block.titleSuffix}</span>
      </h2>
      {block.company && <p className="mb-4">{block.company}</p>}
      {block.address && <p>{block.address}</p>}
      {block.addressEn && <p>{block.addressEn}</p>}
      <div className="mt-10">
        {block.tel && (
          <p>
            Tel : <a href={`tel:${block.tel}`}>{block.tel}</a>
          </p>
        )}
        {block.fax && <p>Fax : {block.fax}</p>}
        {block.email && (
          <p className="break-all">
            Email: <a href={`mailto:${block.email}`}>{block.email}</a>
          </p>
        )}
      </div>
    </div>
  );
}

export default async function ContactPage() {
  const [body, { blocks, map, showForm, formIntro }] = await Promise.all([
    getContactBody(),
    getContactContent(),
  ]);
  const trimmed = body.trim();
  const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(trimmed);
  const content = looksLikeHtml ? sanitizeRichHtml(body) : null;
  const hasBody = !!trimmed;
  const [first] = blocks;
  const markerLabel = `${first.title} ${first.titleSuffix}`.trim();

  return (
    // PC 헤더 높이 137px = main 의 72px + 65px
    <div className="min-h-[calc(100dvh-72px)] md:pt-[65px]">
      <h1 className="sr-only">Contact</h1>

      <section className="mx-auto grid w-full max-w-[980px] content-start gap-14 px-7 py-14 md:min-h-[352px] md:grid-cols-[minmax(0,561px)_minmax(0,391px)] md:gap-0 md:pb-10 md:pr-0 md:pt-[22px]">
        {blocks.map(
          (block, i) =>
            hasBlockContent(block) && (
              <InfoBlock key={i} block={block} main={i === 0} />
            ),
        )}
      </section>

      {map.lat != null && map.lng != null && (
        <section aria-label="오시는 길" className="map-mono">
          <StudioMapLoader
            lat={map.lat}
            lng={map.lng}
            zoom={map.zoom}
            markerLabel={markerLabel}
            showMapTypeControl
            scrollWheel
            showZoomControl={false}
            className="h-[60vh] min-h-[360px] md:h-[645px]"
          />
        </section>
      )}

      {(showForm || hasBody) && (
        <section className="mx-auto w-full max-w-[680px] space-y-10 px-7 py-14">
          {showForm && (
            <>
              {formIntro && (
                <p className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-neutral-900">
                  {formIntro}
                </p>
              )}
              <ContactForm />
            </>
          )}

          {hasBody &&
            (content ? (
              <div
                className="prose prose-neutral max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-p:text-neutral-600 prose-a:text-neutral-900 prose-img:rounded"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            ) : (
              <div className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-neutral-900">
                {body}
              </div>
            ))}
        </section>
      )}

      <InfoFooter block={first} />
    </div>
  );
}
