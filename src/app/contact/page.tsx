import type { Metadata } from "next";
import { Nanum_Gothic, Noto_Sans_KR } from "next/font/google";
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

/** 상호에 쓰는 글꼴. 상단 로고와 같게 앞은 500, 뒤는 300 굵기 */
const titleFont = Noto_Sans_KR({
  weight: ["300", "500"],
  display: "swap",
  preload: false,
});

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
      <h2
        className={`${titleFont.className} h-9 whitespace-nowrap leading-9 tracking-tight`}
      >
        {/* 회사 CI (public/ci.svg). 첫 번째 상호 앞에만 붙인다 */}
        {main && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/ci.svg"
            alt=""
            width={25}
            height={36}
            className="mr-3 inline-block h-9 w-auto align-top"
          />
        )}
        <span className={`font-medium ${main ? "text-[38px]" : "text-[28px]"}`}>
          {block.title}
        </span>{" "}
        <span className="text-[28px] font-light">{block.titleSuffix}</span>
      </h2>
      {block.company && <p className="mb-4 mt-2">{block.company}</p>}
      {block.address && <p className="font-normal">{block.address}</p>}
      {block.addressEn && <p className="font-normal">{block.addressEn}</p>}
      <div className="mt-10 font-normal">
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
  const infoBlocks = blocks.map(
    (block, i) =>
      hasBlockContent(block) && (
        <InfoBlock key={i} block={block} main={i === 0} />
      ),
  );

  return (
    // PC 헤더 높이 137px = main 의 72px + 65px
    <div className="min-h-[calc(100dvh-72px)] md:pt-[65px]">
      <h1 className="sr-only">Contact</h1>

      {/* PC: 문의 양식(왼쪽 500px) + 회사 정보(오른쪽). 모바일은 회사 정보가 먼저 */}
      <section
        className={`mx-auto grid w-full max-w-[980px] content-start gap-14 px-7 py-14 md:min-h-[352px] md:pb-10 md:pt-[22px] lg:gap-0 ${
          showForm
            ? "lg:grid-cols-[500px_minmax(0,1fr)]"
            : "lg:grid-cols-[minmax(0,561px)_minmax(0,391px)] lg:pr-0"
        }`}
      >
        {showForm ? (
          <>
            <div className="space-y-14 lg:order-2 lg:self-center lg:justify-self-end lg:text-right">
              {infoBlocks}
            </div>
            {/* 원래 크기(폭 624px)의 0.8배. 모바일에서는 입력하기 쉽게 그대로 둔다 */}
            <div className="w-full max-w-[624px] space-y-10 lg:order-1 lg:[zoom:0.8]">
              {formIntro && (
                <p className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-neutral-900">
                  {formIntro}
                </p>
              )}
              <ContactForm />
            </div>
          </>
        ) : (
          infoBlocks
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

      {hasBody && (
        <section className="mx-auto w-full max-w-[680px] px-7 py-14">
          {content ? (
            <div
              className="prose prose-neutral max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-p:text-neutral-600 prose-a:text-neutral-900 prose-img:rounded"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <div className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-neutral-900">
              {body}
            </div>
          )}
        </section>
      )}

      <InfoFooter block={first} />
    </div>
  );
}
