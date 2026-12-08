import { Noto_Sans_KR } from "next/font/google";

/** About 페이지와 그 편집 화면이 함께 쓰는 글꼴. `all-thin` 클래스와 같이 쓴다. */
export const aboutFont = Noto_Sans_KR({
  weight: ["300", "400", "500"],
  display: "swap",
  preload: false,
  variable: "--font-thin",
});
