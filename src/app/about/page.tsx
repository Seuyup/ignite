import type { Metadata } from "next";
import { InfoFooter } from "@/components/InfoFooter";
import {
  getAboutContent,
  getContactContent,
  getIgniteSeo,
  IGNITE_TYPE_ABOUT,
} from "@/lib/ignite-data";
import { DEFAULT_OG_IMAGE } from "@/lib/constants";
import { aboutFont } from "@/lib/about-font";
import { renderRichText } from "@/lib/render-rich-text";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getIgniteSeo(IGNITE_TYPE_ABOUT);
  const title = seo.title || "Desire";
  const description =
    seo.description || "이그나이트 건축사사무소 소개.";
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

export default async function AboutPage() {
  const [about, contact] = await Promise.all([
    getAboutContent(),
    getContactContent(),
  ]);

  return (
    // PC 헤더 높이 137px = main 의 72px + 65px
    <div className={`${aboutFont.variable} all-thin min-h-[calc(100dvh-72px)] text-[#2f2e2e] md:pt-[65px]`}>
      <h1 className="sr-only">Desire</h1>

      <section className="mx-auto w-full max-w-[980px] px-5 pb-14 pt-10 md:pt-[65px]">
        <div className="max-w-[780px]">
          <h2 className="is-bold text-[21px] leading-7">{about.headingKo}</h2>
          <div
            className="rich-text mt-10 text-base italic leading-[25.6px]"
            dangerouslySetInnerHTML={{ __html: renderRichText(about.bodyKo) }}
          />
          <h2 className="is-bold mt-[76px] text-lg leading-[29px]">
            {about.headingEn}
          </h2>
          <div
            className="rich-text mt-7 text-sm italic leading-[22.4px]"
            dangerouslySetInnerHTML={{ __html: renderRichText(about.bodyEn) }}
          />
        </div>
      </section>

      <InfoFooter block={contact.blocks[0]} fixed />
    </div>
  );
}
