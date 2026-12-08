import type { Metadata } from "next";
import { AboutPeople } from "@/components/AboutPeople";
import { InfoFooter } from "@/components/InfoFooter";
import { aboutFont } from "@/lib/about-font";
import {
  getAboutContent,
  getContactContent,
  getIgniteSeo,
  IGNITE_TYPE_STUDIO,
} from "@/lib/ignite-data";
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

export default async function StudioPage() {
  const [about, contact] = await Promise.all([
    getAboutContent(),
    getContactContent(),
  ]);

  return (
    // PC 헤더 높이 137px = main 의 72px + 65px
    <div
      className={`${aboutFont.variable} all-thin min-h-[calc(100dvh-72px)] text-[#2f2e2e] md:pt-[65px]`}
    >
      <h1 className="sr-only">Studio</h1>

      <AboutPeople about={about} />

      <InfoFooter block={contact.blocks[0]} fixed />
    </div>
  );
}
