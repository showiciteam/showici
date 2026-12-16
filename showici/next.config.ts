import type { NextConfig } from "next";

const supabaseHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").hostname;
  } catch {
    return "avboiqaoltwsrtsqfoma.supabase.co";
  }
})();

const nextConfig: NextConfig = {
  // Artist and venue photos (lib/media.ts) are resized here and cached on Vercel's CDN for 31 days,
  // so Supabase sends each photo about once.
  images: {
    remotePatterns: [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/media/**" }],
    minimumCacheTTL: 2678400,
    formats: ["image/webp"],
  },
  // The share image reads the logo from public/, which isn't bundled with server code by default.
  outputFileTracingIncludes: {
    "/[lang]/opengraph-image": ["./public/logo-light.png"],
  },
  // Browser security headers on every page. (No full Content-Security-Policy yet: Google Analytics,
  // YouTube embeds and the map tiles would need an allow-list; frame-ancestors alone stops look-alike framing.)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=(), usb=(), interest-cohort=()" },
        ],
      },
    ];
  },
  // Placeholder Spotlight articles from before launch were removed; send old links to the Spotlight page.
  async redirects() {
    const old = ["twenty-years-of-friday-nights", "why-pub-books-live-music", "magician-parties-and-bars", "planning-a-quinceanera", "a-night-with-the-sound-tech", "stand-up-in-two-languages"];
    return old.flatMap((slug) => [
      { source: `/spotlight/${slug}`, destination: "/spotlight", permanent: true },
      { source: `/en/spotlight/${slug}`, destination: "/en/spotlight", permanent: true },
    ]);
  },
};

export default nextConfig;
