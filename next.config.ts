import type { NextConfig } from "next";

/** 환경 변수가 비었을 때 쓰는 R2 공개 호스트 폴백 */
const R2_FALLBACK_PATTERN = {
  protocol: "https" as const,
  hostname: "pub-018f9b0b7710469496ddc617031f5d52.r2.dev",
  pathname: "/**",
};

function r2RemotePatterns(): NonNullable<
  NextConfig["images"]
>["remotePatterns"] {
  const raw = process.env.R2_PUBLIC_BASE_URL?.trim();
  if (!raw) return [R2_FALLBACK_PATTERN];
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return [R2_FALLBACK_PATTERN];
    }
    return [
      {
        protocol: url.protocol.replace(":", "") as "https" | "http",
        hostname: url.hostname,
        pathname: "/**",
      },
    ];
  } catch {
    return [R2_FALLBACK_PATTERN];
  }
}

const nextConfig: NextConfig = {
  // 브라우저에서도 서버와 같은 판단을 하도록 R2 공개 주소(비밀 아님)를 코드에 넣는다
  env: {
    NEXT_PUBLIC_R2_BASE_URL: process.env.R2_PUBLIC_BASE_URL?.trim() ?? "",
  },
  images: {
    qualities: [75, 90],
    remotePatterns: r2RemotePatterns(),
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
