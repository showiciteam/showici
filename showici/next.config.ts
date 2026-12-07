import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The share image reads the logo from public/, which isn't bundled with server code by default.
  outputFileTracingIncludes: {
    "/[lang]/opengraph-image": ["./public/logo-light.png"],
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
