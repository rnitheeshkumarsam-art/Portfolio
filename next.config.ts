import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        source: "/resume/R_Nitheesh_Kumar_Resume.docx",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="R_Nitheesh_Kumar_Resume.docx"',
          },
          {
            key: "Content-Type",
            value:
              "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
